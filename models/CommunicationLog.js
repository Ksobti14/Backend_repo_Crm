const mongoose = require("mongoose");

const communicationLogSchema = new mongoose.Schema({
  campaignId: { type: mongoose.Schema.Types.ObjectId, ref: "Campaign", required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }, // updated
  status: { type: String, enum: ["SENT", "FAILED"], required: true },
  message: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("CommunicationLog", communicationLogSchema);
