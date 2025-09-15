const express = require("express");
const router = express.Router();
const CommunicationLog = require("../models/CommunicationLog");

router.post("/receipt", async (req, res) => {
  try {
    const { campaignId, customerId, status } = req.body;
    await CommunicationLog.updateOne(
      { campaignId, customerId },
      { $set: { status } }
    );
    res.json({ message: "Updated" });
  } catch (err) {
    res.status(500).json({ error: "Failed" });
  }
});

module.exports = router;
