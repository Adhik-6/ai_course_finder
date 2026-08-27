function getDomainIcon(course) {
  const tags = (course.skillTags || []).join(" ").toLowerCase();
  if (tags.includes("react") || tags.includes("node") || tags.includes("html") || tags.includes("css") || tags.includes("next")) return "🌐";
  if (tags.includes("tensorflow") || tags.includes("pytorch") || tags.includes("nlp") || tags.includes("deep learning") || tags.includes("llm")) return "🤖";
  if (tags.includes("android") || tags.includes("ios") || tags.includes("flutter") || tags.includes("swift") || tags.includes("kotlin")) return "📱";
  if (tags.includes("aws") || tags.includes("kubernetes") || tags.includes("docker") || tags.includes("devops") || tags.includes("gcp")) return "☁️";
  if (tags.includes("spark") || tags.includes("kafka") || tags.includes("data") || tags.includes("sql") || tags.includes("airflow")) return "📊";
  return "📚";
}

const DOMAIN_COLORS = {
  "🌐": "#06b6d4", "🤖": "#8b5cf6", "📱": "#10b981",
  "☁️": "#f59e0b", "📊": "#f43f5e", "📚": "#6366f1",
};

export default function MilestoneTimeline({ milestones, selectedCourse, onCourseClick, explanation, goalText }) {
  if (!milestones || milestones.length === 0) return null;

  return (
    <div className="milestone-timeline">
      {milestones.map((milestone, mi) => (
        <div key={mi} className="milestone-group animate-fade-in" style={{ animationDelay: `${mi * 0.08}s` }}>
          {mi < milestones.length - 1 && <div className="milestone-connector" />}
          <div className="milestone-header">
            <div className="milestone-badge">M{milestone.milestoneNumber}</div>
            <div>
              <div style={{ fontWeight: 600, fontSize: "0.9rem" }}>
                Milestone {milestone.milestoneNumber}
              </div>
              <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
                {milestone.courses.length} course{milestone.courses.length !== 1 ? "s" : ""} ·{" "}
                {milestone.courses.reduce((s, c) => s + (c.estHours || 0), 0)}h
              </div>
            </div>
          </div>
          <div className="milestone-courses">
            {milestone.courses.map((course) => {
              const icon = getDomainIcon(course);
              const iconColor = DOMAIN_COLORS[icon] || "#6366f1";
              const isSelected = selectedCourse?._id === course._id;
              return (
                <div key={course._id}>
                  <div
                    className={`course-card ${isSelected ? "selected" : ""}`}
                    onClick={() => onCourseClick(course)}
                    style={{ animationDelay: `${mi * 0.08 + 0.1}s` }}
                  >
                    <div
                      className="course-card-icon"
                      style={{ background: `${iconColor}18`, border: `1px solid ${iconColor}30` }}
                    >
                      {icon}
                    </div>
                    <div className="course-card-body">
                      <div className="course-card-name">{course.name}</div>
                      <div className="course-card-meta">
                        <span className={`badge badge-${course.level}`}>{course.level}</span>
                        <span className="course-card-hours">⏱ {course.estHours}h</span>
                        {(course.skillTags || []).slice(0, 2).map((tag) => (
                          <span key={tag} className="tag">{tag}</span>
                        ))}
                      </div>
                    </div>
                    <div style={{ color: "var(--text-muted)", fontSize: "0.8rem", flexShrink: 0 }}>
                      {isSelected ? "▲" : "▼"}
                    </div>
                  </div>
                  {isSelected && (
                    <div className="explanation-panel animate-fade-in">
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                        <div>
                          <h3 style={{ fontSize: "0.95rem", marginBottom: 4 }}>{course.name}</h3>
                          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                            {(course.skillTags || []).map((tag) => (
                              <span key={tag} className="tag">{tag}</span>
                            ))}
                          </div>
                        </div>
                        <span className={`badge badge-${course.level}`}>{course.level}</span>
                      </div>
                      <div style={{ marginBottom: 10, fontSize: "0.8rem", color: "var(--text-muted)" }}>
                        ✨ <strong style={{ color: "var(--text-accent)" }}>Why this course?</strong>
                      </div>
                      {explanation.loading ? (
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <div className="spinner" />
                          <span style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>
                            Generating personalized explanation…
                          </span>
                        </div>
                      ) : (
                        <p className="explanation-text">{explanation.text}</p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
