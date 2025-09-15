const express = require("express");
const router = express.Router();
const { Configuration, OpenAIApi } = require("openai");
require("dotenv").config();

const AI_API_SECRET = process.env.AI_API_SECRET;

// Middleware to check frontend secret
router.use((req, res, next) => {
  const key = req.headers["x-ai-key"];
  if (!key || key !== AI_API_SECRET) {
    return res.status(401).json({ error: "Unauthorized: Invalid AI key" });
  }
  next();
});

router.post("/suggest", async (req, res) => {
  try {
    const { objective, rules } = req.body;
    if (!objective) return res.status(400).json({ error: "Objective is required" });

    const configuration = new Configuration({ apiKey: process.env.OPENAI_API_KEY });
    const openai = new OpenAIApi(configuration);

    const prompt = `Generate 3 short marketing messages for a campaign to ${objective}. Audience info: ${JSON.stringify(rules)}.`;

    const completion = await openai.createChatCompletion({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 100,
    });

    const suggestions = completion.data.choices[0].message.content
      .split("\n")
      .map((line) => line.trim())
      .filter((line) => line.length > 0)
      .slice(0, 3);

    res.json({ suggestions });
  } catch (err) {
    console.error("AI generation failed:", err.message);
    res.status(500).json({ error: "Failed to generate AI messages" });
  }
});

module.exports = router;
