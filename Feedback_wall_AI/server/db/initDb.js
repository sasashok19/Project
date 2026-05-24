const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

// __dirname is server/db/ — resolve DB_PATH relative to the project root (two levels up)
const DB_PATH = process.env.DB_PATH
  ? path.resolve(__dirname, '../..', process.env.DB_PATH)
  : path.join(__dirname, 'feedback.db');

let db;

function initDb() {
  fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
  db = new Database(DB_PATH);
  db.exec(`
    CREATE TABLE IF NOT EXISTS feedbacks (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      name        TEXT    NOT NULL DEFAULT 'Anonymous',
      message     TEXT    NOT NULL,
      sentiment   TEXT,
      created_at  TEXT    NOT NULL DEFAULT (datetime('now'))
    );
  `);
  // Graceful migrations: add columns introduced after the initial schema
  const cols = db.prepare('PRAGMA table_info(feedbacks)').all();
  if (!cols.some(c => c.name === 'sentiment')) {
    db.exec('ALTER TABLE feedbacks ADD COLUMN sentiment TEXT');
  }
  if (!cols.some(c => c.name === 'classification')) {
    db.exec('ALTER TABLE feedbacks ADD COLUMN classification TEXT');
  }
  if (!cols.some(c => c.name === 'needs_alert')) {
    db.exec('ALTER TABLE feedbacks ADD COLUMN needs_alert INTEGER');
  }
  console.log(`Database ready at ${DB_PATH}`);
  return db;
}

function getDb() {
  if (!db) initDb();
  return db;
}

module.exports = initDb;
module.exports.getDb = getDb;
