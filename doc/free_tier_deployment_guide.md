# CyberSentinel — Free-Tier Deployment Guide

Deploy the platform as **one Render service** that serves the dashboard and the API together. Vercel collaborators are not required.

**Default release mode:** Gemini-only (`HF_API_URL` empty). Optional hybrid ML is documented but not required.

---

## Architecture Overview

| Component | Technology | Recommended Free Host |
| :--- | :--- | :--- |
| **Dashboard + API** | React build served by FastAPI | **Render** Blueprint (`render.yaml` + root `Dockerfile`) |
| **Database** | MongoDB | **MongoDB Atlas** (M0) |
| **Generative AI** | Gemini | **Google AI Studio** |
| **Heavy ML Models** (optional) | PyTorch / sklearn | Self-host / HF Space (`HF_API_URL`) |
| **Browser Extension** | Chrome MV3 | Load unpacked (or Chrome Web Store later) |

> **Render memory limit:** Free tier is ~512 MB RAM. Do **not** load Torch/transformers on Render. Leave `HF_API_URL` empty for Gemini-only. Optional remote classifiers are a post-v1 add-on (host your own inference URL if needed).

---

## Step 1: Database (MongoDB Atlas)

1. Create a free **M0** cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Create a DB user + allow Network Access `0.0.0.0/0` (or Render IPs).
3. Copy the connection string, e.g.  
   `mongodb+srv://USER:PASS@cluster.mongodb.net/cybersentinel?retryWrites=true&w=majority`

**Env name used by code:** `MONGODB_URI` (not `MONGO_URI`).

---

## Step 2: Heavy ML models (important — HF free tier changed)

As of mid‑2026, **new free Hugging Face accounts cannot create Gradio or Docker Spaces**. Only **Static** Spaces stay free. Docker/Gradio require a **PRO** subscription.

**Do not pick Static** for this project — Static cannot run FastAPI/Torch.

### Recommended free path: Gemini-only (no HF Space)

Skip the ML microservice. Leave `HF_API_URL` empty. The backend already falls back safely:

- Tier 1/2 remote ML → skipped / heuristic fallback when `HF_API_URL` is unset  
- Tier 3 → **Google Gemini** (free AI Studio key) handles phishing, URL, prompt, deepfake, anomaly  

On Render, set:

```env
HF_API_URL=
GEMINI_API_KEYS=your-google-ai-studio-key
USE_MOCK_AGENTS=false
```

This is the simplest **fully free** deploy.

### Optional later (if you want local models)

Leave `HF_API_URL` empty for v1. If you later host your own inference service, point `HF_API_URL` at it — the backend client in `backend/app/clients/hf_ml.py` already supports that. The former in-repo `cybersentinel-ml-api/` + weight dumps were removed from the monorepo to keep the tree lean.

---

## Step 3: One-host deploy (Render Blueprint)

This is the production path. The root `Dockerfile` builds the dashboard with empty `VITE_API_URL` / `VITE_WS_URL`, then FastAPI serves that UI and `/api` on the same HTTPS origin.

1. Push this repo to GitHub (`main`).
2. Open [Render Dashboard](https://dashboard.render.com) → **New** → **Blueprint**.
3. Connect GitHub and select `FarhanSayed16/CyberShield-AI`.
4. Render reads `render.yaml` and creates web service `cybersentinel`.
5. When prompted for secrets, paste:

| Variable | Value |
| :--- | :--- |
| `MONGODB_URI` | Atlas connection string |
| `GEMINI_API_KEYS` | Google AI Studio key(s), comma-separated |
| `CORS_ORIGINS` | Leave blank. Render’s public URL is added automatically |
| `FRONTEND_URL` | Leave blank. Invite links use the Render URL |

`JWT_SECRET` and `API_KEY` are generated. After deploy, copy `API_KEY` from the service **Environment** tab for the extension.

6. Atlas → **Network Access** → add `0.0.0.0/0`.
7. Wait until the service is Live. Open `https://<service>.onrender.com`.
8. `GET /api/health` should show `db: connected`.
9. Sign in on that same URL. Demo data already in Atlas still works if `DB_NAME=cybersentinel_db`.

Render free instances sleep after idle time. The first request after sleep can take about a minute.

**Local image check** (Docker Desktop running):

```bash
docker build -t cybersentinel .
docker run --rm -p 8000:8000 --env-file backend/.env -e ENVIRONMENT=production -e STORAGE_BACKEND=mongodb -e API_KEY=replace-with-a-long-random-secret cybersentinel
```

Production refuses a weak `API_KEY` / `JWT_SECRET`. Local `backend/.env` often still has `API_KEY=dev-key`, so pass a long random `API_KEY` for the container. Keep `JWT_SECRET` at least 32 characters.

---

## Step 4: Browser Extension

1. Chrome → `chrome://extensions` → Developer Mode → **Load unpacked** → select `extension/`.
2. Open the extension popup → **Save Settings** with:
   - API URL: `https://<service>.onrender.com` (origin only, no `/api` suffix)
   - API key: the generated Render `API_KEY`
   - Dashboard URL: `https://<service>.onrender.com`
3. Confirm “Open Full Dashboard” opens the Render origin.

Store packaging: see `extension/CHROME_WEB_STORE_CHECKLIST.md`.

---

## Deploy acceptance checklist (staging dry-run)

Run once against a staging/prod pair before demos:

- [ ] Atlas cluster reachable; `GET /api/health` → `db: connected`, `pipeline_mode: gemini_only` (or `hybrid` if ML set)
- [ ] Render env: strong generated `API_KEY` and `JWT_SECRET`, `ENVIRONMENT=production`, Atlas URI set
- [ ] Dashboard and API share the Render origin; login is not calling localhost
- [ ] Dashboard login/scan works (URL + text)
- [ ] WebSocket live feed connects
- [ ] Extension dashboard URL + API URL point at the Render origin
- [ ] Optional: cron-job.org ping `GET /api/health` every ~14 minutes to reduce Render cold starts
- [ ] `/api/agent/*` not available in production
- [ ] Intel sharing (`/api/intel`) treated as **experimental API-only** — no console UI claimed

### Staging dry-run notes

Record date, URLs, and who ran the checklist here when you validate:

```
Date:
App URL:
Pipeline mode:
Operator:
Result: pass / fail (notes)
```

---

## Tips

1. Keep Render awake: ping `GET /api/health` every ~14 minutes (e.g. cron-job.org).
2. Gemini free tier rate limits (~15 RPM) — avoid aggressive batching.
3. Store history in MongoDB; do not rely on Render logs alone.
4. Product release decision: **Gemini-only** (default) **or** ML-wired (`HF_API_URL` set) — see Phase 4 plan.

---

## Quick env name cheat sheet

| Wrong / outdated | Correct (used by code) |
| :--- | :--- |
| `MONGO_URI` | `MONGODB_URI` |
| `GEMINI_API_KEY` | `GEMINI_API_KEYS` |
| `VITE_API_BASE_URL` | `VITE_API_URL` |
| (missing) | `HF_API_URL` |
| (missing) | `ENVIRONMENT` |
| (missing) | `VITE_WS_URL` |
