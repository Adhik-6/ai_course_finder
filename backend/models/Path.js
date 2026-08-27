const mongoose = require("mongoose");

// Each milestone is a group of 3-4 courseIds
const PathSchema = new mongoose.Schema(
  {
    learnerId: { type: String, required: true },
    goalText: String,
    parsedGoal: {
      target_role: String,
      skills_needed: [String],
      timeframe: String,
    },
    // milestones[0] = first group to complete, milestones[1] = second, etc.
    milestones: [
      [{ type: mongoose.Schema.Types.ObjectId, ref: "Course" }],
    ],
    totalCourses: Number,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Path", PathSchema);
