# Heart Disease Prediction API

## Live Deployment

- GitHub Repository: https://github.com/proallad/heart-disease-fastapi
- Live Application: https://heart-disease-fastapi-gij8.onrender.com/
- Swagger API Documentation: https://heart-disease-fastapi-gij8.onrender.com/docs

## Deployment and Testing Status

- Docker image built successfully.
- Docker container is running and healthy.
- GitHub repository published successfully.
- Application deployed successfully on Render.
- GET /health: Passed (HTTP 200).
- GET /info: Passed (HTTP 200).
- POST /predict: Passed (HTTP 200).

**Assignment 17 — FastAPI + Docker + Deployment**

A small educational REST API that loads a trained scikit-learn Logistic Regression pipeline, accepts 13 numeric features, and returns a boolean prediction of the dataset's heart-disease class. It is intended to demonstrate ML model serving and container deployment, not medical diagnosis. Do not enter real patient data.

## Architecture

```text
Kaggle heart.csv -> train_model.py -> model/heart_model.joblib
                                         |
Client / Swagger UI -> FastAPI -> Pydantic validation -> model -> JSON
                         |
                  Uvicorn in Docker
                         |
                   Render web service
```

## Files

```text
heart-disease-api/
├── app/
│   ├── __init__.py
│   ├── features.py
│   ├── main.py
│   └── schemas.py
├── model/
│   ├── heart_model.joblib
│   └── metadata.json
├── data/README.md
├── examples/predict.json
├── scripts/
│   ├── download_dataset.py
│   └── smoke_test.py
├── tests/test_api.py
├── .github/workflows/ci.yml
├── train_model.py
├── Dockerfile
├── docker-compose.yml
├── render.yaml
├── requirements.txt
├── requirements-dev.txt
├── .dockerignore
├── .gitignore
├── test-results.txt
├── GUIDE_BN.md
└── README.md
```

## 1. Run with Docker (recommended)

