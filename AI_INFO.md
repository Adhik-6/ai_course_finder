# AI Information Guide (PathAI)

This document provides context for any AI assistant or LLM taking over or assisting with this project. 

## Project Overview
PathAI is an AI-powered personalized learning path recommender. It takes a user's natural language goal (e.g., "I want to become a full-stack developer") and generates a structured, prerequisite-aware course timeline. 

The core of the recommendation engine relies on a **TF-IDF + Cosine Similarity matching engine** ported directly from the Round 1 `solution.py`. It does **not** rely on external LLMs for the matching logic itself, ensuring fast and deterministic course selection based on semantic similarity. An external LLM (Groq API using Llama 3 70B) is used purely for formatting the user's input, answering follow-up questions, and generating short course explanations.

## Core Mechanisms
1. **TF-IDF Matcher (`backend/services/tfidfMatcher.js`)**
   - Built purely in JS using the `natural` library. 
   - Mirrors `scikit-learn` behavior: sublinear TF (`1 + log(count)`), smooth IDF (`log((1+N)/(1+df)) + 1`), unigram+bigram tokenization, L2 row normalization, and cosine similarity via dot product.
   - Computes relevance between a user's free-text goal and seeded course descriptions.
2. **Topological Sort (`backend/routes/path.js`)**
   - Implements Kahn's algorithm (BFS topological sort).
   - Resolves course prerequisites (`prerequisiteIds`) to ensure the recommended courses are ordered correctly (e.g., HTML/CSS -> React).
3. **Groq Integration (`backend/services/groqService.js`)**
   - `parseGoal`: Forces JSON output to structure the user's goal into `{ target_role, skills_needed, timeframe }`.
   - `explainCourse`: Generates a dynamic 2-3 sentence reason for why a course fits the user's goal. Explanations are cached in MongoDB.

## Folder & File Structure

### `/backend`
- `data/`
  - `seedCourses.js`: Defines 50 realistic courses across 5 domains with genuine descriptions and prerequisite relationships.
  - `seed.js`: Script to inject the courses into MongoDB. Uses a two-pass approach to handle prerequisites properly.
- `models/`
  - `Course.js`: Course schema, includes an `explanationCache` map to avoid redundant Groq API calls.
  - `Learner.js`: User profile schema.
  - `Path.js`: Stores generated milestone groups.
  - `Progress.js`: Tracks "not-started", "in-progress", or "completed" state for courses.
- `routes/`
  - `chat.js`: Handles goal parsing and follow-up QA.
  - `recommend.js`: Triggers the TF-IDF matcher.
  - `path.js`: Topologically sorts candidates into milestones.
  - `explain.js`: Triggers Groq explanations.
  - `progress.js`: Tracks status and computes skill coverage summaries for the dashboard.
  - `profile.js`: User profile management.
- `services/`
  - `groqService.js`: Wrapping logic for Llama 3 70B calls.
  - `tfidfMatcher.js`: Core matching algorithm.
- `test/`
  - `tfidf.test.js`: Standalone script to verify TF-IDF behavior without DB or API dependencies.
- `server.js`: Express entry point.

### `/frontend`
- `src/api/`
  - `client.js`: Axios wrapper mapped to backend endpoints.
- `src/components/`
  - `Chat.jsx`: Main conversational UI. Progressively calls parse -> recommend -> path.
  - `MilestoneTimeline.jsx`: Renders the topological path as a visual timeline with expandable explanation cards.
  - `Dashboard.jsx`: Analytics view utilizing `recharts` for progress tracking, skill radar charts, and course status toggles.
- `src/App.jsx`: Main shell with sidebar navigation. 
- `src/index.css`: Extensive custom CSS establishing a dark-mode glassmorphism design system.

## Pending Tasks & Next Steps
- **Authentication:** Currently, the system hardcodes `USER_ID = "demo-user-001"` in `App.jsx`. A real auth system (e.g., JWT, NextAuth, or Firebase Auth) needs to be integrated.
- **Frontend Testing:** Add React Testing Library / Vitest tests for the UI components.
- **Backend Route Testing:** Add Jest / Supertest coverage for the Express endpoints.
- **Error Boundaries:** The frontend currently lacks robust React Error Boundaries to catch render faults.
- **Production Deployment:** Create Dockerfiles or setup CI/CD for deploying the Node.js backend to a cloud provider and the Vite app to Vercel/Netlify.
- **TypeScript:** The project was scaffolded with JavaScript/JSX. Future iterations could migrate the frontend and backend to TypeScript for better type safety.
