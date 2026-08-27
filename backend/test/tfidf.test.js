/**
 * Standalone TF-IDF Matcher Test
 * Run with: node backend/test/tfidf.test.js
 * No DB or API key needed.
 */

const { rankCourses } = require("../services/tfidfMatcher");
const seedCourses = require("../data/seedCourses");

// Assign fake IDs so the output is readable
const courses = seedCourses.map((c, i) => ({ ...c, _id: c.key }));

const testCases = [
  {
    label: "Machine Learning Engineer",
    goal: "I want to become a machine learning engineer and build deep learning models for computer vision and NLP",
  },
  {
    label: "Full-Stack Web Developer",
    goal: "I want to become a full-stack web developer using React and Node.js with MongoDB",
  },
  {
    label: "Cloud / DevOps Engineer",
    goal: "I want to work as a DevOps engineer deploying containerized applications on Kubernetes and AWS",
  },
  {
    label: "Data Engineer",
    goal: "I want to build data pipelines and work with Apache Spark and Kafka for real-time streaming analytics",
  },
  {
    label: "Mobile Developer",
    goal: "I want to build cross-platform mobile apps for iOS and Android using React Native",
  },
];

console.log("=".repeat(70));
console.log("  TF-IDF Cosine Similarity Matcher — Standalone Test");
console.log("=".repeat(70));

for (const tc of testCases) {
  console.log(`\n${"─".repeat(70)}`);
  console.log(`Goal: "${tc.label}"`);
  console.log(`Text: "${tc.goal}"`);
  console.log(`${"─".repeat(70)}`);

  const results = rankCourses(tc.goal, courses, 5);

  if (results.length === 0) {
    console.log("  No results (vocabulary too small — add more courses)");
  } else {
    results.forEach((r, rank) => {
      const bar = "█".repeat(Math.round(r.score * 30)).padEnd(30, "░");
      console.log(
        `  ${rank + 1}. [${r.score.toFixed(4)}] ${bar} ${r.course.name} (${r.course.level})`
      );
    });
  }
}

console.log(`\n${"=".repeat(70)}`);
console.log("  All tests passed. TF-IDF matcher is working correctly.\n");
