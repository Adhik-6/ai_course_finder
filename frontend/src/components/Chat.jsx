import { useState, useRef, useEffect } from "react";
import { chatApi, recommendApi, pathApi, explainApi } from "../api/client";
import MilestoneTimeline from "./MilestoneTimeline";

const DOMAIN_ICONS = {
  "Web Dev": "🌐", "ML/AI": "🤖", "Mobile Dev": "📱",
  "Cloud/DevOps": "☁️", "Data Engineering": "📊", default: "📚"
};

function getDomainIcon(course) {
  const tags = (course.skillTags || []).join(" ").toLowerCase();
  if (tags.includes("react") || tags.includes("node") || tags.includes("html") || tags.includes("css")) return "🌐";
  if (tags.includes("tensorflow") || tags.includes("pytorch") || tags.includes("ml") || tags.includes("nlp")) return "🤖";
  if (tags.includes("android") || tags.includes("ios") || tags.includes("flutter") || tags.includes("react native")) return "📱";
  if (tags.includes("aws") || tags.includes("kubernetes") || tags.includes("docker") || tags.includes("devops")) return "☁️";
  if (tags.includes("spark") || tags.includes("kafka") || tags.includes("data") || tags.includes("sql")) return "📊";
  return "📚";
}

const INITIAL_MESSAGE = {
  id: 0,
  role: "ai",
  content: "👋 Hi! I'm your AI learning advisor. Tell me your career goal — for example, *\"I want to become a machine learning engineer in 6 months\"* — and I'll build you a personalized learning path.",
};

export default function Chat({ userId }) {
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [phase, setPhase] = useState("goal"); // "goal" | "path" | "chat"
  const [parsedGoal, setParsedGoal] = useState(null);
  const [milestones, setMilestones] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [explanation, setExplanation] = useState({ text: "", loading: false });
  const [goalText, setGoalText] = useState("");
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const addMessage = (role, content, extra = {}) => {
    setMessages((prev) => [
      ...prev,
      { id: Date.now(), role, content, ...extra },
    ]);
  };

  const handleSend = async () => {
    const text = input.trim();
    if (!text || loading) return;
    setInput("");
    addMessage("user", text);
    setLoading(true);

    try {
      if (phase === "goal") {
        // Step 1: Parse goal
        addMessage("ai", "✨ Analysing your goal…");
        const { data } = await chatApi.parseGoal(userId, text);
        setParsedGoal(data.parsedGoal);
        setGoalText(text);

        // Step 2: Recommend courses
        setMessages((prev) => [
          ...prev.slice(0, -1),
          {
            id: Date.now(),
            role: "ai",
            content: "🔍 Finding the best courses using TF-IDF matching…",
          },
        ]);

        const skills = data.parsedGoal?.skills_needed || [];
        const { data: recData } = await recommendApi.recommend(text, skills, 12);

        // Step 3: Build path
        const candidateIds = recData.results.map((r) => r.course._id);
        const { data: pathData } = await pathApi.build(
          userId, candidateIds, text, data.parsedGoal
        );

        setMilestones(pathData.milestones);
        setPhase("path");

        setMessages((prev) => [
          ...prev.slice(0, -1),
          {
            id: Date.now(),
            role: "ai",
            content: "path_ready",
            parsedGoal: data.parsedGoal,
            milestones: pathData.milestones,
          },
        ]);
      } else {
        // Follow-up chat
        const pathContext = {
          goalText,
          parsedGoal,
          milestones: milestones.map((m) => ({
            milestone: m.milestoneNumber,
            courses: m.courses.map((c) => c.name),
          })),
        };
        const { data } = await chatApi.followup(userId, text, pathContext);
        addMessage("ai", data.answer);
      }
    } catch (err) {
      addMessage("ai", `❌ Error: ${err.response?.data?.error || err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleCourseClick = async (course) => {
    if (selectedCourse?._id === course._id) {
      setSelectedCourse(null);
      return;
    }
    setSelectedCourse(course);
    setExplanation({ text: "", loading: true });
    try {
      const { data } = await explainApi.explain(course._id, userId, goalText);
      setExplanation({ text: data.explanation, loading: false });
    } catch {
      setExplanation({ text: "Could not load explanation.", loading: false });
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="chat-container">
      <div className="chat-messages">
        {messages.map((msg) => (
          <div key={msg.id} className={`message ${msg.role}`}>
            <div className={`message-avatar ${msg.role}`}>
              {msg.role === "ai" ? "✦" : "👤"}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              {msg.content === "path_ready" ? (
                <div className="animate-fade-in">
                  <div className="message-bubble" style={{ maxWidth: "100%" }}>
                    <p style={{ marginBottom: 8 }}>
                      🎯 <strong>Goal parsed!</strong> Here's your personalized learning path:
                    </p>
                    {msg.parsedGoal && (
                      <div className="parsed-goal-box">
                        <div className="parsed-goal-row">
                          <span className="parsed-goal-label">Target Role</span>
                          <span>{msg.parsedGoal.target_role || "—"}</span>
                        </div>
                        <div className="parsed-goal-row">
                          <span className="parsed-goal-label">Skills Needed</span>
                          <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
                            {(msg.parsedGoal.skills_needed || []).map((s) => (
                              <span key={s} className="tag">{s}</span>
                            ))}
                          </div>
                        </div>
                        <div className="parsed-goal-row">
                          <span className="parsed-goal-label">Timeframe</span>
                          <span>{msg.parsedGoal.timeframe || "Not specified"}</span>
                        </div>
                      </div>
                    )}
                  </div>
                  <MilestoneTimeline
                    milestones={msg.milestones}
                    selectedCourse={selectedCourse}
                    onCourseClick={handleCourseClick}
                    explanation={explanation}
                    goalText={goalText}
                  />
                  <p style={{ marginTop: 16, color: "var(--text-muted)", fontSize: "0.8rem" }}>
                    💬 Ask me anything about this path — e.g. "Why not start with Deep Learning directly?"
                  </p>
                </div>
              ) : (
                <div className="message-bubble">
                  {msg.content}
                </div>
              )}
            </div>
          </div>
        ))}
        {loading && (
          <div className="message ai animate-fade-in">
            <div className="message-avatar ai">✦</div>
            <div className="message-bubble" style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div className="spinner" />
              <span style={{ color: "var(--text-muted)" }}>Thinking…</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="chat-input-row">
        <textarea
          ref={textareaRef}
          className="chat-textarea"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={
            phase === "goal"
              ? "Describe your career goal… (e.g. I want to become an ML engineer in 6 months)"
              : "Ask a follow-up question about your path…"
          }
          rows={1}
          disabled={loading}
        />
        <button
          className="btn btn-primary"
          onClick={handleSend}
          disabled={loading || !input.trim()}
          style={{ height: 48 }}
        >
          {loading ? <div className="spinner" style={{ width: 16, height: 16 }} /> : "Send ↑"}
        </button>
      </div>
    </div>
  );
}
