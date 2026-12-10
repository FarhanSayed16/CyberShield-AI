# PROJECT_RESTORE — AI_safe_Extension (CyberSentinel)

## 1. Project identity

- **Name:** AI_safe_Extension / CyberSentinel
- **Path:** `C:\Users\Manas\Desktop\AI_safe_Extension`
- **Repo:** https://github.com/FarhanSayed16/CyberShield-AI.git
- **Branch:** `release/v1.3.0`
- **Purpose:** Explainable cyber defense — FastAPI backend + React console + Chrome MV3 extension

## 2. What this project is

| Part | Path | Run |
|------|------|-----|
| Backend | `backend/` | `uvicorn app.main:app --reload --port 8000` |
| Frontend | `frontend/` | `npm run dev` → :5173 |
| Extension | `extension/` | Load unpacked in Chrome after build |
| Infra | `docker-compose.yml` | `docker compose up -d mongo redis` |
| DX script | `run-local.ps1` | Starts backend+frontend after venv exists |
| Docs | `doc/LOCAL_DEV_MERGED.md` | Authoritative local DX |

**Trained/artifact ML:** `backend/app/services/url_ml_model.pkl` — **KEEP**

## 3–5. Cleanup

**Removed:** `frontend/node_modules`, `frontend/dist`, `backend/.venv` or root venv if present, `dist/` build outputs that are not models  
**Kept:** `url_ml_model.pkl`, extension source, compose files, `.env.example`

## 6. Bring-back

```powershell
cd "C:\Users\Manas\Desktop\AI_safe_Extension"
docker compose up -d mongo redis

cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
copy .env.example .env   # fill Mongo, Gemini, etc.
uvicorn app.main:app --reload --port 8000
# health: http://localhost:8000/api/health

cd ..\frontend
npm ci
npm run dev
# http://localhost:5173
```

Or after backend venv + frontend install: `.\run-local.ps1`

## 7. Env names

See root/backend `.env.example`: Mongo/Redis URLs, `GEMINI_API_KEYS`, Safe Browsing / VT / Hive / NVIDIA keys, Stripe, `CORS_ORIGINS`, `FRONTEND_URL`, …

## 8–10. Verify

Health endpoint OK; dashboard `/dashboard`; confirm `url_ml_model.pkl` still on disk; load extension per README Step 4.
