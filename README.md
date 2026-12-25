# Prana (प्राण) — Indian-Language AI Gym, Diet & Lab Coach

**Live PWA:** https://prana.ranjeetrdhumal.workers.dev  
**Track:** Sarvam Year-End Hackathon 2026 — **Hit the Gym (Resolution 02)**

Prana is a mobile-first, installable Progressive Web App (PWA) backed by **Cloudflare Workers + Cloudflare D1** that brings the world's most effective fitness UX mechanics (Cal AI photo macro scanning, Hevy hands-free voice set & PR logging, Whoop readiness scoring, and Strava/Duolingo shareable streak flex cards) to Indian gyms, Indian home kitchens, and 22 Indian languages.

## 10 Sarvam AI Services Chained End-to-End

| # | Sarvam Product | Model / Endpoint | Role in Prana |
|---|---|---|---|
| 1 | **Sarvam 105B** | `sarvam-105b` (`/v2/chat/completions`) | Structures voice workouts into sets/reps/PRs and Indian meals/labs into macros + realistic Desi Protein Swaps |
| 2 | **Voice Agents** | `sarvam-105b-conversations` | Real-time low-latency headphone gym coach dialogue grounded in D1 workouts, meals, and macro targets |
| 3 | **Token Factory Vision** | `gemma4` (`/v2/chat/completions`) | **Cal AI–style Desi Thali Scanner** — snaps photos of Indian plates (poha, dal-roti, paneer, biryani, dosa) for macro estimation |
| 4 | **Token Factory Embeddings** | `embeddinggemma-2` (`/v2/embeddings`) | Semantic search across past workouts, meals, and lab reports |
| 5 | **Sarvam Prism** | `sarvam-prism` (`/v2/systemone`) | 4 calibrated probabilities per log powering the **Prana Readiness Score (0–100)** (injury risk, protein deficit, medical red flags, progressive overload) |
| 6 | **Document AI** | `sarvam-vision-v1` (`/doc-ai/v1/job/parse`) | Parses Indian blood-test lab PDFs (Vitamin D, B12, HbA1c, Thyroid), nutrition labels, and trainer workout PDFs |
| 7 | **Saaras v4** | `saaras:v4` (`codemix`, `/speech-to-text`) | Hands-free voice logging between gym sets in Hindi, Marathi, Tamil, Telugu, and Hinglish |
| 8 | **Dictate** | `saaras:v4` (`transcribe` / dictation mode) | Clean meal & symptom voice dictation |
| 9 | **Mayura + Sarvam-Translate** | `mayura:v1` & `sarvam-translate:v1` | Colloquial & formal translation across Indian languages (Hindi, Marathi, Tamil, Telugu, Bengali, Gujarati, Kannada, Malayalam, Punjabi, Odia, Assamese, Urdu + English) |
| 10 | **Bulbul v3 + Text LID** | `bulbul:v3` (`/text-to-speech`) & `/text-lid` | Auto-detects language and speaks rest-period coaching & macro briefs aloud over headphones |

## Architecture
- **Frontend:** Mobile-first installable PWA (`manifest.json`, 5-tab mobile bottom bar + desktop sidebar, Chart.js macro rings, HTML5 1080×1350 Flex Card generator).
- **Backend & DB:** Cloudflare Worker (`worker/src/index.js`) + Cloudflare D1 (`prana-db`) with PBKDF2-SHA256 salted password auth and HTTP-only sessions (`users`, `sessions`, `workouts`, `meals`, `coach_messages`).
