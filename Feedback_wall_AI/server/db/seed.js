require('dotenv').config({ path: require('path').join(__dirname, '../../.env') });
const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

const DB_PATH = process.env.DB_PATH
  ? path.resolve(__dirname, '../..', process.env.DB_PATH)
  : path.join(__dirname, 'feedback.db');

fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
const db = new Database(DB_PATH);

db.exec(`
  CREATE TABLE IF NOT EXISTS feedbacks (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    name        TEXT    NOT NULL DEFAULT 'Anonymous',
    message     TEXT    NOT NULL,
    created_at  TEXT    NOT NULL DEFAULT (datetime('now'))
  );
`);

const seedData = [
  // December 2025 — 8 feedbacks
  { name: 'Riya Sharma', message: 'The interface feels a bit cluttered. Would love a cleaner dashboard layout.', created_at: '2025-12-03 09:14:00' },
  { name: 'Anonymous', message: 'Response times are too slow when loading the feedback list. Please optimise!', created_at: '2025-12-07 11:30:00' },
  { name: 'Karan Mehta', message: 'Love the sticky-note style cards! Very creative design choice.', created_at: '2025-12-11 14:22:00' },
  { name: 'Priya Nair', message: 'Would really appreciate a dark mode option. Eyes get tired in bright mode at night.', created_at: '2025-12-15 20:05:00' },
  { name: 'Anonymous', message: 'The app sometimes freezes on mobile. Please fix the responsiveness issues.', created_at: '2025-12-18 08:47:00' },
  { name: 'Suresh Iyer', message: 'Great concept for collecting real-time feedback. We used it in our workshop and it worked brilliantly.', created_at: '2025-12-22 16:10:00' },
  { name: 'Meera Pillai', message: 'Would love the ability to upvote or like feedbacks that resonate.', created_at: '2025-12-26 13:00:00' },
  { name: 'Anonymous', message: 'The AI summary feature is impressive but it takes too long to load.', created_at: '2025-12-30 10:50:00' },

  // January 2026 — 8 feedbacks
  { name: 'Aarav Joshi', message: 'Excellent tool for classroom feedback. Students loved the anonymity feature.', created_at: '2026-01-04 09:00:00' },
  { name: 'Deepa Krishnan', message: 'Character counter on the message box would be very helpful. Hard to know when I am hitting the limit.', created_at: '2026-01-08 11:20:00' },
  { name: 'Anonymous', message: 'Backend crashes when too many people post at the same time. Not great for large events.', created_at: '2026-01-12 14:35:00' },
  { name: 'Vivek Rao', message: 'The colour-coded cards make it so easy to scan feedback at a glance. Love this feature.', created_at: '2026-01-16 10:15:00' },
  { name: 'Sunita Patel', message: 'Wish there was a way to filter feedbacks by category or keyword.', created_at: '2026-01-20 09:45:00' },
  { name: 'Anonymous', message: 'AI categorisation is spot on! It correctly identified all the themes from our session.', created_at: '2026-01-23 16:00:00' },
  { name: 'Rohit Desai', message: 'Please add pagination — loading hundreds of feedbacks at once makes the page very slow.', created_at: '2026-01-27 13:30:00' },
  { name: 'Ananya Gupta', message: 'Simple and effective. Perfect for quick pulse checks in team meetings.', created_at: '2026-01-31 17:00:00' },

  // February 2026 — 8 feedbacks
  { name: 'Tanvir Ahmed', message: 'The form validation is strict. Would appreciate a friendlier error message when the message is too long.', created_at: '2026-02-03 08:30:00' },
  { name: 'Anonymous', message: 'Fantastic app! Used it during an IIM workshop and got 40+ responses in 10 minutes.', created_at: '2026-02-07 12:00:00' },
  { name: 'Nisha Chandran', message: 'Search or filter by name would make it easier to track specific participant feedback.', created_at: '2026-02-11 15:20:00' },
  { name: 'Arjun Verma', message: 'The 5-second auto-refresh is perfect. I can see new feedbacks appear live without refreshing.', created_at: '2026-02-14 09:10:00' },
  { name: 'Anonymous', message: 'Please add an export to CSV feature so we can analyse feedbacks offline.', created_at: '2026-02-18 11:45:00' },
  { name: 'Kavita Singh', message: 'The anonymous posting option is key for honest feedback. Great decision to keep login out of scope.', created_at: '2026-02-21 14:00:00' },
  { name: 'Siddharth Bose', message: 'Would love a moderator view to delete spam or offensive posts.', created_at: '2026-02-25 16:30:00' },
  { name: 'Anonymous', message: 'App loads fine on desktop but feels cramped on a phone. Needs a better mobile layout.', created_at: '2026-02-28 10:00:00' },

  // March 2026 — 9 feedbacks
  { name: 'Pooja Reddy', message: 'The AI summary grouped our product feedback perfectly into relevant themes. Very useful!', created_at: '2026-03-03 09:30:00' },
  { name: 'Anonymous', message: 'Sometimes feedback cards overlap on smaller screens. Please test on different devices.', created_at: '2026-03-06 11:00:00' },
  { name: 'Manish Tiwari', message: 'Would appreciate timestamps that show the actual date and time, not just relative time.', created_at: '2026-03-10 13:15:00' },
  { name: 'Lalita Nambiar', message: 'Used this at a faculty development programme — extremely smooth experience from start to finish.', created_at: '2026-03-14 15:45:00' },
  { name: 'Anonymous', message: 'The wall takes too long to load when there are more than 100 feedbacks. Please add lazy loading.', created_at: '2026-03-17 08:20:00' },
  { name: 'Varun Khanna', message: 'Really clean and intuitive. No tutorial needed — I figured it out in under a minute.', created_at: '2026-03-21 10:00:00' },
  { name: 'Shweta Bansal', message: 'Feature request: allow images or emojis in feedbacks. Would make it more expressive.', created_at: '2026-03-24 14:10:00' },
  { name: 'Anonymous', message: 'The colours of the cards are lovely. Feels like actual sticky notes on a board!', created_at: '2026-03-27 16:55:00' },
  { name: 'Girish Kumar', message: 'AI summary should also show percentage breakdown per sentiment — would make reports more useful.', created_at: '2026-03-31 09:00:00' },

  // April 2026 — 9 feedbacks
  { name: 'Sneha Jain', message: 'Would love a QR code generator so participants can scan and post directly from their phones.', created_at: '2026-04-02 10:30:00' },
  { name: 'Anonymous', message: 'The app went down during our session due to a server timeout. Very inconvenient!', created_at: '2026-04-05 12:00:00' },
  { name: 'Aditya Mishra', message: 'Love how fast the form submits. No noticeable lag at all.', created_at: '2026-04-09 14:20:00' },
  { name: 'Rekha Nath', message: 'Wish feedbacks could be grouped by topic automatically — the AI feature partially does this but it is manual.', created_at: '2026-04-13 09:50:00' },
  { name: 'Anonymous', message: 'Best tool for collecting post-session reflections. Will definitely recommend to colleagues.', created_at: '2026-04-17 11:30:00' },
  { name: 'Farhan Qureshi', message: 'The API error messages are not very user-friendly. Could use better wording.', created_at: '2026-04-20 15:00:00' },
  { name: 'Usha Menon', message: 'Absolutely loved the live wall experience. It encourages real-time participation!', created_at: '2026-04-23 13:10:00' },
  { name: 'Anonymous', message: 'Would benefit from a word cloud visualisation of the most common words in feedback.', created_at: '2026-04-26 10:45:00' },
  { name: 'Chirag Shah', message: 'The summarize button is one of the best features. It saves so much analysis time after a session.', created_at: '2026-04-30 16:20:00' },

  // May 2026 — 8 feedbacks
  { name: 'Pallavi Tiwari', message: 'The AI categories are accurate and clearly labelled. Makes debriefing sessions much faster.', created_at: '2026-05-01 09:00:00' },
  { name: 'Anonymous', message: 'Feedback wall is great but I wish it had a countdown timer so participants know when to stop posting.', created_at: '2026-05-02 11:30:00' },
  { name: 'Naveen Bhat', message: 'Very impressed with the overall quality. Used it in back-to-back workshops with 0 issues.', created_at: '2026-05-03 14:00:00' },
  { name: 'Anonymous', message: 'Would be great to have a presenter mode — full screen wall with no form visible.', created_at: '2026-05-04 10:20:00' },
  { name: 'Isha Goswami', message: 'Clean, fast, and no-fuss. Exactly what we needed for quick team retrospectives.', created_at: '2026-05-05 13:45:00' },
  { name: 'Rajesh Nayak', message: 'The auto-refresh every 5 seconds is great but could be configurable — maybe 10s or 30s for large groups.', created_at: '2026-05-06 09:30:00' },
  { name: 'Anonymous', message: 'Outstanding tool! The AI summary nailed all the key themes from our 50-person session.', created_at: '2026-05-07 15:00:00' },
  { name: 'Divya Menon', message: 'Would like to see a history feature so past sessions can be revisited and compared.', created_at: '2026-05-08 11:00:00' },
];

const insert = db.prepare('INSERT INTO feedbacks (name, message, created_at) VALUES (?, ?, ?)');

const insertMany = db.transaction((rows) => {
  for (const row of rows) {
    insert.run(row.name, row.message, row.created_at);
  }
});

insertMany(seedData);
console.log(`Seeded ${seedData.length} feedbacks into ${DB_PATH}`);
db.close();
