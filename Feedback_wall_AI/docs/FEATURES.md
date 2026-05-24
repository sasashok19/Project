# Features

This document describes the **current, implemented features** of the Feedback Wall app. Update this file only when a feature is added, removed, or materially changes behaviour.

---

## Current Features

### 1. Post a Feedback
- User fills in an optional **Name** field (max 50 characters)
- User fills in a required **Message** field (max 280 characters)
- On submit, the feedback is sent to `POST /api/feedbacks`
- If name is blank, it is stored and displayed as **"Anonymous"**
- Before the feedback is saved, a **two-step AI moderation agent** runs:
  - **Step 1 — Validation:** checks for jailbreaks, PII, gibberish, abusive language, and other policy violations
  - **Step 2 — Categorisation:** (runs only if validation passes) assigns sentiment, category, key theme, and generates a personalised acknowledgement
- If the agent **rejects** the submission, the feedback is never saved and the form shows:
  - A top-level error: _"Your feedback could not be posted."_
  - A bulleted list of plain-language reasons explaining why (e.g. "The feedback contains a personal phone number.")
- If the agent **accepts** the submission:
  - The feedback is saved to the database with its `sentiment` value
  - A green **acknowledgement banner** appears below the form header with a personalised reply addressed to the submitter by name; the user can dismiss it manually
  - The form fields clear automatically
- A simple inline error message is shown if the message field is empty (checked client-side before the API call)

### 2. View the Feedback Wall
- All feedbacks are displayed as **cards** in a responsive grid/column layout
- Each card shows: **Name**, **Message**, **Sentiment badge**, and **Time posted** (human-readable, e.g. "2 minutes ago")
- The **sentiment badge** appears in the top-right corner of the card:
  - 😊 `positive` — green pill
  - 😞 `negative` — red pill
  - 😐 `neutral` — grey pill
  - No badge is shown for feedbacks posted before the moderation agent was introduced (those rows have `NULL` sentiment)
- Cards are ordered **newest first**
- The wall **auto-refreshes every 5 seconds** (polling) — no manual reload needed

### 3. Live Sentiment Indicator
- Displayed at the top of the feedback wall section, above the AI Summary controls
- Shows a real-time breakdown of feedback sentiment for a user-selected time period
- Contains a **period dropdown** (Last 7 Days / Last 1 Month / Last 3 Months (default) / Last 6 Months / Year to Date) — independent of the AI Summary dropdown
- Displays three **progress bars** for positive (green), negative (red), and neutral (grey) sentiment, each showing count and percentage
- Percentages are calculated against classified feedbacks only (NULLs excluded from the denominator)
- A **total count label** shows "X feedbacks in \<period\>"
- When any feedbacks are unclassified (sentiment is NULL), a muted note shows "(+ X not yet classified)"
- **Auto-refreshes every 5 seconds** alongside the feedback wall polling — no manual action needed
- Shows a subtle loading state on first load and on period change; background refreshes are silent
- If 3 or more consecutive poll requests fail, shows "Sentiment data unavailable." — does not error on every failure
- Uses `GET /api/feedbacks/sentiment?period=<value>`; no AI calls — purely a DB aggregation

### 4. AI Summary of Recent Feedbacks
- A **time-period dropdown** and **"Summarize" button** appear at the top of the feedback wall section
- Dropdown options: **Last 7 Days**, **Last 1 Month**, **Last 3 Months** (default), **Last 6 Months**, **Year to Date**
- On click, the server fetches all feedbacks in the selected window and sends them to **OpenAI GPT-4.1 nano** for analysis
- The AI-generated summary appears in a styled card above the feedback grid, showing the selected period in the header
- Response is structured JSON with: **categories** (name, sentiment, count, verbatim examples, summary), **overall_sentiment**, **key_themes**, **period**, and **periodLabel**
- Requires `OPENAI_API_KEY` to be set in `.env`

### 4. Health Check
- `GET /api/health` returns server status
- Used to verify the backend is up during development

---

## Out of Scope (Intentionally Not Built)
- User login or accounts
- Editing a posted feedback
- Reactions or upvotes on feedbacks
- Admin moderation panel
- Pagination (all feedbacks load at once)
- Push notifications

---

## Planned / Possible Future Features
> Add items here when agreed upon, before building — not after.

- [ ] Delete a feedback (moderator action via `DELETE /api/feedbacks/:id`)
- [ ] Real-time updates via WebSockets (replace polling with socket.io)
- [ ] Colour-coded cards (random pastel, like real sticky notes)
- [ ] Persist `acknowledgement` per feedback so submitters can retrieve it later
- [ ] Expose `category` and `key_theme` on the feedback card (currently stored only in agent output, not in DB)
