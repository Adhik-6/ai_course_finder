const express = require("express");
const router = express.Router();
const Learner = require("../models/Learner");
const { parseGoal, chatWithContext } = require("../services/groqService");

// POST /api/chat
// Body: { userId, message, mode: "parse_goal" | "followup" }
router.post("/", async (req, res) => {
  try {
    const { userId, message, mode = "followup" } = req.body;
    if (!message) return res.status(400).json({ error: "message is required" });

    if (mode === "parse_goal") {
      // Parse free-text goal into structured JSON
      const parsed = await parseGoal(message);

      // Persist to learner profile if userId provided
      if (userId) {
        await Learner.findOneAndUpdate(
          { userId },
          { $set: { goalText: message, parsedGoal: parsed } },
          { upsert: true, new: true }
        );
      }

      return res.json({ type: "parsed_goal", parsedGoal: parsed });
    }

    // mode === "followup" — answer using the current path as context
    const pathContext = req.body.pathContext || {};
    const answer = await chatWithContext(message, pathContext);
    return res.json({ type: "followup", answer });
  } catch (err) {
    console.error("[chat]", err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
