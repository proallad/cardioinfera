"""API contract tests. Run: python -m unittest discover -s tests -v"""
import json
import unittest
from pathlib import Path

from fastapi.testclient import TestClient

from app.features import FEATURES
from app.main import app

SAMPLE = json.loads((Path(__file__).resolve().parent.parent / "examples" / "predict.json").read_text())


class ApiTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.context = TestClient(app)
        cls.client = cls.context.__enter__()

    @classmethod
    def tearDownClass(cls):
        cls.context.__exit__(None, None, None)

    def test_health(self):
        r = self.client.get("/health")
        self.assertEqual(r.status_code, 200)
        self.assertEqual(r.json(), {"status": "ok", "model_loaded": True})

    def test_info(self):
        r = self.client.get("/info")
        self.assertEqual(r.status_code, 200)
        self.assertEqual(r.json()["features"], FEATURES)
        self.assertEqual(r.json()["model_type"], "Logistic Regression")

    def test_predict(self):
        r = self.client.post("/predict", json=SAMPLE)
        self.assertEqual(r.status_code, 200)
        self.assertEqual(set(r.json()), {"heart_disease"})
        self.assertIs(type(r.json()["heart_disease"]), bool)

    def test_predict_order_invariance(self):
        r1 = self.client.post("/predict", json=SAMPLE)
        r2 = self.client.post("/predict", json=dict(reversed(list(SAMPLE.items()))))
        self.assertEqual(r1.json(), r2.json())

    def test_missing_feature(self):
        payload = dict(SAMPLE)
        payload.pop("age")
        self.assertEqual(self.client.post("/predict", json=payload).status_code, 422)

    def test_invalid_category(self):
        self.assertEqual(self.client.post("/predict", json={**SAMPLE, "cp": 99}).status_code, 422)

    def test_extra_field(self):
        self.assertEqual(self.client.post("/predict", json={**SAMPLE, "unknown": 42}).status_code, 422)

    def test_invalid_number_type(self):
        self.assertEqual(self.client.post("/predict", json={**SAMPLE, "age": "55"}).status_code, 422)

    def test_docs(self):
        self.assertEqual(self.client.get("/docs").status_code, 200)
        self.assertEqual(self.client.get("/openapi.json").status_code, 200)

    def test_root_redirect(self):
        r = self.client.get("/", follow_redirects=False)
        self.assertEqual(r.status_code, 307)
        self.assertEqual(r.headers["location"], "/docs")


if __name__ == "__main__":
    unittest.main()
