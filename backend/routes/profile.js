const express = require("express");
const router = express.Router();
const Learner = require("../models/Learner");

// POST /api/profile — create or update learner profile
router.post("/", async (req, res) => {
  try {
    const { userId, interests, currentSkills, completedCourseIds, goalText } = req.body;

    if (!userId) return res.status(400).json({ error: "userId is required" });

    const learner = await Learner.findOneAndUpdate(
      { userId },
      { $set: { interests, currentSkills, completedCourseIds, goalText } },
      { upsert: true, new: true, runValidators: true }
    );

    res.json({ success: true, learner });
  } catch (err) {
    console.error("[profile]", err);
    res.status(500).json({ error: err.message });
  }
});

// GET /api/profile/:userId
router.get("/:userId", async (req, res) => {
  try {
    const learner = await Learner.findOne({ userId: req.params.userId });
    if (!learner) return res.status(404).json({ error: "Learner not found" });
    res.json(learner);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
