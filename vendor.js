const express = require("express");
const axios = require("axios");
const router = express.Router();

// Vendor API: simulate message sending
router.post("/send", async (req, res) => {
  const { userId, campaignId, message } = req.body;
  
  // 90% success, 10% fail
  const status = Math.random() < 0.9 ? "SENT" : "FAILED";

  // Simulate network delay and then hit delivery receipt API
  setTimeout(() => {
    axios.post("http://localhost:5000/api/campaigns/delivery/receipt", {
      userId,
      campaignId,
      status
    }).catch(console.error);
  }, Math.random() * 2000);

  res.json({ message: "Message processed by vendor" });
});

module.exports = router;
