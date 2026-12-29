# Assignment 17 — Bangla Quick Guide

## 1. Project চালানোর জন্য

ZIP extract করে যে folder-এ Dockerfile আছে সেখানে VS Code খুলুন।
Windows-এ Docker Desktop চালু থাকতে হবে।

VS Code Terminal (PowerShell):

```powershell
docker compose build
docker compose up -d
docker compose ps
```

তারপর browser: http://localhost:8000/docs

Swagger UI-তে:

- GET /health → Try it out → Execute
- GET /info → Try it out → Execute
- POST /predict → Try it out → sample JSON রাখুন → Execute

বন্ধ করতে:

```powershell
docker compose down
```

## 2. Docker না থাকলে

Python 3.12 ব্যবহার করুন। Trained model সাথে দেওয়া আছে; আবার train করার প্রয়োজন নেই।

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements-dev.txt
python -m uvicorn app.main:app --host 0.0.0.0 --port 8000
```

PowerShell execution policy activation block করলে activate ছাড়াই:
```powershell
.\.venv\Scripts\python.exe -m pip install -r requirements-dev.txt
.\.venv\Scripts\python.exe -m uvicorn app.main:app --host 0.0.0.0 --port 8000
```

নতুন Terminal খুলে:

```powershell
python scripts/smoke_test.py
```

## 3. GitHub Upload

GitHub-এ heart-disease-api নামে empty repository বানান। Terminal:

```powershell
git init
git add .
git commit -m "Complete assignment 17"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/heart-disease-api.git
git push -u origin main
```

YOUR_USERNAME নিজের GitHub username দিয়ে বদলাবেন। GitHub sign-in prompt এলে sign in করুন।

## 4. Render Deployment

Render Dashboard-এ sign in করুন: https://dashboard.render.com/
New > Web Service > GitHub repository connect > Docker.
Root Directory ফাঁকা, Dockerfile Path ./Dockerfile, Docker Build Context ., Health Check Path /health।
Free plan available থাকলে select করুন এবং Deploy দিন। কোনো paid plan accidental select করবেন না।
Live URL পাওয়া গেলে /docs খুলে test করবেন।

## 5. Submission

GitHub repository link এবং Render live URL জমা দিতে হবে।
Dummy URL জমা দেবেন না।

## Model সম্পর্কে viva

- Dataset: Kaggle Heart Disease Dataset (১০২৫ rows)।
- Duplicate বাদ দেওয়ার পর: ৩০২ unique rows।
- Logistic Regression, ৮০% training এবং ২০% testing।
- Test accuracy: 83.61%।
- joblib দিয়ে model save করা হয়েছে।
- FastAPI Pydantic দিয়ে input check করে এবং boolean prediction দেয়।
- Uvicorn API চালায়; Docker code, model, dependencies এক container-এ রাখে।
- Render সেই container cloud-এ চালাবে।
- এটি educational project, রোগ নির্ণয়ের জন্য ব্যবহার করা যাবে না।
