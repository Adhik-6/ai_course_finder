# PathAI — AI-Powered Personalized Learning Path Recommender

PathAI is a full-stack MERN application developed as a hackathon prototype for **HCLTech AMPlified (Round 2)**. It allows learners to describe their career goals in natural language and instantly generates a personalized, prerequisite-aware learning path using a custom TF-IDF cosine similarity matcher combined with Groq AI.

## Architecture

The system consists of a Vite + React frontend and an Express + Node.js backend. 

```text
Browser (Vite + React)
  ├── Chat.jsx
  │   ├── POST /api/chat (Groq parseGoal)
  │   ├── POST /api/recommend (TF-IDF Matcher)
  │   ├── POST /api/path (Topological Sort)
  │   └── GET /api/explain/:id (Groq + MongoDB Cache)
  └── Dashboard.jsx
      └── GET /api/progress/:userId/summary

Express + Node.js (port 5000)
  ├── groqService.js ──→ Groq API (llama3-70b-8192)
  ├── tfidfMatcher.js (TF-IDF + Cosine Similarity matching engine)
  └── MongoDB (Learner, Course, Path, Progress Collections)
```

## Technologies Used
- **Frontend:** React, Vite, Axios, React Router, Recharts, CSS (Glassmorphism design)
- **Backend:** Node.js, Express, Mongoose, `natural` (for TF-IDF NLP), Groq SDK
- **Database:** MongoDB
- **AI Model:** Llama 3 70B (via Groq API)

## Setup Instructions

### Prerequisites
- Node.js (v18+)
- MongoDB running locally (or a MongoDB Atlas URI)
- A Groq API key (can be obtained for free at [console.groq.com](https://console.groq.com))

### 1. Backend Setup
Navigate to the backend directory, install dependencies, and configure your environment:
```bash
cd backend
npm install
cp .env.example .env
```
Edit the `.env` file to include your `GROQ_API_KEY` and update the `MONGODB_URI` if necessary.

Seed the database with the provided courses:
```bash
npm run seed
```

Start the backend development server:
```bash
npm run dev
# Server will run on http://localhost:5000
```

### 2. Frontend Setup
Open a new terminal, navigate to the frontend directory, install dependencies, and start the app:
```bash
cd frontend
npm install
npm run dev
# App will run on http://localhost:5173
```

## How It Works

1. **Goal Parsing:** The user describes their goal in natural language via the chat interface. Groq AI parses this text into a structured JSON format (target role, required skills).
2. **Course Recommendation:** The custom TF-IDF matching engine compares the user's input against the descriptions and tags of all available courses in the database to find the most semantically relevant ones.
3. **Path Generation:** The selected courses are sorted topologically using Kahn's algorithm based on their prerequisites, ensuring a logical learning order. The courses are grouped into milestones.
4. **Explanation & Chat:** Groq AI provides personalized explanations for why a specific course was chosen and can answer follow-up questions using the learning path as context. Explanations are cached in MongoDB for performance.
5. **Dashboard:** Users can mark courses as "in-progress" or "completed" from the Dashboard, which visualizes skill coverage, milestone progress, and suggests next steps.
