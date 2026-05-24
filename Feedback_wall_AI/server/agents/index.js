// server/agents/index.js

const { feedbackModerationAgent } = require("./feedbackModerationAgent");
const { feedbackClassifierAlerterAgent } = require("./feedbackClassifierAlerterAgent");

module.exports = { feedbackModerationAgent, feedbackClassifierAlerterAgent };
