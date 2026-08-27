/**
 * Database seed script
 * Run with: npm run seed
 * Seeds 50 courses; skips any already-existing by `key` field.
 */
require("dotenv").config();
const mongoose = require("mongoose");
const Course = require("../models/Course");
const { invalidateCache } = require("../services/tfidfMatcher");
const seedData = require("./seedCourses");

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI || "mongodb://localhost:27017/hcl_hackathon");
  console.log("✅ Connected to MongoDB");

  // Two-pass seeding: first insert without prerequisites, then wire up prerequisiteIds
  const keyToId = {};

  // Pass 1: Insert courses without prerequisites
  for (const course of seedData) {
    const exists = await Course.findOne({ key: course.key });
    if (exists) {
      keyToId[course.key] = exists._id;
      console.log(`  ⏭  Already exists: ${course.name}`);
      continue;
    }

    const doc = await Course.create({
      key: course.key,
      name: course.name,
      description: course.description,
      skillTags: course.skillTags,
      level: course.level,
      prerequisiteIds: [], // filled in pass 2
      estHours: course.estHours,
    });
    keyToId[course.key] = doc._id;
    console.log(`  ✅ Seeded: ${course.name}`);
  }

  // Pass 2: Wire up prerequisiteIds
  for (const course of seedData) {
    if (!course.prerequisiteIds || course.prerequisiteIds.length === 0) continue;
    const prereqObjectIds = course.prerequisiteIds.map((k) => keyToId[k]).filter(Boolean);
    await Course.updateOne({ key: course.key }, { $set: { prerequisiteIds: prereqObjectIds } });
  }

  console.log(`\n🎉 Seeded ${Object.keys(keyToId).length} courses successfully.`);
  invalidateCache();
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error("❌ Seed failed:", err);
  process.exit(1);
});
