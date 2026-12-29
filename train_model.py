"""Train and save the course-assignment classifier reproducibly."""
import argparse
import hashlib
import json
from pathlib import Path

import joblib
import pandas as pd
import sklearn
from sklearn.compose import ColumnTransformer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, confusion_matrix, f1_score, roc_auc_score
from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler

from app.features import CATEGORICAL_FEATURES, FEATURES, NUMERIC_FEATURES, TARGET


def train(data_path: Path, model_dir: Path) -> dict:
    raw = pd.read_csv(data_path)
    required = FEATURES + [TARGET]
    if set(raw.columns) != set(required):
        raise ValueError(f"Expected dataset columns: {required}")
    raw = raw[required].apply(pd.to_numeric, errors="raise")
    if raw.isna().any().any() or set(raw[TARGET].unique()) != {0, 1}:
        raise ValueError("Expected complete numeric data with binary target 0 and 1.")

    clean = raw.drop_duplicates().reset_index(drop=True)
    if clean.duplicated(subset=FEATURES).any():
        raise ValueError("Identical feature vectors have conflicting labels; review data.")
    X = clean[FEATURES]
    y = clean[TARGET].astype(int)
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )

    preprocessing = ColumnTransformer([
        ("numeric", StandardScaler(), NUMERIC_FEATURES),
        ("categorical", OneHotEncoder(handle_unknown="ignore"), CATEGORICAL_FEATURES),
    ])
    pipeline = Pipeline([
        ("preprocessing", preprocessing),
        ("classifier", LogisticRegression(max_iter=1000, random_state=42)),
    ])
    pipeline.fit(X_train, y_train)
    predictions = pipeline.predict(X_test)
    probabilities = pipeline.predict_proba(X_test)[:, 1]

    metadata = {
        "model_type": "Logistic Regression",
        "model_version": "1.0.0",
        "features": FEATURES,
        "target_mapping": {"0": "absence", "1": "presence"},
        "dataset_url": "https://www.kaggle.com/datasets/johnsmith88/heart-disease-dataset",
        "dataset_sha256": hashlib.sha256(data_path.read_bytes()).hexdigest(),
        "raw_rows": len(raw),
        "duplicates_removed": len(raw) - len(clean),
        "unique_rows": len(clean),
        "train_rows": len(X_train),
        "test_rows": len(X_test),
        "split_random_state": 42,
        "accuracy": round(float(accuracy_score(y_test, predictions)), 4),
        "f1_score": round(float(f1_score(y_test, predictions)), 4),
        "roc_auc": round(float(roc_auc_score(y_test, probabilities)), 4),
        "confusion_matrix": confusion_matrix(y_test, predictions, labels=[0, 1]).tolist(),
        "scikit_learn_version": sklearn.__version__,
        "intended_use": "Educational demonstration only; not a clinical diagnosis or medical device.",
    }
    model_dir.mkdir(parents=True, exist_ok=True)
    joblib.dump({"pipeline": pipeline, "metadata": metadata}, model_dir / "heart_model.joblib", compress=3)
    (model_dir / "metadata.json").write_text(json.dumps(metadata, indent=2) + "\n", encoding="utf-8")
    return metadata


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--data", type=Path, default=Path("data/heart.csv"))
    parser.add_argument("--model-dir", type=Path, default=Path("model"))
    args = parser.parse_args()
    print(json.dumps(train(args.data, args.model_dir), indent=2))
