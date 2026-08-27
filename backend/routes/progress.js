const express = require("express");
const router = express.Router();
const Progress = require("../models/Progress");

// GET /api/progress/:learnerId — get all progress for a learner
router.get("/:learnerId", async (req, res) => {
  try {
    const progress = await Progress.find({ learnerId: req.params.learnerId })
      .populate("courseId", "name level estHours skillTags")
      .lean();
    res.json(progress);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/progress — update a course status
// Body: { learnerId, courseId, status: "not-started" | "in-progress" | "completed" }
router.post("/", async (req, res) => {
  try {
    const { learnerId, courseId, status } = req.body;
    if (!learnerId || !courseId || !status) {
      return res.status(400).json({ error: "learnerId, courseId, and status are required" });
    }

    const progress = await Progress.findOneAndUpdate(
      { learnerId, courseId },
      { $set: { status } },
      { upsert: true, new: true }
    );

    res.json(progress);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/progress/:learnerId/summary — compute skill coverage
router.get("/:learnerId/summary", async (req, res) => {
  try {
    const { learnerId } = req.params;
    const allProgress = await Progress.find({ learnerId })
      .populate("courseId", "skillTags level estHours")
      .lean();

    const total = allProgress.length;
    const completed = allProgress.filter((p) => p.status === "completed").length;
    const inProgress = allProgress.filter((p) => p.status === "in-progress").length;

    // Aggregate skill tags from completed courses
    const skillsCovered = new Set();
    const hoursCompleted = allProgress
      .filter((p) => p.status === "completed")
      .reduce((sum, p) => {
        (p.courseId?.skillTags || []).forEach((s) => skillsCovered.add(s));
        return sum + (p.courseId?.estHours || 0);
      }, 0);

    // All skills in path
    const allSkills = new Set();
    allProgress.forEach((p) =>
      (p.courseId?.skillTags || []).forEach((s) => allSkills.add(s))
    );

    const coveragePct =
      allSkills.size > 0
        ? Math.round((skillsCovered.size / allSkills.size) * 100)
        : 0;

    res.json({
      total,
      completed,
      inProgress,
      notStarted: total - completed - inProgress,
      completionPct: total > 0 ? Math.round((completed / total) * 100) : 0,
      skillsCovered: [...skillsCovered],
      allSkills: [...allSkills],
      coveragePct,
      hoursCompleted,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
