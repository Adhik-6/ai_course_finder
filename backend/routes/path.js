const express = require("express");
const router = express.Router();
const Course = require("../models/Course");
const Path = require("../models/Path");

/**
 * Topological sort over prerequisite edges within the candidate set.
 * Only considers edges where BOTH source and target are in the candidate set.
 *
 * @param {Array} courses  - Array of Mongoose Course docs (lean objects)
 * @returns {Array}        - Topologically sorted courses (sources first)
 */
function topoSort(courses) {
  const idSet = new Set(courses.map((c) => c._id.toString()));
  const inDegree = new Map();
  const adjList = new Map();

  for (const c of courses) {
    const id = c._id.toString();
    if (!inDegree.has(id)) inDegree.set(id, 0);
    if (!adjList.has(id)) adjList.set(id, []);

    for (const prereq of c.prerequisiteIds || []) {
      const pid = prereq.toString();
      if (!idSet.has(pid)) continue; // prereq not in candidate set — skip
      adjList.get(pid)?.push(id) || adjList.set(pid, [id]);
      inDegree.set(id, (inDegree.get(id) || 0) + 1);
    }
  }

  // Kahn's algorithm (BFS topological sort)
  const queue = [];
  for (const [id, deg] of inDegree) {
    if (deg === 0) queue.push(id);
  }

  const sorted = [];
  while (queue.length > 0) {
    const id = queue.shift();
    sorted.push(id);
    for (const neighbor of adjList.get(id) || []) {
      const newDeg = inDegree.get(neighbor) - 1;
      inDegree.set(neighbor, newDeg);
      if (newDeg === 0) queue.push(neighbor);
    }
  }

  // Build sorted course objects in topo order
  const courseMap = new Map(courses.map((c) => [c._id.toString(), c]));
  return sorted.map((id) => courseMap.get(id)).filter(Boolean);
}

/**
 * Group a sorted array into milestones of MILESTONE_SIZE courses each.
 */
function groupIntoMilestones(sortedCourses, milestoneSize = 4) {
  const milestones = [];
  for (let i = 0; i < sortedCourses.length; i += milestoneSize) {
    milestones.push(sortedCourses.slice(i, i + milestoneSize));
  }
  return milestones;
}

// POST /api/path
// Body: { learnerId, candidates: [courseId, ...], goalText, parsedGoal }
router.post("/", async (req, res) => {
  try {
    const { learnerId, candidates, goalText, parsedGoal } = req.body;
    if (!candidates || candidates.length === 0) {
      return res.status(400).json({ error: "candidates array is required" });
    }

    // Fetch full course docs for the candidate IDs
    const courses = await Course.find({ _id: { $in: candidates } }).lean();

    // Topological sort preserving prerequisite order
    const sorted = topoSort(courses);

    // Group into milestones of 3-4 courses
    const milestoneGroups = groupIntoMilestones(sorted, 4);
    const milestoneIds = milestoneGroups.map((g) => g.map((c) => c._id));

    // Persist path to DB
    const path = await Path.findOneAndUpdate(
      { learnerId },
      {
        $set: {
          learnerId,
          goalText,
          parsedGoal,
          milestones: milestoneIds,
          totalCourses: sorted.length,
        },
      },
      { upsert: true, new: true }
    );

    // Return populated milestones for the frontend
    const populatedMilestones = milestoneGroups.map((group, idx) => ({
      milestoneNumber: idx + 1,
      courses: group,
    }));

    res.json({ pathId: path._id, learnerId, milestones: populatedMilestones });
  } catch (err) {
    console.error("[path]", err);
    res.status(500).json({ error: err.message });
  }
});

// GET /api/path/:learnerId — retrieve saved path
router.get("/:learnerId", async (req, res) => {
  try {
    const path = await Path.findOne({ learnerId: req.params.learnerId })
      .populate({ path: "milestones", populate: { path: "milestones" } });

    if (!path) return res.status(404).json({ error: "No path found for this learner" });

    // Manually populate courses in each milestone
    const populated = [];
    for (const milestoneIds of path.milestones) {
      const courses = await Course.find({ _id: { $in: milestoneIds } }).lean();
      populated.push(courses);
    }

    res.json({ pathId: path._id, learnerId: path.learnerId, goalText: path.goalText, parsedGoal: path.parsedGoal, milestones: populated.map((g, i) => ({ milestoneNumber: i + 1, courses: g })) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
