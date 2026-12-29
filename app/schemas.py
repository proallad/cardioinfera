"""API request and response models using Pydantic v2."""
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field


class HeartFeatures(BaseModel):

    age: int = Field(ge=1, le=120, description="Age in years")
    sex: Literal[0, 1] = Field(description="Dataset sex code")
    cp: Literal[0, 1, 2, 3] = Field(description="Dataset chest-pain category")
    trestbps: int = Field(ge=1, le=300, description="Resting blood pressure (mmHg)")
    chol: int = Field(ge=1, le=1000, description="Serum cholesterol (mg/dL)")
    fbs: Literal[0, 1] = Field(description="Dataset fasting blood sugar indicator")
    restecg: Literal[0, 1, 2] = Field(description="Resting ECG category")
    thalach: int = Field(ge=1, le=300, description="Maximum heart rate")
    exang: Literal[0, 1] = Field(description="Exercise-induced angina indicator")
    oldpeak: float = Field(ge=0, le=10, allow_inf_nan=False, description="Dataset ST depression value")
    slope: Literal[0, 1, 2] = Field(description="Dataset slope category")
    ca: Literal[0, 1, 2, 3, 4] = Field(description="Dataset vessel-count code (includes 4)")
    thal: Literal[0, 1, 2, 3] = Field(description="Dataset thal category")

    model_config = ConfigDict(
        extra="forbid",
        strict=True,
        json_schema_extra={"examples": [{
            "age": 55, "sex": 1, "cp": 2, "trestbps": 130, "chol": 240,
            "fbs": 0, "restecg": 1, "thalach": 155, "exang": 0,
            "oldpeak": 1.1, "slope": 2, "ca": 0, "thal": 2
        }]},
    )


class PredictionResponse(BaseModel):
    heart_disease: bool


class HealthResponse(BaseModel):
    status: Literal["ok"]
    model_loaded: bool


class ModelInfo(BaseModel):
    model_type: str
    features: list[str]
    model_version: str
    target_mapping: dict[str, str]
    intended_use: str
