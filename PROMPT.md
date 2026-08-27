I'm building a prototype for a hackathon (HCLTech AMPlified, Round 2) called an 
"AI-Powered Personalized Learning Path Recommender." Stack: MERN (React frontend, 
Node/Express backend, MongoDB). I have 3 days, so prioritize a working end-to-end 
demo over completeness. Build in stages — confirm each stage works before moving 
to the next.

CONTEXT — REUSE THIS:
There is a folder `hcl_week_1/` in the project root containing my Round 1 
submission (`solution.py`). It has a TF-IDF + cosine `NearestNeighbors` block 
(search for "Recommendation: TF-IDF + cosine NN" — around lines 214-260) that 
originally matched review text to similar reviews within a predicted course. 
I want you to read that file, understand that specific recommendation technique, 
and PORT that same technique (TF-IDF vectorization + cosine similarity ranking) 
into this new project as the core course-matching engine — but repurposed to 
match a LEARNER'S stated goal/interest text against a catalog of COURSE 
DESCRIPTIONS, instead of matching reviews to reviews. Keep the technique 
(TF-IDF + cosine), don't reuse the review-specific logic (course classification, 
topic-sentence lookup) — that part doesn't apply here.

ARCHITECTURE:
- React frontend: a chat interface + a dashboard view
- Node/Express backend with these routes:
  - POST /api/profile — create/update learner profile (interests, current 
    skills, completed courses, goal text)
  - POST /api/chat — takes learner message, calls Gemini API to (a) parse 
    free-text goals into structured JSON {target_role, skills_needed[], 
    timeframe}, and (b) answer freeform follow-up questions using the 
    learner's current path as context
  - POST /api/recommend — runs the TF-IDF/cosine matcher (ported from 
    hcl_week_1) against the course catalog using the learner's parsed goal + 
    interests, returns ranked candidate courses
  - POST /api/path — takes the ranked candidates, builds a prerequisite-aware 
    learning path: run a topological sort over course prerequisite edges 
    (only for courses in the candidate set), then group the sorted sequence 
    into milestones of 3-4 courses each
  - GET /api/explain/:courseId — calls Gemini once per course to generate a 
    2-3 sentence explanation of why it was recommended given the learner's 
    goal and profile; cache the result in Mongo so it's not regenerated on 
    every page load
  - GET/POST /api/progress — track completed/in-progress courses per learner, 
    used by the dashboard

- MongoDB collections: Learner, Course (name, description, skillTags[], level, 
  prerequisiteIds[], estHours), Path (ordered milestone groups per learner), 
  Progress

DATA SEEDING:
Generate a seed file of ~50 courses across 4-5 domains (e.g. web dev, ML/AI, 
mobile dev, cloud/DevOps, data engineering). Each course needs:
- name
- a genuine 2-4 sentence description (real enough content for TF-IDF to find 
  meaningful similarity — not just keyword lists)
- skillTags (3-5 tags)
- level (beginner/intermediate/advanced)
- prerequisiteIds (reference other courses in the same seed set — build 
  realistic chains, e.g. "Intro to Python" before "Deep Learning with 
  TensorFlow")
- estHours

FRONTEND:
- Chat component: learner types their goal in natural language, sees it get 
  parsed, then sees the generated path appear as a milestone timeline
- Clicking a course in the path shows its Gemini-generated explanation
- Chat remains open for follow-up questions (e.g. "why not start with X 
  directly?") answered using the current path as context
- Dashboard: skill-coverage percentage, milestone completion bar, "next 3 
  recommended actions" — use Recharts for any charts

GEMINI INTEGRATION:
Use the Gemini API (I'll provide an API key via .env as GEMINI_API_KEY). 
Wrap all Gemini calls in a single service module so I can swap models/prompts 
easily. Keep prompts short and structured — ask for JSON output where the 
result needs to be parsed programmatically (goal parsing), and freeform text 
for explanations/chat.

Start with: (1) the course seed data generation, (2) the ported TF-IDF matcher 
as a standalone testable function, (3) then wire up the Express routes, 
(4) then the React chat + path UI, (5) then the dashboard. Show me each stage 
before moving to the next.