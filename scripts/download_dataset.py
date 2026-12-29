"""Download only heart.csv from the assignment's official Kaggle archive."""
import argparse
import io
from pathlib import Path
from urllib.request import urlopen
from zipfile import ZipFile

URL = "https://www.kaggle.com/api/v1/datasets/download/johnsmith88/heart-disease-dataset"


def download(destination: Path):
    with urlopen(URL, timeout=60) as response:
        archive_bytes = response.read()
    with ZipFile(io.BytesIO(archive_bytes)) as archive:
        csv = archive.read("heart.csv")
    destination.parent.mkdir(parents=True, exist_ok=True)
    destination.write_bytes(csv)
    print(f"Downloaded {destination} ({len(csv):,} bytes)")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, default=Path("data/heart.csv"))
    args = parser.parse_args()
    download(args.output)
