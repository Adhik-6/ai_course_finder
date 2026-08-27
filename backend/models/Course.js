const mongoose = require("mongoose");

const CourseSchema = new mongoose.Schema(
  {
    key: { type: String, unique: true, sparse: true }, // seed key for dedup
    name: { type: String, required: true },
    description: { type: String, required: true },
    skillTags: [String],
    level: {
      type: String,
      enum: ["beginner", "intermediate", "advanced"],
      required: true,
    },
    prerequisiteIds: [{ type: mongoose.Schema.Types.ObjectId, ref: "Course" }],
    estHours: { type: Number, default: 0 },
    // Cache Groq explanations per userId to avoid re-generating
    // { "userId123": "explanation text..." }
    explanationCache: { type: Map, of: String, default: {} },
  },
  { timestamps: true }
);

CourseSchema.index({ name: "text", description: "text" }); // text index for backup search

module.exports = mongoose.model("Course", CourseSchema);
