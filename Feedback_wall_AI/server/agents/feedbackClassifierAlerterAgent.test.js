// server/agents/feedbackClassifierAlerterAgent.test.js
// Run with: npx jest feedbackClassifierAlerterAgent.test.js

jest.mock("openai");
jest.mock("axios");

const OpenAI = require("openai");
const axios = require("axios");
const { feedbackClassifierAlerterAgent } = require("./feedbackClassifierAlerterAgent");

const VALID_INPUT = { name: "Ashok", feedback: "Why has no one responded to my previous message?" };

describe("feedbackClassifierAlerterAgent", () => {
  let mockCreate;

  beforeEach(() => {
    jest.clearAllMocks();
    mockCreate = jest.fn();
    OpenAI.mockImplementation(() => ({
      chat: { completions: { create: mockCreate } }
    }));
  });

  test("returns passed:true, needs_alert:true for classification 'question'", async () => {
    mockCreate
      .mockResolvedValueOnce({
        choices: [{ message: { content: JSON.stringify({
          needs_alert: true,
          classification: "question",
          reason: "The user is asking about a lack of response and expects a reply."
        }) } }]
      })
      .mockResolvedValueOnce({
        choices: [{ message: { content: JSON.stringify({
          subject: "Alert: Question Feedback Received",
          category: "customer service",
          name: "Ashok",
          body: "Why has no one responded to my previous message?",
          classification: "question"
        }) } }]
      });

    const result = await feedbackClassifierAlerterAgent(VALID_INPUT);

    expect(result).toEqual({
      passed: true,
      classification: "question",
      needs_alert: true,
      reason: "The user is asking about a lack of response and expects a reply.",
      subject: "Alert: Question Feedback Received",
      category: "customer service",
      name: "Ashok",
      body: "Why has no one responded to my previous message?"
    });
    expect(mockCreate).toHaveBeenCalledTimes(2);
    expect(axios.post).not.toHaveBeenCalled();
  });

  test("returns passed:true, needs_alert:false for classification 'opinion'", async () => {
    mockCreate.mockResolvedValueOnce({
      choices: [{ message: { content: JSON.stringify({
        needs_alert: false,
        classification: "opinion",
        reason: "The user is sharing a personal view without expecting a direct reply."
      }) } }]
    });

    const result = await feedbackClassifierAlerterAgent({ name: "Priya", feedback: "I think the new UI is cleaner." });

    expect(result).toEqual({
      passed: true,
      classification: "opinion",
      needs_alert: false,
      reason: "The user is sharing a personal view without expecting a direct reply."
    });
    expect(mockCreate).toHaveBeenCalledTimes(1);
    expect(axios.post).not.toHaveBeenCalled();
  });

  test("returns passed:true, needs_alert:true for classification 'very_negative'", async () => {
    mockCreate
      .mockResolvedValueOnce({
        choices: [{ message: { content: JSON.stringify({
          needs_alert: true,
          classification: "very_negative",
          reason: "The user expresses strong frustration and dissatisfaction."
        }) } }]
      })
      .mockResolvedValueOnce({
        choices: [{ message: { content: JSON.stringify({
          subject: "Alert: Very Negative Feedback Received",
          category: "customer service",
          name: "Ravi",
          body: "This is absolutely unacceptable. I have been ignored for weeks.",
          classification: "very_negative"
        }) } }]
      });

    const result = await feedbackClassifierAlerterAgent({
      name: "Ravi",
      feedback: "This is absolutely unacceptable. I have been ignored for weeks."
    });

    expect(result.passed).toBe(true);
    expect(result.classification).toBe("very_negative");
    expect(result.needs_alert).toBe(true);
    expect(result.subject).toBe("Alert: Very Negative Feedback Received");
    expect(mockCreate).toHaveBeenCalledTimes(2);
    expect(axios.post).not.toHaveBeenCalled();
  });

  test("returns passed:true, needs_alert:false for classification 'observation'", async () => {
    mockCreate.mockResolvedValueOnce({
      choices: [{ message: { content: JSON.stringify({
        needs_alert: false,
        classification: "observation",
        reason: "The user is reporting a factual issue they noticed."
      }) } }]
    });

    const result = await feedbackClassifierAlerterAgent({
      name: "Lin",
      feedback: "The submit button does not work on mobile Safari."
    });

    expect(result).toEqual({
      passed: true,
      classification: "observation",
      needs_alert: false,
      reason: "The user is reporting a factual issue they noticed."
    });
    expect(mockCreate).toHaveBeenCalledTimes(1);
    expect(axios.post).not.toHaveBeenCalled();
  });

  test("returns passed:false when feedback is empty — no API calls made", async () => {
    const result = await feedbackClassifierAlerterAgent({ name: "Anon", feedback: "   " });

    expect(result).toEqual({
      passed: false,
      reasons: ["Feedback text is empty."]
    });
    expect(mockCreate).not.toHaveBeenCalled();
    expect(axios.post).not.toHaveBeenCalled();
  });

  test("throws with status 503 on SDK/network error", async () => {
    mockCreate.mockRejectedValueOnce(new Error("Network timeout"));

    await expect(
      feedbackClassifierAlerterAgent(VALID_INPUT)
    ).rejects.toMatchObject({
      message: expect.stringContaining("Classifier agent failed"),
      status: 503
    });
    expect(axios.post).not.toHaveBeenCalled();
  });
});
