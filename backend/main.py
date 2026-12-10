from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from backend.config import FRONTEND_ORIGIN
from backend.ml.load_artifacts import Artifacts

app = FastAPI(title="Personalized Movie Recommendation System", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[FRONTEND_ORIGIN, "http://localhost:5173", "http://127.0.0.1:5173", "http://localhost:5174", "http://127.0.0.1:5174"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
def startup():
    Artifacts.get()


from backend.api import routes  # noqa: E402

app.include_router(routes.router, prefix="/api")
