const express = require("express");
const router = express.Router();
const Course = require("../models/Course");
const { explainCourse } = require("../services/groqService");

// GET /api/explain/:courseId?userId=xxx&goalText=yyy
router.get("/:courseId", async (req, res) => {
  try {
    const { courseId } = req.params;
    const { userId = "anonymous", goalText = "" } = req.query;

    const course = await Course.findById(courseId);
    if (!course) return res.status(404).json({ error: "Course not found" });

    // Check cache
    const cacheKey = `${userId}`;
    if (course.explanationCache.get(cacheKey)) {
      return res.json({
        courseId,
        explanation: course.explanationCache.get(cacheKey),
        cached: true,
      });
    }

    // Generate via Groq
    const explanation = await explainCourse(course, goalText || course.description);

    // Cache in Mongo
    course.explanationCache.set(cacheKey, explanation);
    await course.save();

    res.json({ courseId, explanation, cached: false });
  } catch (err) {
    console.error("[explain]", err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
