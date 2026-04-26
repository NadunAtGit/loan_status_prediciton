import pickle
import os
from logger import Logger

log = Logger(log_file="model_load.log").get_logger()

MODEL_PATH = os.path.join(os.path.dirname(__file__), "model_store", "prod_model.pkl")


def _load_model():
    if not os.path.exists(MODEL_PATH):
        raise FileNotFoundError(
            f"Model file not found at {MODEL_PATH}. "
            "Run download_model.py first to export from MLflow."
        )
    try:
        log.info(f"Loading model from: {MODEL_PATH}")
        with open(MODEL_PATH, "rb") as f:
            m = pickle.load(f)
        log.info(f"Model loaded successfully. Type: {type(m).__name__}")
        return m
    except Exception as e:
        log.error(f"Failed to load model: {e}")
        raise


model          = _load_model()
supports_proba = hasattr(model, "predict_proba")