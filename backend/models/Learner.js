const mongoose = require("mongoose");

const LearnerSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true, unique: true },
    interests: [String],
    currentSkills: [String],
    completedCourseIds: [{ type: mongoose.Schema.Types.ObjectId, ref: "Course" }],
    goalText: String,
    parsedGoal: {
      target_role: String,
      skills_needed: [String],
      timeframe: String,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Learner", LearnerSchema);
