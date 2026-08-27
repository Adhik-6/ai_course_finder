import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
  headers: { "Content-Type": "application/json" },
});

export const profileApi = {
  upsert: (data) => api.post("/profile", data),
  get: (userId) => api.get(`/profile/${userId}`),
};

export const chatApi = {
  parseGoal: (userId, message) =>
    api.post("/chat", { userId, message, mode: "parse_goal" }),
  followup: (userId, message, pathContext) =>
    api.post("/chat", { userId, message, mode: "followup", pathContext }),
};

export const recommendApi = {
  recommend: (goalText, interests = [], topK = 12) =>
    api.post("/recommend", { goalText, interests, topK }),
};

export const pathApi = {
  build: (learnerId, candidates, goalText, parsedGoal) =>
    api.post("/path", { learnerId, candidates, goalText, parsedGoal }),
  get: (learnerId) => api.get(`/path/${learnerId}`),
};

export const explainApi = {
  explain: (courseId, userId, goalText) =>
    api.get(`/explain/${courseId}`, { params: { userId, goalText } }),
};

export const progressApi = {
  getAll: (learnerId) => api.get(`/progress/${learnerId}`),
  update: (learnerId, courseId, status) =>
    api.post("/progress", { learnerId, courseId, status }),
  summary: (learnerId) => api.get(`/progress/${learnerId}/summary`),
};

export default api;
