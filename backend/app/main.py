from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pathlib import Path

from app.routes import characters, chat
from app.config import PORT

app = FastAPI(title="ChatterAI", version="1.0.0", description="AI Character Chat Platform")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(characters.router)
app.include_router(chat.router)


frontend_dist = Path(__file__).parent.parent.parent / "frontend" / "dist"


@app.get("/api/health")
async def health():
    return {"status": "ok", "service": "ChatterAI"}


if frontend_dist.exists():
    app.mount("/", StaticFiles(directory=str(frontend_dist), html=True), name="frontend")
