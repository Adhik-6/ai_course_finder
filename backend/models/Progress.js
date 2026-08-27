const mongoose = require("mongoose");

const ProgressSchema = new mongoose.Schema(
  {
    learnerId: { type: String, required: true },
    courseId: { type: mongoose.Schema.Types.ObjectId, ref: "Course", required: true },
    status: {
      type: String,
      enum: ["not-started", "in-progress", "completed"],
      default: "not-started",
    },
  },
  { timestamps: true }
);

ProgressSchema.index({ learnerId: 1, courseId: 1 }, { unique: true });

module.exports = mongoose.model("Progress", ProgressSchema);
