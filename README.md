<div align="center">

<img src="frontend/public/logo.png" alt="CyberSentinel" width="160" />

# CyberSentinel

### Explainable AI-Powered Cyber Defense Platform

**Detect · Analyze · Explain · Remediate**

[![Status](https://img.shields.io/badge/Status-Active-0F766E?style=for-the-badge)](https://github.com/)
[![Python](https://img.shields.io/badge/Python-3.10+-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://python.org)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.135-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://mongodb.com)
[![Chrome](https://img.shields.io/badge/Extension-Manifest%20V3-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://developer.chrome.com/docs/extensions/mv3/)

[**Quick Start**](#quick-start) · [**Download Extension**](#-browser-extension) · [**Documentation**](#-documentation) · [**Deploy**](#-deployment)

</div>

---

## 🔍 What is CyberSentinel?

**CyberSentinel** is a full-stack, explainable cyber defense platform that protects users across the browser and an operator console. Unlike traditional security tools that return a single "safe/unsafe" verdict, CyberSentinel provides **indicators, plain-language explanations, and recommended actions** — making every decision transparent and actionable.

> 💡 **Key Differentiator:** Every analysis returns a consistent explainability contract:
> `risk_score` · `threat_level` · `indicators` · `explanation` · `recommended_actions`

### What it detects

| Threat Type | Description |
| :--- | :--- |
| 🔗 **Phishing & Malicious URLs** | Lookalike domains, credential harvest patterns, urgency language |
| 🧠 **Prompt Injection** | Jailbreaks, system-prompt leaks, embedded payloads |
| 🎭 **Deepfake / Synthetic Media** | Image authenticity signals only. Video analysis is not included |
| 📧 **Email & Message Threats** | Domain mismatch, suspicious phrases, embedded malicious links |

---

## 📸 Product Preview

### 🖥️ Landing Page
<br />
<p align="center">
  <img src="frontend/public/Preview_images/01-landing-hero.png" alt="CyberSentinel Landing Page" width="900" />
</p>
<p align="center"><em>Brand-first landing experience with explainable analysis mock and product CTAs</em></p>

### 📊 Operator Console — Live Scan
<br />
<p align="center">
  <img src="frontend/public/Preview_images/02-dashboard-scan.png" alt="Live Scan Dashboard" width="900" />
</p>
<p align="center"><em>Threat Analyzer with URL / text / prompt / deepfake inputs and engine tier selection</em></p>

### 📜 Threat History
<br />
<p align="center">
  <img src="frontend/public/Preview_images/03-threat-history.png" alt="Threat History" width="900" />
</p>
<p align="center"><em>Filterable event log with risk scores, levels, compare mode, and CSV export</em></p>

### 📈 Security Analytics
<br />
<p align="center">
  <img src="frontend/public/Preview_images/04-analytics.png" alt="Security Analytics" width="900" />
</p>
<p align="center"><em>KPI cards and attack timeline for operational visibility</em></p>

### 🧩 Browser Extension — Action Center
<br />
<p align="center">
  <img src="frontend/public/Preview_images/05-extension-action-center.png" alt="Extension Action Center" width="420" />
  &nbsp;&nbsp;
  <img src="frontend/public/Preview_images/06-extension-results.png" alt="Extension Analysis Results" width="420" />
</p>
<p align="center"><em>In-page Action Center: tier selection, URL/text scan, deepfake upload, live detection, and explainable results</em></p>

---

## ⚙️ Multi-Tier Detection Engine

CyberSentinel uses a **three-tier detection pipeline**. The default free deploy is **Gemini-only** (`pipeline_mode: gemini_only`). Optional remote classifiers unlock when you set `HF_API_URL` to a hosted `cybersentinel-ml-api` (`pipeline_mode: hybrid`).

**Phase 4 decision:** **Option A — Gemini-only by default** (recommended for free-tier hosting). Remote ML remains optional.

```
┌─────────────┐      ┌─────────────┐      ┌─────────────┐
│   TIER 1    │ ───► │   TIER 2    │ ───► │   TIER 3    │
│ Fast triage │      │ Enrichment  │      │ Explainable │
│             │      │             │      │  Decision   │
│ Heuristics  │      │ Safe Browse │      │   Gemini    │
│ Optional ML │      │ VirusTotal  │      │ Structured  │
│             │      │ Optional ML │      │    JSON     │
└─────────────┘      └─────────────┘      └─────────────┘
```

| Tier | Purpose | Technology | Notes |
| :---: | :--- | :--- | :--- |
| **T1** | Fast triage | Lexical heuristics; optional remote ML via `HF_API_URL` | Not “always-on local custom ML” on free hosts |
| **T2** | Enrichment | Safe Browsing / VirusTotal when keyed; optional remote ML | |
| **T3** | Explainability | Google Gemini structured JSON | Primary path for Gemini-only mode |

> Users can run **Auto** (recommended) or force a single tier from the dashboard or extension. Geographic analytics and domain reputation on free tier are **heuristic / simulated** signals, not live WHOIS maps.

---

## 🏗️ System Architecture

```
┌──────────────────────────────────┐     ┌──────────────────────────────────┐
│     React Operator Console       │     │     Chrome Extension (MV3)       │
│     Vite · TypeScript · MUI      │     │     Quickball / Action Center    │
│     Tailwind · Framer Motion     │     │     Content · Background · Popup │
└───────────────┬──────────────────┘     └───────────────┬──────────────────┘
                │         REST / WebSocket               │
                └──────────────────┬─────────────────────┘
                                   ▼
                ┌──────────────────────────────────────────┐
                │         FastAPI Backend (:8000)           │
                │                                          │
                │  /api/analyze    Threat analysis          │
                │  /api/threats    Event history            │
                │  /api/stats      Dashboard aggregates     │
                │  /api/chat       Security assistant       │
                │  /api/report     Extension reports        │
                │  /api/rules      Custom policy engine     │
                │  /api/health     Health check             │
                └───────────┬──────────┬───────────────────┘
                            │          │
              ┌─────────────┘          └─────────────┐
              ▼                                      ▼
     ┌──────────────────┐               ┌──────────────────┐
     │    MongoDB        │               │  Google Gemini    │
     │    Beanie ODM     │               │  Tier 3 Explain   │
     │    threat_events  │               │  Assistant Chat   │
     └──────────────────┘               └──────────────────┘
```

---

## 🛠️ Technology Stack

<table>
<tr>
<td width="140"><strong>Layer</strong></td>
<td><strong>Technologies</strong></td>
</tr>
<tr>
<td>🎨 <strong>Frontend</strong></td>
<td>React 19 · TypeScript · Vite 6 · Material UI · Tailwind CSS · Zustand · Framer Motion · Recharts</td>
</tr>
<tr>
<td>⚙️ <strong>Backend</strong></td>
<td>FastAPI · Uvicorn · Pydantic Settings · Loguru · httpx · Motor</td>
</tr>
<tr>
<td>🗄️ <strong>Database</strong></td>
<td>MongoDB · Motor (async driver) · Beanie ODM</td>
</tr>
<tr>
<td>🤖 <strong>AI Engine</strong></td>
<td>Google Gemini (<code>gemini-2.5-flash-lite</code>) · Optional remote ML API</td>
</tr>
<tr>
<td>🧩 <strong>Extension</strong></td>
<td>Chrome Manifest V3 · Vanilla JS · Content / Background / Popup scripts</td>
</tr>
<tr>
<td>📦 <strong>ML Models</strong></td>
<td>Trained artifacts under <code>models/</code> (URL / text / deepfake weights)</td>
</tr>
</table>

---

## 📁 Repository Structure

```
CyberShield AI/
│
├── 🔧 backend/                     # FastAPI application
│   ├── app/
│   │   ├── api/v1/                 # Route handlers (analyze, threats, stats, chat, …)
│   │   ├── clients/                # Gemini, Safe Browsing, VirusTotal integrations
│   │   ├── services/               # Phishing, URL, prompt, deepfake, risk engine
│   │   ├── db/                     # Beanie models & CRUD operations
│   │   └── core/                   # Config, security, prompt templates
│   ├── Dockerfile
│   ├── docker-compose.yml
│   ├── requirements.txt
│   └── .env.example
│
├── 🎨 frontend/                    # React operator console + landing page
│   ├── public/
│   │   ├── logo.png                # Official CyberSentinel brand mark
│   │   └── Preview_images/         # Product screenshots for documentation
│   ├── src/
│   │   ├── pages/                  # Landing, Dashboard, Threats, Analytics, …
│   │   ├── features/               # Scan, threats, analytics, assistant, landing
│   │   ├── components/             # Layout, brand logo, shared UI components
│   │   └── api/                    # Axios client & endpoint definitions
│   └── .env.example
│
├── 🧩 extension/                   # Chrome Manifest V3 extension
│   ├── manifest.json
│   ├── popup.html / popup.js       # Extension popup UI
│   ├── content.js / content.css    # Quickball & Action Center injection
│   └── background.js               # Service worker for event handling
│
├── 📚 doc/                         # Architecture, phases, legal, ops, reference specs
└── 📄 README.md
```

---

## 🚀 Quick Start

### Prerequisites

| Requirement | Version | Link |
| :--- | :--- | :--- |
| Node.js | 18+ | [nodejs.org](https://nodejs.org/) |
| Python | 3.10+ | [python.org](https://python.org/) |
| MongoDB | Any | [MongoDB Atlas (free)](https://www.mongodb.com/cloud/atlas) |
| Gemini API Key | — | [Google AI Studio](https://aistudio.google.com/) |

### Step 1: Clone the Repository

```bash
git clone https://github.com/FarhanSayed16/CyberShield-AI.git
cd CyberShield-AI
```

> **Monorepo local DX:** see [`doc/LOCAL_DEV_MERGED.md`](doc/LOCAL_DEV_MERGED.md) or run `.\run-local.ps1` (Windows). Infra: `docker compose up -d mongo redis`.  
> **Phase 2 API:** one backend serves Threat Explainer + AI Guard. Seed demo org: `cd backend && python -m app.scripts.seed_org` (use `STORAGE_BACKEND=memory` for no Mongo). Details: [`doc/Phase2_Backend_Integration.md`](doc/Phase2_Backend_Integration.md).

### Step 2: Start the Backend

```bash
cd backend

# Create and activate virtual environment
python -m venv .venv
# Windows:
.venv\Scripts\activate
# macOS / Linux:
source .venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Configure environment
cp .env.example .env
# Edit .env with your MongoDB URI, Gemini API keys, etc.

# Launch the server
uvicorn app.main:app --reload --port 8000
```

✅ **Verify:** Open http://localhost:8000/api/health
📖 **API Docs:** Open http://localhost:8000/docs

### Step 3: Start the Frontend

```bash
cd frontend
npm install
npm run dev
```

✅ **Verify:** Open http://localhost:5173
- Landing page: `/`
- Operator console: `/dashboard`

### Step 4: Load the Extension

1. Navigate to `chrome://extensions` in your browser
2. Enable **Developer mode** (top right toggle)
3. Click **Load unpacked** → select the `extension/` folder
4. Open the popup → set API URL to `http://localhost:8000/api` and your API key

---

## 🔐 Environment Configuration

<details>
<summary><strong>Backend</strong> — <code>backend/.env</code></summary>

| Variable | Required | Description |
| :--- | :---: | :--- |
| `MONGODB_URI` | ✅ | MongoDB connection string |
| `DB_NAME` | — | Database name (default: `cybersentinel`) |
| `GEMINI_API_KEYS` | ✅ | One or more Gemini keys, comma-separated |
| `API_KEY` | ✅ | Shared secret for `X-API-Key` header auth |
| `ENVIRONMENT` | — | Set `production` to refuse weak `API_KEY` and gate agents |
| `CORS_ORIGINS` | ✅ | Comma-separated frontend origins |
| `HF_API_URL` | — | Optional remote ML base URL (leave empty for Gemini-only) |
| `USE_MOCK_AGENTS` | — | Set `false` for real Gemini responses |

</details>

<details>
<summary><strong>Frontend</strong> — <code>frontend/.env</code></summary>

| Variable | Required | Description |
| :--- | :---: | :--- |
| `VITE_API_URL` | ✅ | Backend origin, e.g. `http://localhost:8000` |
| `VITE_API_KEY` | ✅ | Must match backend `API_KEY` |
| `VITE_WS_URL` | — | WebSocket threats URL, e.g. `ws://localhost:8000/api/ws/threats` |
| `VITE_USE_MOCKS` | — | Set `false` for real API calls |

> ⚠️ **Production:** leave `VITE_API_URL` and `VITE_WS_URL` empty so the built dashboard calls the same host. See `frontend/.env.production`.

</details>

---

## 📡 API Reference

All authenticated requests require the header: `X-API-Key: <your-api-key>`

| Method | Endpoint | Description |
| :---: | :--- | :--- |
| `POST` | `/api/analyze` | 🔍 Main threat analysis (`type`, `content`, `source`, `tier`) |
| `GET` | `/api/analyze/domain` | 🌐 Domain reputation check |
| `GET` | `/api/threats` | 📜 Paginated threat history (filterable by `threat_type`, `threat_level`) |
| `GET` | `/api/threats/{id}` | 📄 Single event detail |
| `GET` | `/api/stats` | 📊 Dashboard aggregate statistics |
| `POST` | `/api/chat` | 💬 AI security assistant |
| `POST` | `/api/report` | 🚨 Manual threat reports from the extension |
| `GET` | `/api/health` | ❤️ Health check |

> 📖 **Full interactive API docs:** http://localhost:8000/docs

---

## 🧩 Browser Extension

The Chrome extension provides real-time protection on every page you visit:

| Feature | Description |
| :--- | :--- |
| 🎯 **Action Center** | Risk score display, tier picker, URL/text scan, deepfake upload |
| 🔴 **Live Detection** | Background page monitoring with pause/resume control |
| 📊 **Results Overlay** | In-page panel with risk, confidence, explanation, and remediation |
| 🤖 **Ask CyberSentinel** | AI assistant chat with optional page URL context |
| 🖥️ **Dashboard Link** | One-click jump to the full operator console |

---

## ☁️ Deployment

One Render service hosts the dashboard and the API together. Vercel is not required.

| Component | Service | Notes |
| :--- | :--- | :--- |
| 🗄️ Database | **MongoDB Atlas** (M0 free tier) | Existing `cybersentinel_db` is fine |
| ⚙️ App (UI + API) | **Render** Blueprint | Repo root `Dockerfile` + `render.yaml` |
| 🧩 Extension | Load unpacked | Point API URL at the Render origin |

1. Push this repo to GitHub.
2. [Render](https://dashboard.render.com) → **New** → **Blueprint** → select `CyberShield-AI`.
3. When prompted, paste `MONGODB_URI` and `GEMINI_API_KEYS`. Leave `CORS_ORIGINS` and `FRONTEND_URL` blank.
4. In Atlas → **Network Access**, allow `0.0.0.0/0` (Render free IPs change).
5. Open the Render URL, sign in, then set the extension API URL to that same origin (no `/api` suffix).

Render generates `JWT_SECRET` and `API_KEY`. Copy `API_KEY` from the service Environment tab into the extension.

> Leave `HF_API_URL` empty for **Gemini-only** mode.

- 📘 [Free-Tier Deployment Guide](doc/free_tier_deployment_guide.md)
- 📘 [Staging runbook](doc/ops/Staging_Runbook.md)

---

## 📚 Documentation

| Document | Description |
| :--- | :--- |
| 📘 [External APIs & obtainment](doc/External_APIs_And_Obtainment_Guide.md) | Keys, mocks, and where to get each service |
| 📘 [Master Integration Execution Plan](doc/Master_Integration_Execution_Plan.md) | Phases 0–8 checklist (integration → sellable release) |
| 📘 [Phase 0 Decisions](doc/Phase0_Kickoff_And_Decisions.md) | Locked brand, wedge, monorepo layout |
| 📘 [Phase 1 Architecture & Env](doc/Phase1_Architecture_And_Env.md) | Frozen architecture + env contract |
| 📘 [Local Dev (merged)](doc/LOCAL_DEV_MERGED.md) | `run-local.ps1` + Compose |
| 📘 [Product Idea & Selling Plan](doc/Product_Idea_And_Selling_Plan.md) | Short pitch + GTM |
| 📘 [Combined Product Plan](doc/Combined_Product_And_Integration_Plan.md) | Keep/drop + merge strategy |
| 📘 [AISentinel reference specs](doc/reference/README.md) | Former aiextinct Plan/docs (reference only) |
| 📘 [Phased Implementation Plan](doc/Phased_Implementation_Plan.md) | CS engineering Phases 1–5 (complete) |
| 📘 [Full Project Audit](doc/Full_Project_Audit_Fixes_And_Improvements.md) | Canonical gaps / fixes (IDs) |
| 📘 [Free-Tier Deployment Guide](doc/free_tier_deployment_guide.md) | Atlas → Render → Vercel → extension checklist |
| 📘 [Staging / ops](doc/ops/Staging_Runbook.md) | Staging dry-run + backup notes |
| 📘 [Chrome Web Store Checklist](extension/CHROME_WEB_STORE_CHECKLIST.md) | Extension packaging prep |

> **Monorepo:** One product only. Live code = `backend/` · `frontend/` · `extension/`. Specs = `doc/` (+ `doc/reference/`). No nested second git repo.

> **Product surface:** AI Workplace Guard (orgs, DLP, AI-site monitoring) + Threat Explainer. Leave `HF_API_URL` empty for Gemini-only. `/api/intel` is experimental API-only. `/api/agent/*` is debug-only in staging/production.

---

## 👥 Core Developers

| Developer | Role |
| :--- | :--- |
| **Farhan Sayed** | Full-stack development, browser extension, frontend & backend |
| **Manas Sawant** | AI/ML engine lead |
| **Simran Singh** | ML, backend architecture, research & planning |
| **Viraj Dalvi** | Overall advancements, co-developer |

---

## 📜 License

This project is intended for **educational and research use** unless a separate license file is provided in the repository.

---

<div align="center">

<img src="frontend/public/logo.png" alt="CyberSentinel" width="64" />

**CyberSentinel** — Explainable protection for every page you open.

*Built by Farhan Sayed · Manas Sawant · Simran Singh · Viraj Dalvi*

</div>
