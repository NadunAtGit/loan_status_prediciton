from contextlib import asynccontextmanager

from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware

from schemas import LoanInput, PredictionResponse, HealthResponse
from inference_preprocessor import InferencePreprocessor

MODEL_PATH = "model_store/prod_model.pkl"

_model          = None
_supports_proba = False


def _load():
    import pickle
    with open(MODEL_PATH, "rb") as f:
        m = pickle.load(f)
    return m, hasattr(m, "predict_proba")


@asynccontextmanager
async def lifespan(app: FastAPI):
    global _model, _supports_proba
    _model, _supports_proba = _load()
    yield


app = FastAPI(
    title="Loan Prediction API",
    version="2.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

preprocessor = InferencePreprocessor()


def _confidence(prob: float) -> str:
    if prob >= 0.80: return "High"
    if prob >= 0.60: return "Medium"
    return "Low"

def _approved_idx(classes) -> int:
    for label in (1, "1", "Y", "Approved"):
        if label in classes:
            return list(classes).index(label)
    return 1


@app.get("/health", response_model=HealthResponse, tags=["Health"])
def health():
    return HealthResponse(
        status="ok" if _model is not None else "model_not_loaded",
        model_loaded=_model is not None,
        model_uri=MODEL_PATH,
    )


@app.post("/predict", response_model=PredictionResponse, tags=["Prediction"])
def predict(data: LoanInput):
    if _model is None:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Model not loaded.",
        )
    try:
        X = preprocessor.transform(data)
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail=f"Preprocessing error: {e}",
        )
    try:
        raw_pred   = _model.predict(X)[0]
        prediction = int(raw_pred) if str(raw_pred) not in ("Y", "N") \
                     else (1 if raw_pred == "Y" else 0)
        label      = "Approved" if prediction == 1 else "Rejected"

        prob_approved = prob_rejected = confidence = None
        if _supports_proba:
            proba         = _model.predict_proba(X)[0]
            idx           = _approved_idx(_model.classes_)
            prob_approved = round(float(proba[idx]), 4)
            prob_rejected = round(float(1 - prob_approved), 4)
            confidence    = _confidence(
                prob_approved if label == "Approved" else prob_rejected
            )

        return PredictionResponse(
            prediction=prediction,
            label=label,
            probability_approved=prob_approved,
            probability_rejected=prob_rejected,
            confidence=confidence,
        )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Prediction failed: {e}",
        )