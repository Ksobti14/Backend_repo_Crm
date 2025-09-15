const express = require("express");
const router = express.Router();
const Campaign = require("../models/Campaign");

// Middleware to check authentication (if using session/passport)
const isAuthenticated = (req, res, next) => {
  if (req.user) return next();
  res.status(401).json({ error: "Unauthorized" });
};

// Create campaign
router.post("/", isAuthenticated, async (req, res) => {
  try {
    const { name, messageTemplate, rules, audienceSize } = req.body;
    const campaign = new Campaign({
      name,
      messageTemplate,
      rules,
      audienceSize: audienceSize || 0,
      sent: 0,
      failed: 0
    });
    await campaign.save();
    res.status(201).json(campaign);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get all campaigns
router.get("/", isAuthenticated, async (req, res) => {
  try {
    const campaigns = await Campaign.find();
    res.json(campaigns);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Edit campaign
router.patch("/:id", isAuthenticated, async (req, res) => {
  try {
    const campaign = await Campaign.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!campaign) return res.status(404).json({ error: "Campaign not found" });
    res.json(campaign);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Delete campaign
router.delete("/:id", isAuthenticated, async (req, res) => {
  try {
    const campaign = await Campaign.findByIdAndDelete(req.params.id);
    if (!campaign) return res.status(404).json({ error: "Campaign not found" });
    res.json({ message: "Campaign deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Send campaign (simulate)
router.post("/:id/send", isAuthenticated, async (req, res) => {
  try {
    const campaign = await Campaign.findById(req.params.id);
    if (!campaign) return res.status(404).json({ error: "Campaign not found" });

    const total = campaign.audienceSize || 0;
    const sent = Math.floor(Math.random() * total);
    const failed = total - sent;

    campaign.sent = sent;
    campaign.failed = failed;
    await campaign.save();

    res.json({ message: "Campaign sent", sent, failed });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

module.exports = router;
