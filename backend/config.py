import os
from pathlib import Path
from dotenv import load_dotenv

load_dotenv(Path(__file__).resolve().parent / ".env")

PROJECT_ROOT = Path(__file__).resolve().parent.parent
DATASET_PATH = Path(os.getenv("DATASET_PATH", str(PROJECT_ROOT / "Dataset" / "ml-100k")))
ARTIFACTS_PATH = Path(os.getenv("ARTIFACTS_PATH", str(PROJECT_ROOT / "backend" / "artifacts")))
FRONTEND_ORIGIN = os.getenv("FRONTEND_ORIGIN", "http://localhost:5173")
TMDB_API_KEY = os.getenv("TMDB_API_KEY", "")
