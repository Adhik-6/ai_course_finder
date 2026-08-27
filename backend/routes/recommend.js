const express = require("express");
const router = express.Router();
const Course = require("../models/Course");
const { rankCourses, invalidateCache } = require("../services/tfidfMatcher");

// POST /api/recommend
// Body: { goalText, interests?, topK? }
// Returns ranked courses with similarity scores
router.post("/", async (req, res) => {
  try {
    const { goalText, interests = [], topK = 15 } = req.body;
    if (!goalText) return res.status(400).json({ error: "goalText is required" });

    // Combine goal + interests into a single query string (more signal for TF-IDF)
    const queryText = [goalText, ...interests].join(" ");

    // Load all courses from DB
    const courses = await Course.find({}).lean();
    if (courses.length === 0) {
      return res.status(404).json({ error: "No courses found. Run the seed script first." });
    }

    // Run TF-IDF cosine similarity ranking
    const ranked = rankCourses(queryText, courses, Number(topK));

    res.json({
      query: queryText,
      results: ranked.map((r) => ({
        score: parseFloat(r.score.toFixed(4)),
        course: r.course,
      })),
    });
  } catch (err) {
    console.error("[recommend]", err);
    res.status(500).json({ error: err.message });
  }
});

// POST /api/recommend/invalidate — clear TF-IDF cache after new courses added
router.post("/invalidate", (_req, res) => {
  invalidateCache();
  res.json({ success: true, message: "TF-IDF cache cleared" });
});

module.exports = router;