Install [Docker Desktop](https://www.docker.com/products/docker-desktop/) and start its engine. Open a terminal at the project root (the folder containing the Dockerfile).

```bash
docker compose build
docker compose up -d
docker compose ps
```

Open http://localhost:8000/docs for interactive Swagger UI. The root URL redirects to the docs.

Legacy Compose also works with `docker-compose build` and `docker-compose up`.

Stop the service:

```bash
docker compose down
```

No retraining is required: the trained joblib model is copied into the image.

## 2. Run without Docker (optional)

Use Python 3.12, the same minor release as the Docker base image.

```bash
python -m venv .venv
```

Activate on Windows PowerShell:

```powershell
.\.venv\Scripts\Activate.ps1
```

Or activate on Linux/macOS:

```bash
source .venv/bin/activate
```

```bash
python -m pip install -r requirements-dev.txt
python -m uvicorn app.main:app --host 0.0.0.0 --port 8000
```

## 3. Test endpoints

| Method | Route | Purpose |
| --- | --- | --- |
| GET | /health | Verify service and loaded model |
| GET | /info | Model type, feature names, version and class mapping |
| POST | /predict | Return a boolean class prediction |
| GET | /docs | Interactive Swagger API documentation |

Health:

```bash
curl http://localhost:8000/health
```

Expected:

```json
{"status":"ok","model_loaded":true}
```

Model information:

```bash
curl http://localhost:8000/info
```

Prediction (from the project root; use `curl.exe` on Windows if necessary):

```bash
curl -X POST http://localhost:8000/predict -H "Content-Type: application/json" -d @examples/predict.json
```

Example request:

```json
{
  "age": 55, "sex": 1, "cp": 2, "trestbps": 130, "chol": 240,
  "fbs": 0, "restecg": 1, "thalach": 155, "exang": 0,
  "oldpeak": 1.1, "slope": 2, "ca": 0, "thal": 2
}
```

The response has the form `{"heart_disease": true}` or `{"heart_disease": false}`. These are model predictions of the original dataset class, not medical results. Invalid categories, missing fields, unexpected fields, and invalid numbers produce HTTP 422.

An automated smoke test checks all three endpoints over HTTP:

```bash
python scripts/smoke_test.py http://localhost:8000
```

Unit/API contract tests (the server need not be running):

```bash
python -m unittest discover -s tests -v
```

## 4. Dataset and training (optional reproduction)

Dataset: [Heart Disease Dataset by johnsmith88](https://www.kaggle.com/datasets/johnsmith88/heart-disease-dataset).
Download using:

```bash
python scripts/download_dataset.py
python train_model.py
```

If Kaggle requires login, manually download its archive, extract `heart.csv` to `data/`, and execute `python train_model.py`.

The original CSV is not redistributed here because its Kaggle license is unspecified. Model weights, training code, source URL and dataset SHA-256 are supplied. Rebuild the Docker image after retraining.

### Model methodology and result

- 1,025 original records, 13 features, binary target.
- 723 duplicate rows removed before splitting; 302 unique rows.
- Stratified 80/20 split, random state 42: 241 training and 61 test rows.
- Scale numeric features; one-hot encode categorical codes; fit Logistic Regression.
- The saved pipeline includes preprocessing, so API inputs must be in original dataset units.
- Target: 0 = absence; 1 = presence, as defined by the supplied Kaggle listing.

Held-out test results (see `model/metadata.json`):

| Metric | Result |
| --- | ---: |
| Accuracy | 83.61% (51/61) |
| F1 (positive class) | 0.8485 |
| ROC AUC | 0.9048 |

Confusion matrix (rows = actual 0/1; columns = predicted 0/1): `[[23, 5], [5, 28]]`.

These are educational experimental results from a small historical dataset; they are not evidence of clinical validity. Numeric bounds in Pydantic are input guardrails, not medical reference intervals, and encoded categories match the file rather than relying on ambiguous original coding labels.

## 5. Push to GitHub

Create a new empty repository named `heart-disease-api` on GitHub. Do not initialize the remote with a README if using the commands below. Authenticate using Git Credential Manager or GitHub CLI, not by pasting credentials into files.

From the extracted project root:

```bash
git init
git add .
git commit -m "Complete FastAPI Docker heart disease prediction assignment"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/heart-disease-api.git
git push -u origin main
```

Replace YOUR_USERNAME with your own username. Confirm the repository includes the hidden files, app, model, and Docker configuration. GitHub Actions is configured to run API tests plus Docker Compose build and smoke checks on push.

## 6. Deploy to Render

1. Sign in at https://dashboard.render.com/.
2. Link GitHub and select **New > Web Service**.
3. Select the repository you just pushed. Grant Render access to it if prompted.
4. Enter the settings:

| Setting | Value |
| --- | --- |
| Name | heart-disease-api (or a unique variation) |
| Branch | main |
| Language / Runtime | Docker |
| Root Directory | Leave blank |
| Dockerfile Path | ./Dockerfile |
| Docker Build Context | . |
| Instance Type | Free, if available to your account |
| Health Check Path | /health |

5. Select **Deploy Web Service** and wait for Render to report a successful deployment. Do not override the Docker start command: the supplied image listens on all interfaces and honors the host's PORT variable.
6. Copy the real service URL from the dashboard. Open its `/docs` and test the endpoints.

Alternative: use a Render Blueprint with the supplied `render.yaml`; review the proposed resource and cost before creating it.

For deployed testing, replace the URL with the actual deployed service:

```bash
python scripts/smoke_test.py https://YOUR-SERVICE.onrender.com
```

Official documentation: [Docker on Render](https://render.com/docs/docker), [Web Services](https://render.com/docs/web-services), and [Health Checks](https://render.com/docs/health-checks).

## 7. Submission checklist

- [ ] GitHub repository link (actual URL after push)
- [ ] Live Render service URL (actual URL after deployment)
- [ ] Verify live /health, /info and /predict
- [ ] Capture Swagger and Render deploy screenshots if your instructor requires them

The project has been successfully built and tested using Docker on Windows, published to GitHub, and deployed on Render. All three live API endpoints have been verified successfully using cURL.
