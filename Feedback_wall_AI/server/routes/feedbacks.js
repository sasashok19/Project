const express = require('express');
const router = express.Router();
const { getDb } = require('../db/initDb');
const OpenAI = require('openai');
const axios = require('axios');
const { feedbackModerationAgent, feedbackClassifierAlerterAgent } = require('../agents');

router.get('/', (req, res) => {
  const db = getDb();
  const feedbacks = db.prepare('SELECT * FROM feedbacks ORDER BY created_at DESC').all();
  res.json(feedbacks);
});

// TODO: Update FEATURES.md Feature 1 (Post a Feedback) before next release:
// - POST /api/feedbacks now runs AI moderation before saving. New rejection case: HTTP 400
//   with a `reasons` array (beyond the existing empty-message check).
// - Successful 201 response now includes `sentiment` and `acknowledgement` from the agent.
// TODO: Update FEATURES.md Feature 1 — after the 201 response is sent, a background
// classification agent runs (non-blocking). It persists `classification` and `needs_alert`
// to the feedbacks row and, when needs_alert is true, POSTs an alert payload to Make.com.
router.post('/', async (req, res) => {
  const db = getDb();
  let { name, message } = req.body;

  if (!message || message.trim().length === 0) {
    return res.status(400).json({ error: 'Message is required and cannot be empty.' });
  }
  if (message.trim().length > 280) {
    return res.status(400).json({ error: 'Message cannot exceed 280 characters.' });
  }

  name = name && name.trim().length > 0 ? name.trim().slice(0, 50) : 'Anonymous';
  message = message.trim();

  // DB schema check: agent output fields (sentiment, category, key_theme, acknowledgement)
  // are NOT persisted — confirmed per DATABASE.md ("agent output does not add new columns").
  let agentResult;
  try {
    agentResult = await feedbackModerationAgent({ name, feedback: message });
  } catch (err) {
    return res.status(503).json({ error: 'Moderation service unavailable. Please try again later.' });
  }

  if (!agentResult.passed) {
    return res.status(400).json({
      error: 'Your feedback could not be posted.',
      reasons: agentResult.reasons
    });
  }

  const result = db.prepare('INSERT INTO feedbacks (name, message, sentiment) VALUES (?, ?, ?)').run(name, message, agentResult.sentiment);
  const feedback = db.prepare('SELECT * FROM feedbacks WHERE id = ?').get(result.lastInsertRowid);
  res.status(201).json({
    ...feedback,
    acknowledgement: agentResult.acknowledgement
  });

  // Background classification — runs after the 201 is sent, never blocks the user
  setImmediate(async () => {
    try {
      const classifierResult = await feedbackClassifierAlerterAgent({ name, feedback: message });

      if (!classifierResult.passed) return;

      db.prepare('UPDATE feedbacks SET classification = ?, needs_alert = ? WHERE id = ?').run(
        classifierResult.classification,
        classifierResult.needs_alert ? 1 : 0,
        feedback.id
      );

      if (classifierResult.needs_alert && process.env.MAKE_ALERT_WEBHOOK_URL) {
        const submittedAt = new Date(feedback.created_at + 'Z').toISOString();
        const formattedBody = [
          `FEEDBACK ALERT`,
          `==============`,
          ``,
          `Feedback ID:    ${feedback.id}`,
          `Name:           ${classifierResult.name}`,
          `Category:       ${classifierResult.category}`,
          `Classification: ${classifierResult.classification}`,
          `Submitted:      ${submittedAt}`,
          ``,
          `Message:`,
          `--------`,
          classifierResult.body,
        ].join('\n');

        await axios.post(process.env.MAKE_ALERT_WEBHOOK_URL, {
          feedback_id:    feedback.id,
          subject:        classifierResult.subject,
          name:           classifierResult.name,
          category:       classifierResult.category,
          body:           formattedBody,
          classification: classifierResult.classification,
          needs_alert:    true,
          submitted_at:   submittedAt
        });
      }
    } catch (err) {
      console.error('Classifier/alert background task failed:', err.message);
    }
  });
});

const PERIODS = {
  '7d':  { label: 'Last 7 Days',    sql: "datetime('now', '-7 days')" },
  '1m':  { label: 'Last 1 Month',   sql: "datetime('now', '-1 month')" },
  '3m':  { label: 'Last 3 Months',  sql: "datetime('now', '-3 months')" },
  '6m':  { label: 'Last 6 Months',  sql: "datetime('now', '-6 months')" },
  'ytd': { label: 'Year to Date',   sql: "datetime(strftime('%Y','now') || '-01-01')" },
};

