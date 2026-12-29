"""FastAPI inference API for Assignment 17."""
from contextlib import asynccontextmanager
from pathlib import Path

import joblib
import pandas as pd
from fastapi import FastAPI, Request
from fastapi.responses import RedirectResponse

from app.features import FEATURES
from app.schemas import HeartFeatures, HealthResponse, ModelInfo, PredictionResponse

MODEL_PATH = Path(__file__).resolve().parent.parent / "model" / "heart_model.joblib"


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Load only this trusted, bundled artifact once; never load uploaded joblib files.
    artifact = joblib.load(MODEL_PATH)
    if artifact["metadata"]["features"] != FEATURES:
        raise RuntimeError("Model feature order does not match the API.")
    app.state.pipeline = artifact["pipeline"]
    app.state.metadata = artifact["metadata"]
    yield


app = FastAPI(
    title="Heart Disease Prediction API",
    version="1.0.0",
    description=(
        "Assignment 17: trained scikit-learn model served by FastAPI, "
        "containerized with Docker. Educational demonstration only; "
        "not a clinical diagnosis or medical device. Use sample data, not patient information."
    ),
    lifespan=lifespan,
)


@app.get("/", include_in_schema=False)
def root():
    return RedirectResponse(url="/docs")


@app.get("/health", response_model=HealthResponse, tags=["Service"])
def health(request: Request):
    return {"status": "ok", "model_loaded": request.app.state.pipeline is not None}


@app.get("/info", response_model=ModelInfo, tags=["Service"])
def info(request: Request):
    metadata = request.app.state.metadata
    return {key: metadata[key] for key in ModelInfo.model_fields}


@app.post("/predict", response_model=PredictionResponse, tags=["Prediction"])
def predict(features: HeartFeatures, request: Request):
    row = pd.DataFrame([features.model_dump()], columns=FEATURES)
    predicted_class = request.app.state.pipeline.predict(row)[0]
    return {"heart_disease": bool(predicted_class == 1)}
