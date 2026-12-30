# CyberSentinel presentation brief

## 2.1 Project snapshot

CyberSentinel is a B2B browser security product. One Chrome extension and one admin console help a company see what employees send to ChatGPT, Claude, Gemini, and Google Search, score the risk, and explain phishing, email, URL, prompt, and image checks.

Who it is for: engineering leads at 10-100 person startups, India first.

Job: AI workplace visibility plus explainable threat checks.

Status: live. Product URL `https://cybersentinel-d7z3.onrender.com`. Health on 30 Dec 2026 returned `db: connected` and `pipeline_mode: gemini_only`.

Audience for this deck: startup / client / investor style. Slot: 30 minutes, then a teammate video.

## 2.2 Evidence index

| Claim | Source file or screen | Confidence |
|---|---|---|
| Brand is CyberSentinel | `README.md`, `doc/Phase0_Kickoff_And_Decisions.md` | High |
| Two jobs: AI Workplace Guard and Threat Explainer | `backend/app/main.py`, `doc/sales/ONE_PAGER.md` | High |
| Extension monitors ChatGPT, Claude, Gemini, Google Search | `extension/manifest.json` | High |
| Observe / warn / block. New orgs observe | `doc/sales/ONE_PAGER.md`, `backend/app/api/v1/routes_org.py` | High |
| Explainability fields: risk score, threat level, indicators, explanation, recommended actions | `README.md` | High |
| Production pipeline is Gemini-only | `README.md`, `render.yaml`, live `/api/health` | High |
| Video analysis is not included | `README.md`, `doc/sales/ONE_PAGER.md` | High |
| Starter Rs 4,999 or $149 / month, up to 10 seats, 14-day trial | `backend/app/services/plans.py`, `doc/sales/ONE_PAGER.md` | High |
| Full prompt stored. Admins and managers can read it | `doc/sales/SECURITY_FAQ.md` | High |
| Default retention 90 days | `doc/sales/SECURITY_FAQ.md`, `backend/app/services/retention.py` | High |
| Not in this release: SSO, tokenization vault, on-device ML, shadow-AI unknown sites, intel marketplace, SIEM | `doc/sales/ONE_PAGER.md` | High |
| Chrome Web Store not published | `extension/CHROME_WEB_STORE_CHECKLIST.md` | High |
| Invites are manual, no email send in v1 | `backend/app/api/v1/routes_users.py` | High |
| Geo analytics are simulated | `README.md`, `backend/app/api/v1/routes_stats.py` | High |
| Team names and roles | `README.md` | High |
| Live product URL | Render deploy `https://cybersentinel-d7z3.onrender.com` | High |
| Deck live URL | `https://cybersentinel-presentation.vercel.app` | High |
| Friend demo video URL | Not provided yet | [VERIFY] |

## 2.3 User journey

1. Admin signs up and gets a trial organization.
2. Admin invites employees and copies the accept link.
3. Employee installs the Chrome extension and pastes org and user tokens.
4. Employee uses ChatGPT, Claude, Gemini, or Google Search as usual.
5. Admin opens the console, reviews activity and alerts, and can warn, block, or take a soft action.

## 2.4 Architecture in one picture

Employee browser runs the Chrome MV3 extension. Admin uses the React console. Both talk to one FastAPI service on Render. The API stores org data in MongoDB Atlas and asks Gemini for explanations. Production leaves `HF_API_URL` empty, so local Torch models are not loaded.

## 2.5 Demo moments

Live: open the Render console, show `/ai`, `/ai/events`, and `/dashboard`.
Fallback: illustrated boards on the proof slides. Do not put product screenshots on the public deck unless they are shared for that purpose.
Close: friend's full-system video, URL filled later in `content/workshop.meta.json`.
If Render is asleep, wait for the first request or use screenshots.

## 2.6 Risks and honest limits

- No video deepfake analysis.
- Geo and some domain reputation signals are simulated.
- Chrome Web Store listing is not published. Install is unpacked.
- Invites are not emailed.
- Default observe does not stop the AI site.
- Alert email uses console logging unless SMTP is configured.
- Free Render can sleep.
- No SSO, SIEM, or on-device ML in this release.
- Do not claim customer counts or detection accuracy percentages. None are measured for this deck.

## 2.7 Story options

Arc A: Problem, product, how it works, proof, limits, video, close.
Arc B: Live demo first, then why it matters, then build, then risks.

Chosen: Arc A. A 30-minute business room needs the problem before the UI. A live-first open fails if Render is cold or Wi-Fi drops. Screenshots and the friend's video still prove the product.

## 2.8 Slide count target

30 minutes maps to about 16-22 core slides. This deck uses 23 core slides, including the video and close, plus 4 optional slides for a longer Q&A.

## Visual system

Wide black-and-white slides with a few major points per page. Diagrams and charts use real product facts only, such as trial seats, Starter seats, observe/warn/block, and 90-day retention. No dummy charts, no invented scores, and no product screenshots unless they are shared for the deck.
