from pydantic import BaseModel, Field, field_validator, model_validator
from typing import Literal, Optional
from enum import Enum


class GenderEnum(str, Enum):
    male   = "Male"
    female = "Female"

class MarriedEnum(str, Enum):
    yes = "Yes"
    no  = "No"

class DependentsEnum(str, Enum):
    zero  = "0"
    one   = "1"
    two   = "2"
    three = "3+"

class EducationEnum(str, Enum):
    graduate     = "Graduate"
    not_graduate = "Not Graduate"

class SelfEmployedEnum(str, Enum):
    yes = "Yes"
    no  = "No"

class PropertyAreaEnum(str, Enum):
    urban     = "Urban"
    semiurban = "Semiurban"
    rural     = "Rural"

class CreditHistoryEnum(float, Enum):
    good = 1.0
    bad  = 0.0


class LoanInput(BaseModel):
    Gender:           GenderEnum       = Field(..., example="Male")
    Married:          MarriedEnum      = Field(..., example="Yes")
    Dependents:       DependentsEnum   = Field(..., example="0")
    Education:        EducationEnum    = Field(..., example="Graduate")
    Self_Employed:    SelfEmployedEnum = Field(..., example="No")
    ApplicantIncome:  int              = Field(..., ge=0, le=1_000_000, example=5000)
    CoapplicantIncome: float           = Field(..., ge=0, le=1_000_000, example=1500.0)
    LoanAmount:       float            = Field(..., ge=1,  le=10_000,   example=128.0)
    Loan_Amount_Term: float            = Field(..., ge=12, le=480,      example=360.0)
    Credit_History:   CreditHistoryEnum = Field(..., example=1.0)
    Property_Area:    PropertyAreaEnum  = Field(..., example="Urban")

    @model_validator(mode="after")
    def loan_to_income_check(self):
        monthly = self.ApplicantIncome + self.CoapplicantIncome
        if monthly > 0:
            ratio = (self.LoanAmount * 1000) / (monthly * 12)
            if ratio > 20:
                raise ValueError(
                    f"Loan-to-annual-income ratio ({ratio:.1f}x) is unrealistically high."
                )
        return self

    model_config = {
        "json_schema_extra": {
            "example": {
                "Gender": "Male",
                "Married": "Yes",
                "Dependents": "0",
                "Education": "Graduate",
                "Self_Employed": "No",
                "ApplicantIncome": 5000,
                "CoapplicantIncome": 1500.0,
                "LoanAmount": 128.0,
                "Loan_Amount_Term": 360.0,
                "Credit_History": 1.0,
                "Property_Area": "Urban"
            }
        }
    }


class PredictionResponse(BaseModel):
    prediction:          int
    label:               Literal["Approved", "Rejected"]
    probability_approved: Optional[float] = None
    probability_rejected: Optional[float] = None
    confidence:          Optional[str]    = None


class HealthResponse(BaseModel):
    status:        str
    model_loaded:  bool
    model_uri:     str