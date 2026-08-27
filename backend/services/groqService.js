/**
 * Groq Service — wraps all Groq API calls in one place.
 * Model: llama3-70b-8192 (fast, cheap, excellent JSON output)
 *
 * Functions:
 *   parseGoal(goalText)                        → { target_role, skills_needed[], timeframe }
 *   chatWithContext(message, pathContext)       → string (freeform answer)
 *   explainCourse(courseData, learnerGoal)      → string (2-3 sentence explanation)
 */

const Groq = require("groq-sdk");

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
const MODEL = "openai/gpt-oss-120b";

// ── Helper: call Groq with a system + user prompt ────────────────────────────
async function chat(systemPrompt, userPrompt, jsonMode = false) {
  const messages = [
    { role: "system", content: systemPrompt },
    { role: "user", content: userPrompt },
  ];

  const options = {
    model: MODEL,
    messages,
    temperature: 0.3,
    max_tokens: 1024,
  };

  if (jsonMode) {
    options.response_format = { type: "json_object" };
  }

  const response = await groq.chat.completions.create(options);
  return response.choices[0].message.content;
}

// ── Parse a learner's free-text goal into structured JSON ────────────────────
async function parseGoal(goalText) {
  const system = `You are a career advisor AI. Extract the learner's career goal from their message and return ONLY valid JSON with this exact structure:
{
  "target_role": "string — the specific job title or role they want",
  "skills_needed": ["array", "of", "specific", "technical", "skills"],
  "timeframe": "string — how long they want to achieve this, or 'not specified'"
}
Be specific with skills. For example, if they say 'web developer', list skills like React, Node.js, MongoDB, CSS.`;

  const raw = await chat(system, goalText, true);
  try {
    return JSON.parse(raw);
  } catch {
    return { target_role: goalText, skills_needed: [], timeframe: "not specified" };
  }
}

// ── Answer a follow-up question with the learner's path as context ───────────
async function chatWithContext(message, pathContext) {
  const system = `You are an expert learning advisor. The learner has a personalized learning path. 
Answer their follow-up questions concisely and helpfully based on their path context.
Be encouraging and specific. Keep responses under 200 words.`;

  const userPrompt = `Learner's current path context:
${JSON.stringify(pathContext, null, 2)}

Learner's question: ${message}`;

  return chat(system, userPrompt, false);
}

// ── Generate a 2-3 sentence explanation of why a course was recommended ───────
async function explainCourse(courseData, learnerGoal) {
  const system = `You are a personalized learning advisor. Write 2-3 concise sentences explaining why this specific course is relevant to the learner's goal. Be specific and motivating. Do not start with "I" or "This course". Vary your openers.`;

  const userPrompt = `Learner's goal: "${learnerGoal}"

Course: ${courseData.name}
Description: ${courseData.description}
Level: ${courseData.level}
Skills covered: ${(courseData.skillTags || []).join(", ")}`;

  return chat(system, userPrompt, false);
}

module.exports = { parseGoal, chatWithContext, explainCourse };
