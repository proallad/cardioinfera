"""Verify a running local or hosted API with real HTTP requests."""
import argparse
import json
from pathlib import Path
from urllib.request import Request, urlopen


def request(base, path, payload=None):
    body = json.dumps(payload).encode() if payload is not None else None
    req = Request(base.rstrip("/") + path, data=body, headers={"Content-Type": "application/json"})
    with urlopen(req, timeout=90) as response:
        content = json.load(response)
        print(f"{req.get_method()} {path} -> {response.status}: {json.dumps(content)}")
        return response.status, content


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("base_url", nargs="?", default="http://localhost:8000")
    args = parser.parse_args()
    sample = json.loads((Path(__file__).resolve().parent.parent / "examples" / "predict.json").read_text())
    status, health = request(args.base_url, "/health")
    if status != 200 or health != {"status": "ok", "model_loaded": True}:
        raise RuntimeError("Health check failed")
    status, info = request(args.base_url, "/info")
    if status != 200 or len(info.get("features", [])) != 13:
        raise RuntimeError("Info check failed")
    status, prediction = request(args.base_url, "/predict", sample)
    if status != 200 or not isinstance(prediction.get("heart_disease"), bool):
        raise RuntimeError("Prediction check failed")
    print("All three HTTP smoke checks passed.")
