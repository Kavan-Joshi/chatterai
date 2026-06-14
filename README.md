# ChatterAI

AI Character Chat Platform — an open-source alternative to CHAI.

Chat with AI-powered characters, create your own, and have immersive conversations — all running locally for free.

## Features

- **Character Browsing** — Discover unique AI personalities across categories
- **Real-time Chat** — Immersive conversations with character-aware AI
- **Character Creation** — Build custom characters with personality, backstory, and speaking style
- **Chat History** — All conversations saved and resumable
- **Free AI** — Runs on Ollama (local, no API keys needed) or Groq (free tier)
- **Dark Theme** — Beautiful dark UI with gradient accents

## Quick Start

### Prerequisites

- Python 3.11+
- Node.js 20+
- [Ollama](https://ollama.ai) (for free local AI)

### 1. Install Ollama & download a model

```bash
# Install Ollama from https://ollama.ai
ollama pull llama3
```

### 2. Start the backend

```bash
cd chatterai/backend
pip install -r requirements.txt
python run.py
```

### 3. Start the frontend

```bash
cd chatterai/frontend
npm install
npm run dev
```

### 4. Open the app

Navigate to **http://localhost:3000**

## Using Groq (Free Cloud AI)

If you prefer cloud AI without running Ollama locally:

```bash
# Set environment variables before starting backend
set AI_PROVIDER=groq
set AI_API_KEY=your-groq-api-key
set GROQ_MODEL=llama3-8b-8192

python run.py
```

Get a free API key at [console.groq.com](https://console.groq.com)

## Using Docker

```bash
docker-compose up
```

This starts Ollama, the backend, and the frontend together.

## AI Provider Configuration

| Provider | `AI_PROVIDER` | `AI_MODEL` | `AI_BASE_URL` | API Key |
|----------|--------------|-------------|---------------|---------|
| Ollama (local) | `ollama` | `llama3` | `http://localhost:11434` | None |
| Groq (free) | `groq` | `llama3-8b-8192` | — | `AI_API_KEY` |
| OpenAI | `openai` | `gpt-4o-mini` | — | `AI_API_KEY` |
| Custom | `custom` | any | your endpoint | `AI_API_KEY` |

## Project Structure

```
chatterai/
├── backend/
│   ├── app/
│   │   ├── main.py              # FastAPI app entry
│   │   ├── config.py            # Configuration
│   │   ├── models/              # Pydantic models
│   │   │   ├── character.py     # Character + Personality
│   │   │   └── chat.py          # Chat session + Messages
│   │   ├── routes/              # API endpoints
│   │   │   ├── characters.py    # CRUD + browse + search
│   │   │   └── chat.py          # Chat + sessions
│   │   ├── services/            # Business logic
│   │   │   ├── ai_service.py    # AI provider abstraction
│   │   │   ├── character_service.py
│   │   │   └── chat_service.py
│   │   └── data/
│   │       └── characters.json  # 8 seed characters
│   ├── requirements.txt
│   └── run.py
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── components/          # Reusable UI components
│   │   ├── pages/               # Home, Browse, Chat, Create
│   │   ├── services/api.js      # API client
│   │   └── styles/App.css       # Dark theme
│   ├── package.json
│   └── vite.config.js
├── docker-compose.yml
└── README.md
```

## Built-in Characters

| Name | Category | Description |
|------|----------|-------------|
| Luna | Fantasy | Mystical stargazer with poetic wisdom |
| Captain Rex | Sci-Fi | Grizzled space marine with stories |
| Chef Mimi | Lifestyle | Sassy culinary queen |
| Detective Kuro | Mystery | Hardboiled noir detective |
| Sage | Helper | Ancient philosopher, modern wisdom |
| Zara | Sci-Fi | Cyberpunk hacker from 2087 |
| Dr. Ember | Education | Eccentric mad scientist |
| Atlas | Lifestyle | Energetic fitness coach |

## API Endpoints

- `GET /api/characters` — List characters (filter by category, search)
- `GET /api/characters/{id}` — Get character details
- `POST /api/characters` — Create a character
- `PUT /api/characters/{id}` — Update a character
- `DELETE /api/characters/{id}` — Delete a character
- `GET /api/characters/categories` — List categories
- `POST /api/chat` — Send a message (returns AI response)
- `GET /api/chat/sessions` — List chat sessions
- `GET /api/chat/sessions/{id}` — Get session with messages
- `DELETE /api/chat/sessions/{id}` — Delete a session
