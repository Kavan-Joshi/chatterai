import os
from pathlib import Path

DATA_DIR = Path(__file__).parent / "data"
CHARACTERS_FILE = DATA_DIR / "characters.json"
CHAT_HISTORY_DIR = DATA_DIR / "chat_history"

AI_PROVIDER = os.environ.get("AI_PROVIDER", "groq")
AI_MODEL = os.environ.get("AI_MODEL", "llama3-8b-8192")
AI_BASE_URL = os.environ.get("AI_BASE_URL", "http://localhost:11434")
AI_API_KEY = os.environ.get("AI_API_KEY", "")

GROQ_BASE_URL = "https://api.groq.com/openai/v1"
GROQ_MODEL = os.environ.get("GROQ_MODEL", "llama3-8b-8192")

HOST = os.environ.get("HOST", "0.0.0.0")
PORT = int(os.environ.get("PORT", "8000"))

CHAT_HISTORY_DIR.mkdir(parents=True, exist_ok=True)
