# Database

**Engine:** SQLite  
**Driver:** better-sqlite3  
**File path:** `server/db/feedback.db` (auto-created on first server start)  
**Initialisation script:** `server/db/initDb.js`

---

## Schema

### Table: `feedbacks`

```sql
CREATE TABLE IF NOT EXISTS feedbacks (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  name        TEXT    NOT NULL DEFAULT 'Anonymous',
  message     TEXT    NOT NULL,
  sentiment   TEXT,
  created_at  TEXT    NOT NULL DEFAULT (datetime('now'))
);
```

| Column      | Type    | Constraints                        | Notes                                                      |
|-------------|---------|------------------------------------|------------------------------------------------------------|
| `id`        | INTEGER | PRIMARY KEY, AUTOINCREMENT         | Auto-assigned                                              |
| `name`      | TEXT    | NOT NULL, DEFAULT 'Anonymous'      | Poster's display name                                      |
| `message`   | TEXT    | NOT NULL                           | The feedback content                                       |
| `sentiment` | TEXT    | nullable                           | `"positive"`, `"negative"`, or `"neutral"` — set by the moderation agent. `NULL` for rows inserted before the agent was introduced. |
| `created_at`| TEXT    | NOT NULL, DEFAULT datetime('now')  | ISO 8601 UTC, set by SQLite                                |

---

## Standard Queries

**Insert a new feedback (including agent-assigned sentiment):**
```sql
INSERT INTO feedbacks (name, message, sentiment)
VALUES (?, ?, ?);
```

**Fetch all feedbacks (newest first):**
```sql
SELECT * FROM feedbacks
ORDER BY created_at DESC;
```

---

## initDb.js Behaviour
- Runs automatically when the Express server starts
- Creates the `feedbacks` table only if it does not already exist (`CREATE TABLE IF NOT EXISTS`)
- Applies a **graceful migration**: checks `PRAGMA table_info(feedbacks)` and runs `ALTER TABLE feedbacks ADD COLUMN sentiment TEXT` if the column is absent — safe for databases created before the moderation agent was added
- Safe to run on every restart — will never drop or overwrite existing data

---

## Constraints & Limits
- `message` length is validated in the Express route (max 280 chars) before the INSERT — SQLite does not enforce this
- `name` length is validated in the Express route (max 50 chars)
- `sentiment` is nullable; rows from before the moderation agent have `NULL` and render without a badge in the UI
- `acknowledgement` (returned by the agent) is **not** persisted — it is a one-time response to the submitter, included in the `POST /feedbacks` 201 response body only
- No indexes added yet — not needed at this scale
