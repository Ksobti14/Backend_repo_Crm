const mongoose = require("mongoose");

const campaignSchema = new mongoose.Schema({
  name: { type: String, required: true },
  messageTemplate: { type: String, required: true },
  rules: { type: Array, default: [] },
  audienceSize: { type: Number, default: 0 },
  sent: { type: Number, default: 0 },
  failed: { type: Number, default: 0 },
});

module.exports = mongoose.model("Campaign", campaignSchema);
