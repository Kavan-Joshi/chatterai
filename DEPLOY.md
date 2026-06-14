# ChatterAI — Cloud Deployment Guide

Deploy for free so the app works on your phone without your laptop running.

## Architecture
- **Frontend**: Vercel (free static hosting)
- **Backend**: Render (free Python web service)
- **AI**: Groq free tier (no local Ollama needed)

---

## Step 1: Get a Free Groq API Key

1. Go to https://console.groq.com
2. Sign up / log in
3. Go to **API Keys** → **Create API Key**
4. Copy the key (starts with `gsk_...`)

---

## Step 2: Push to GitHub

```bash
cd chatterai
git init
git add .
git commit -m "Initial ChatterAI setup"
```

Create a repo on GitHub, then:
```bash
git remote add origin https://github.com/YOUR_USERNAME/chatterai.git
git push -u origin main
```

---

## Step 3: Deploy Backend to Render

1. Go to https://dashboard.render.com → **New** → **Web Service**
2. Connect your GitHub repo
3. Set:
   - **Root Directory**: `backend`
   - **Runtime**: Python 3
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `python -c "import uvicorn; uvicorn.run('app.main:app', host='0.0.0.0', port=$PORT)"`
4. Add **Environment Variables**:
   - `AI_PROVIDER` = `groq`
   - `AI_API_KEY` = *(your Groq key from Step 1)*
   - `AI_MODEL` = `llama3-8b-8192`
5. Click **Create Web Service** (Free plan)
6. Wait for deploy — note your backend URL (e.g. `https://chatterai-backend.onrender.com`)

---

## Step 4: Deploy Frontend to Vercel

1. Go to https://vercel.com → **New Project**
2. Import your GitHub repo
3. Set:
   - **Root Directory**: `frontend`
   - **Framework Preset**: Vite
4. Add **Environment Variable**:
   - `VITE_API_URL` = `https://YOUR-BACKEND.onrender.com/api`
5. Click **Deploy**
6. Your app is live! (e.g. `https://chatterai.vercel.app`)

---

## Step 5: Open on Phone

Open your Vercel URL on your phone. It works 24/7 without your laptop.

---

## Local Development (with Ollama)

If you want to run locally with Ollama instead:

```bash
# Start backend with Ollama
set AI_PROVIDER=ollama
set AI_MODEL=llama3
python run.py

# Start frontend
cd frontend && npm run dev
```
