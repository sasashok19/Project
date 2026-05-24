# Tech Stack

## Overview

| Layer          | Choice                    | Version   |
|----------------|---------------------------|-----------|
| Frontend       | React + Vite              | React 18  |
| Styling        | TailwindCSS               | v3        |
| Backend        | Node.js + Express         | Express 4 |
| Database       | SQLite (better-sqlite3)   | latest    |
| API Style      | REST / JSON over HTTP     | —         |
| AI             | OpenAI (gpt-4.1-nano)     | SDK v4    |
| Agent Layer    | `server/agents/` (CommonJS) | —       |
| Live Updates   | Polling (5s interval)     | —         |
| Testing        | Jest                      | v29       |

---

## Frontend — React + Vite

**Why React:** Component model maps cleanly to the two UI pieces (form + wall). State management with `useState` and `useEffect` is sufficient — no Redux needed.

**Why Vite:** Instant dev server startup, fast HMR. No CRA overhead.

**Key dependencies:**
```json
"react": "^18",
"react-dom": "^18",
"tailwindcss": "^3",
"axios": "^1"
```

---

## Backend — Node.js + Express

**Why Express:** Minimal, no magic. Claude Code scaffolds Express routes reliably. Easy to extend.

**Key dependencies:**
```json
"express": "^4",
"better-sqlite3": "^9",
"cors": "^2",
"dotenv": "^16"
```

**Dev dependencies:**
```json
"jest": "^29"
```

**CORS:** Enabled for `http://localhost:5173` (Vite default) during development.

---

## Database — SQLite via better-sqlite3

**Why SQLite:** File-based, zero configuration, lives inside the project. No separate DB server to run.

**Why better-sqlite3 (not node-sqlite3):** Synchronous API — no callback hell, no async/await friction for simple CRUD.

**File location:** `server/db/feedback.db` — gitignored, created automatically on first server start via `initDb.js`.

---

## Live Updates — Polling

**Current approach:** Frontend calls `GET /api/feedbacks` every **5 seconds** using `setInterval` inside a `useEffect`.

**Upgrade path:** If real-time feel is needed, replace polling with `socket.io`. The server emits a `new_feedback` event on every successful POST. This change would require updates to `TECH_STACK.md`, `API.md`, and `FEATURES.md`.

---

## AI — OpenAI GPT-4.1 nano

**Why GPT-4.1 nano:** Smallest and cheapest model in the GPT-4.1 family. Sufficient for both feedback moderation and bulk summarisation. Keeps API costs minimal.

**Key dependency:**
```json
"openai": "^4"
```

**Configuration:** Requires `OPENAI_API_KEY` environment variable in `.env`.

The OpenAI SDK is used for two distinct purposes:

| Use case | Where | How |
|---|---|---|
| **Feedback moderation** | `server/agents/feedbackModerationAgent.js` | Two sequential `chat.completions.create` calls (validation → categorisation) |
| **Feedback summarisation** | `server/routes/feedbacks.js` (`GET /summarize`) | Single `chat.completions.create` call over a batch of feedbacks |

---

## Agent Layer — `server/agents/`

All AI agent logic is isolated in `server/agents/`. Routes import from the barrel file (`server/agents/index.js`) and never call the OpenAI SDK directly.

```
server/agents/
  index.js                         ← barrel export
  feedbackModerationAgent.js       ← Feedback Wall Moderation Agent
  feedbackModerationAgent.test.js  ← Jest tests (mocks OpenAI client)
```

**Conventions:**
- One file per agent, named in camelCase
- Each agent file exports a single async function matching the agent name
- The function accepts a plain input object and returns a plain output object
- Workflow IDs and API keys are read from `process.env` — never hardcoded
- All errors are caught and re-thrown with `error.status = 503` so routes can return a clean HTTP response
- CommonJS (`require` / `module.exports`) throughout — no ESM, no TypeScript

**Running tests:**
```bash
cd server && npx jest
```

---

## What Was Deliberately Left Out
- Authentication / user accounts — not needed for an open feedback wall
- ORM (Sequelize, Prisma) — overkill for one table
- State management library — React local state is sufficient
- Docker / deployment config — local dev only at this stage
- `@openai/agents` SDK — ESM-only, incompatible with the project's CommonJS convention; equivalent behaviour implemented directly with `openai.chat.completions.create`
