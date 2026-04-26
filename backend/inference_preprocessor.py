import numpy as np
import pandas as pd
from schemas import LoanInput


# These maps must be identical to data_preprocessing.py in the pipeline
GENDER_MAP        = {"Male": 1, "Female": 0}        # FIX: was Male→0
MARRIED_MAP       = {"Yes": 1, "No": 0}
EDUCATION_MAP     = {"Graduate": 1, "Not Graduate": 0}  # FIX: was Graduate→0
SELF_EMPLOYED_MAP = {"Yes": 1, "No": 0}
DEPENDENTS_MAP    = {"0": 0, "1": 1, "2": 2, "3+": 3}  # FIX: 3+→3 not 4
PROPERTY_AREA_MAP = {"Rural": 0, "Semiurban": 1, "Urban": 2}

# Must match the exact column order used during model training
FEATURE_ORDER = [
    "Gender", "Married", "Dependents", "Education", "Self_Employed",
    "ApplicantIncome", "CoapplicantIncome", "LoanAmount",
    "Loan_Amount_Term", "Credit_History", "Property_Area",
]


class InferencePreprocessor:
    """
    Transforms a validated LoanInput directly into a numpy array.
    No imputation needed — all fields are required and validated by Pydantic.
    Encoding is identical to data_preprocessing.py Preprocessor class.
    """

    def transform(self, data: LoanInput) -> pd.DataFrame:
        row = {
            "Gender":            GENDER_MAP[data.Gender.value],
            "Married":           MARRIED_MAP[data.Married.value],
            "Dependents":        DEPENDENTS_MAP[data.Dependents.value],
            "Education":         EDUCATION_MAP[data.Education.value],
            "Self_Employed":     SELF_EMPLOYED_MAP[data.Self_Employed.value],
            "ApplicantIncome":   data.ApplicantIncome,
            "CoapplicantIncome": data.CoapplicantIncome,
            "LoanAmount":        data.LoanAmount,
            "Loan_Amount_Term":  data.Loan_Amount_Term,
            "Credit_History":    data.Credit_History.value,
            "Property_Area":     PROPERTY_AREA_MAP[data.Property_Area.value],
        }
        df = pd.DataFrame([row], columns=FEATURE_ORDER)
        return df.astype(float)