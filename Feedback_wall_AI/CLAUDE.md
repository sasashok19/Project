# Feedback Wall — Project Intelligence

## What This App Does
A digital sticky-note board where anyone can post a short feedback/comment and see all feedbacks on a live wall. No login required.

## Project Structure
```
feedback-wall/
├── CLAUDE.md                  ← You are here (read first, always)
├── docs/
│   ├── TECH_STACK.md          ← Stack choices and why
│   ├── API.md                 ← All API endpoints and contracts
│   ├── DATABASE.md            ← Schema and query patterns
│   └── FEATURES.md            ← Current features and scope
├── client/                    ← React + Vite frontend
│   └── src/
│       ├── App.jsx
│       └── components/
│           ├── FeedbackForm.jsx
│           ├── FeedbackWall.jsx
│           └── SummaryPanel.jsx
├── server/                    ← Node + Express backend
│   ├── index.js
│   ├── routes/
│   │   └── feedbacks.js
│   └── db/
│       ├── initDb.js
│       └── feedback.db        ← SQLite file (do not commit)
└── .env
```

## Key Conventions
- All business logic lives in the **server**, never in the client
- The client talks to the backend **only through the REST API**
- Database access happens **only in server/db/** and **server/routes/**
- Keep components small — `FeedbackForm` handles input, `FeedbackWall` handles display
- Use `ORDER BY created_at DESC` on all feedback queries (newest first)
- Validate on the server — never trust client input

## Environment Variables
```
PORT=3001
DB_PATH=./server/db/feedback.db
OPENAI_API_KEY=sk-...your-openai-api-key...
```

## Running the App
```bash
# Install dependencies
cd server && npm install
cd ../client && npm install

# Start backend (from /server)
node index.js

# Start frontend (from /client)
npm run dev
```

---

## Doc Maintenance Rules for Claude Code

> These docs describe the **current state** of the app. Keep them accurate but do not update them constantly.

### UPDATE the relevant doc file when:
- A **new API endpoint** is added or an existing one changes signature → update `docs/API.md`
- The **database schema changes** (new table, new column, index added) → update `docs/DATABASE.md`
- A **new feature or user-facing behaviour** is added or removed → update `docs/FEATURES.md`
- A **dependency is added or swapped** (e.g. polling replaced with WebSockets) → update `docs/TECH_STACK.md`
- The **folder structure changes materially** → update the tree in this file (`CLAUDE.md`)

### DO NOT update docs for:
- Bug fixes that don't change behaviour or contracts
- CSS / styling changes
- Refactors that keep the same interface
- Minor copy or label changes in the UI

### How to update:
When a qualifying change happens, at the end of that task append a comment like:
```
// [DOC UPDATE] Updated docs/API.md — added DELETE /api/feedbacks/:id endpoint
```
Then make the edit to the relevant `.md` file in the same response.
