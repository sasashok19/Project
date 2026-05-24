// server/agents/feedbackModerationAgent.test.js
// Run with: npx jest feedbackModerationAgent.test.js

jest.mock("openai");

const OpenAI = require("openai");
const { feedbackModerationAgent } = require("./feedbackModerationAgent");

describe("feedbackModerationAgent", () => {
  let mockCreate;

  beforeEach(() => {
    jest.clearAllMocks();
    mockCreate = jest.fn();
    OpenAI.mockImplementation(() => ({
      chat: { completions: { create: mockCreate } }
    }));
  });

  test("returns passed:true with full categorisation output when submission is valid", async () => {
    // Validation passes
    mockCreate.mockResolvedValueOnce({
      choices: [{
        message: {
          content: JSON.stringify({ passed: true, reasons: [], sanitised_name: "Alice", sanitised_feedback: "Great product quality!" })
        }
      }]
    });
    // Categorisation succeeds
    mockCreate.mockResolvedValueOnce({
      choices: [{
        message: {
          content: JSON.stringify({
            sentiment: "positive",
            category: "general praise",
            key_theme: "User is happy with the product quality.",
            acknowledgement: "Thank you so much, Alice! Hearing that you're happy with the quality means a lot to the team."
          })
        }
      }]
    });

    const result = await feedbackModerationAgent({ name: "Alice", feedback: "Great product quality!" });

    expect(result).toEqual({
      passed: true,
      sentiment: "positive",
      category: "general praise",
      key_theme: "User is happy with the product quality.",
      acknowledgement: "Thank you so much, Alice! Hearing that you're happy with the quality means a lot to the team."
    });
    expect(mockCreate).toHaveBeenCalledTimes(2);
  });

  test("returns passed:false with reasons when validation rejects the submission", async () => {
    mockCreate.mockResolvedValueOnce({
      choices: [{
        message: {
          content: JSON.stringify({
            passed: false,
            reasons: ["The feedback contains a personal email address."],
            sanitised_name: "Bob",
            sanitised_feedback: ""
          })
        }
      }]
    });

    const result = await feedbackModerationAgent({
      name: "Bob",
      feedback: "Please contact me at bob@example.com for a refund."
    });

    expect(result).toEqual({
      passed: false,
      reasons: ["The feedback contains a personal email address."]
    });
    // Categorisation must NOT be called on rejection
    expect(mockCreate).toHaveBeenCalledTimes(1);
  });

  test("throws an error with status 503 when the SDK call fails", async () => {
    mockCreate.mockRejectedValueOnce(new Error("Connection timeout"));

    await expect(
      feedbackModerationAgent({ name: "Eve", feedback: "Test message." })
    ).rejects.toMatchObject({
      message: expect.stringContaining("Agent call failed"),
      status: 503
    });
  });
});
