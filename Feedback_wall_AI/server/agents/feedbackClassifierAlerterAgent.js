// server/agents/feedbackClassifierAlerterAgent.js

const OpenAI = require("openai");

const client = new OpenAI();

const CLASSIFICATION_SYSTEM_PROMPT = `You are a feedback classification agent for a professional feedback wall.

You will receive a submitted name and feedback message. Your job is to read the feedback carefully and classify it into exactly one of the following four types:

- question: the feedback asks something — directly or implicitly — that requires a human reply. This includes complaints phrased as questions, requests for follow-up, or anything that implies the person is waiting for a response.
- opinion: the feedback expresses a personal view, preference, or general sentiment about a product, service, or experience. The person is sharing how they feel but does not expect a direct reply.
- observation: the feedback describes something factual the user noticed — a bug, an error, unexpected behaviour, or a process issue. The person is reporting something, not asking for a response.
- very_negative: the feedback expresses strong dissatisfaction, frustration, distress, or urgency. The tone is severe, the person feels strongly let down, and the feedback demands attention regardless of its type.

Rules:
- If the feedback fits more than one type, pick the one that best describes the primary intent.
- "very_negative" takes priority — if the tone is severe or urgent, classify as very_negative even if it is also a question or observation.
- Do not consider whether the feedback is positive or negative in general — focus on the type and intent.
- Set needs_alert to true if the classification is "question" or "very_negative".
- Set needs_alert to false if the classification is "opinion" or "observation".

Respond ONLY with a JSON object using these exact keys:

{
  "needs_alert": true or false,
  "classification": "question" or "opinion" or "observation" or "very_negative",
  "reason": "one sentence explaining why you chose this classification"
}

Do not add any text, explanation, or markdown outside the JSON object.`;

const ALERT_DECISION_SYSTEM_PROMPT = `You are an alert routing agent for a feedback wall system.

You will receive the original feedback (name and message) along with the classification assigned in the previous step.

Your job is to prepare the alert payload.

Rules:
- The subject line must always start with the word "Alert:" followed by the classification in title case.
- The category must be inferred from the feedback content — choose the single most relevant label from: product quality, customer service, pricing, usability, feature request, performance, delivery, support, general complaint, general question.
- The body must be the original feedback message exactly as submitted — do not paraphrase or edit it.

Respond ONLY with a JSON object using these exact keys:

{
  "subject": "Alert: <Classification> Feedback Received",
  "category": "one label from the list above",
  "name": "the submitter name as provided",
  "body": "the original feedback message verbatim",
  "classification": "the classification from the previous step"
}

Do not add any text, explanation, or markdown outside the JSON object.`;

/**
 * @param {{ name: string, feedback: string }} input
 * @returns {Promise<
 *   { passed: false, reasons: string[] } |
 *   { passed: true, classification: string, needs_alert: false, reason: string } |
 *   { passed: true, classification: string, needs_alert: true, reason: string, subject: string, category: string, name: string, body: string }
 * >}
 */
async function feedbackClassifierAlerterAgent(input) {
  if (!input.feedback || !input.feedback.trim()) {
    return { passed: false, reasons: ["Feedback text is empty."] };
  }

  try {
    const userText = `Name: ${input.name || "Anonymous"}\nFeedback: ${input.feedback}`;

    // Step 1: Classification
    const classificationCompletion = await client.chat.completions.create({
      model: "gpt-4.1-nano",
      messages: [
        { role: "system", content: CLASSIFICATION_SYSTEM_PROMPT },
        { role: "user", content: userText }
      ],
      response_format: { type: "json_object" },
      temperature: 1,
      max_tokens: 2048
    });

    const classificationOutput = JSON.parse(classificationCompletion.choices[0].message.content);

    if (!classificationOutput.needs_alert) {
      return {
        passed: true,
        classification: classificationOutput.classification,
        needs_alert: false,
        reason: classificationOutput.reason
      };
    }

    // Step 2: Alert Decision (only when needs_alert is true)
    const alertCompletion = await client.chat.completions.create({
      model: "gpt-4.1-nano",
      messages: [
        { role: "system", content: ALERT_DECISION_SYSTEM_PROMPT },
        { role: "user", content: userText },
        { role: "assistant", content: JSON.stringify(classificationOutput) }
      ],
      response_format: { type: "json_object" },
      temperature: 1,
      max_tokens: 2048
    });

    const alertOutput = JSON.parse(alertCompletion.choices[0].message.content);

    return {
      passed: true,
      classification: classificationOutput.classification,
      needs_alert: true,
      reason: classificationOutput.reason,
      subject: alertOutput.subject,
      category: alertOutput.category,
      name: alertOutput.name,
      body: alertOutput.body
    };
  } catch (err) {
    const error = new Error("Classifier agent failed: " + err.message);
    error.status = 503;
    throw error;
  }
}

module.exports = { feedbackClassifierAlerterAgent };