router.get('/sentiment', (req, res) => {
  const periodKey = req.query.period || '3m';
  if (!PERIODS[periodKey]) {
    return res.status(400).json({ error: `Invalid period. Valid values: ${Object.keys(PERIODS).join(', ')}.` });
  }
  const { label: periodLabel, sql: cutoffSql } = PERIODS[periodKey];

  const db = getDb();
  const row = db.prepare(`
    SELECT
      COUNT(*)                                              AS total,
      SUM(CASE WHEN sentiment = 'positive' THEN 1 ELSE 0 END) AS positive,
      SUM(CASE WHEN sentiment = 'negative' THEN 1 ELSE 0 END) AS negative,
      SUM(CASE WHEN sentiment = 'neutral'  THEN 1 ELSE 0 END) AS neutral,
      SUM(CASE WHEN sentiment IS NULL      THEN 1 ELSE 0 END) AS unclassified
    FROM feedbacks
    WHERE created_at >= ${cutoffSql}
  `).get();

  const total        = row.total        || 0;
  const positive     = row.positive     || 0;
  const negative     = row.negative     || 0;
  const neutral      = row.neutral      || 0;
  const unclassified = row.unclassified || 0;
  const classified   = total - unclassified;

  res.json({
    period: periodKey,
    periodLabel,
    total,
    positive,
    negative,
    neutral,
    unclassified,
    positivePercent: classified ? Math.round((positive / classified) * 100) : 0,
    negativePercent: classified ? Math.round((negative / classified) * 100) : 0,
    neutralPercent:  classified ? Math.round((neutral  / classified) * 100) : 0,
  });
});

router.get('/summarize', async (req, res) => {
  if (!process.env.OPENAI_API_KEY) {
    return res.status(503).json({ error: 'AI summarization is not configured.' });
  }

  const periodKey = req.query.period || '3m';
  if (!PERIODS[periodKey]) {
    return res.status(400).json({ error: `Invalid period. Valid values: ${Object.keys(PERIODS).join(', ')}.` });
  }
  const { label: periodLabel, sql: cutoffSql } = PERIODS[periodKey];

  const db = getDb();
  const feedbacks = db.prepare(
    `SELECT * FROM feedbacks WHERE created_at >= ${cutoffSql} ORDER BY created_at DESC`
  ).all();

  if (feedbacks.length === 0) {
    return res.status(404).json({ error: `No feedbacks found for the selected period (${periodLabel}).` });
  }

  try {
    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

    const feedbackText = feedbacks
      .map((f, i) => `${i + 1}. [${f.name}]: "${f.message}"`)
      .join('\n');

    const completion = await openai.chat.completions.create({
      model: 'gpt-4.1-nano',
      messages: [
        {
          role: 'system',
          content: `You are a feedback analyst. Analyze the provided feedbacks and return a structured JSON response that categorizes them.
Return ONLY valid JSON in this exact format — no markdown, no extra text:
{
  "categories": [
    {
      "name": "category name",
      "sentiment": "positive | negative | neutral",
      "count": <number of feedbacks in this category>,
      "feedbacks": ["verbatim feedback 1", "verbatim feedback 2"],
      "summary": "one-line summary of what this category represents"
    }
  ],
  "overall_sentiment": "positive | negative | neutral | mixed",
  "key_themes": ["theme1", "theme2", "theme3"],
  "total_analyzed": <number>
}`
        },
        {
          role: 'user',
          content: `Analyze and categorize the following ${feedbacks.length} feedback(s) from the ${periodLabel}:\n\n${feedbackText}`
        }
      ],
      response_format: { type: 'json_object' }
    });

    const result = JSON.parse(completion.choices[0].message.content);
    result.feedbackCount = feedbacks.length;
    result.period = periodKey;
    result.periodLabel = periodLabel;

    res.json(result);
  } catch (err) {
    if (err.status === 429) {
      return res.status(429).json({ error: 'AI rate limit reached. Please try again later.' });
    }
    if (err.status === 401) {
      return res.status(503).json({ error: 'AI summarization is not configured.' });
    }
    console.error('OpenAI error:', err.message);
    res.status(500).json({ error: 'AI summarization failed.' });
  }
});

module.exports = router;
