import { useState, useEffect } from "react";
import { progressApi, pathApi } from "../api/client";
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  ResponsiveContainer,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Cell,
} from "recharts";

const STATUS_COLORS = {
  "not-started": "#334155",
  "in-progress": "#f59e0b",
  completed: "#10b981",
};

const STATUS_LABELS = {
  "not-started": "Not Started",
  "in-progress": "In Progress",
  completed: "Completed",
};

export default function Dashboard({ userId }) {
  const [summary, setSummary] = useState(null);
  const [progress, setProgress] = useState([]);
  const [path, setPath] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updatingCourse, setUpdatingCourse] = useState(null);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [progRes, summaryRes, pathRes] = await Promise.all([
        progressApi.getAll(userId),
        progressApi.summary(userId),
        pathApi.get(userId).catch(() => ({ data: null })),
      ]);
      setProgress(progRes.data);
      setSummary(summaryRes.data);
      setPath(pathRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, [userId]);

  const handleStatusChange = async (courseId, status) => {
    setUpdatingCourse(courseId);
    try {
      await progressApi.update(userId, courseId, status);
      await fetchData();
    } catch (err) {
      console.error(err);
    } finally {
      setUpdatingCourse(null);
    }
  };

  if (loading) {
    return (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "50vh", gap: 12 }}>
        <div className="spinner" style={{ width: 28, height: 28, borderWidth: 3 }} />
        <span style={{ color: "var(--text-muted)" }}>Loading dashboard…</span>
      </div>
    );
  }

  if (!summary || summary.total === 0) {
    return (
      <div style={{ textAlign: "center", padding: "80px 20px" }}>
        <div style={{ fontSize: "3rem", marginBottom: 16 }}>🗺️</div>
        <h2 style={{ marginBottom: 8 }}>No Learning Path Yet</h2>
        <p style={{ color: "var(--text-muted)" }}>
          Head to the <strong style={{ color: "var(--text-accent)" }}>Chat</strong> tab and describe your goal to generate a personalized path.
        </p>
      </div>
    );
  }

  // Radar chart data — top skills
  const allSkills = summary.allSkills || [];
  const coveredSkills = new Set(summary.skillsCovered || []);
  const radarData = allSkills.slice(0, 8).map((skill) => ({
    skill: skill.length > 10 ? skill.slice(0, 10) + "…" : skill,
    fullSkill: skill,
    value: coveredSkills.has(skill) ? 100 : 20,
  }));

  // Milestone progress bar data
  const milestoneStats = (path?.milestones || []).map((m, i) => {
    const courses = Array.isArray(m) ? m : m.courses || [];
    const courseIds = courses.map((c) => (c._id || c).toString());
    const progressItems = progress.filter((p) =>
      courseIds.includes((p.courseId?._id || p.courseId)?.toString())
    );
    const done = progressItems.filter((p) => p.status === "completed").length;
    return {
      name: `M${i + 1}`,
      completed: done,
      total: courses.length,
      pct: courses.length > 0 ? Math.round((done / courses.length) * 100) : 0,
    };
  });

  // Next 3 recommended actions
  const nextActions = progress
    .filter((p) => p.status === "not-started")
    .slice(0, 3)
    .map((p) => p.courseId);

  return (
    <div className="animate-fade-in">
      <div style={{ marginBottom: 24 }}>
        <h2 style={{ marginBottom: 4 }}>Learning Dashboard</h2>
        {path?.goalText && (
          <p style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>
            🎯 {path.goalText}
          </p>
        )}
      </div>

      {/* ── Stat Cards ── */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }}>
        {[
          { label: "Total Courses", value: summary.total, icon: "📚" },
          { label: "Completed", value: summary.completed, icon: "✅" },
          { label: "In Progress", value: summary.inProgress, icon: "🔄" },
          { label: "Hours Earned", value: summary.hoursCompleted, icon: "⏱" },
        ].map((stat) => (
          <div key={stat.label} className="card" style={{ textAlign: "center" }}>
            <div style={{ fontSize: "1.75rem", marginBottom: 4 }}>{stat.icon}</div>
            <div className="dashboard-stat-value">{stat.value}</div>
            <div className="dashboard-stat-label">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="dashboard-grid" style={{ marginBottom: 24 }}>
        {/* ── Overall Completion ── */}
        <div className="card-elevated">
          <div style={{ marginBottom: 12 }}>
            <h3 style={{ fontSize: "1rem", marginBottom: 4 }}>Overall Progress</h3>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ color: "var(--text-muted)", fontSize: "0.8rem" }}>
                {summary.completed} / {summary.total} courses completed
              </span>
              <span style={{ color: "var(--text-accent)", fontWeight: 700 }}>
                {summary.completionPct}%
              </span>
            </div>
          </div>
          <div className="progress-bar-track" style={{ height: 10, marginBottom: 20 }}>
            <div className="progress-bar-fill" style={{ width: `${summary.completionPct}%` }} />
          </div>

          <h3 style={{ fontSize: "1rem", marginBottom: 12 }}>Milestone Breakdown</h3>
          {milestoneStats.length > 0 ? (
            <ResponsiveContainer width="100%" height={160}>
              <BarChart data={milestoneStats} barSize={28}>
                <XAxis dataKey="name" tick={{ fill: "#94a3b8", fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis hide domain={[0, 100]} />
                <Tooltip
                  contentStyle={{ background: "#1a2235", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 8, color: "#f1f5f9" }}
                  formatter={(v, _n, props) => [`${props.payload.completed}/${props.payload.total} courses`, "Completed"]}
                />
                <Bar dataKey="pct" radius={[6, 6, 0, 0]}>
                  {milestoneStats.map((entry, i) => (
                    <Cell
                      key={i}
                      fill={entry.pct === 100 ? "#10b981" : entry.pct > 0 ? "#6366f1" : "#1e293b"}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>No milestones data available</p>
          )}
        </div>

        {/* ── Skill Radar ── */}
        <div className="card-elevated">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <h3 style={{ fontSize: "1rem" }}>Skill Coverage</h3>
            <span style={{
              background: "rgba(16,185,129,0.15)",
              color: "#6ee7b7",
              padding: "3px 10px",
              borderRadius: 20,
              fontSize: "0.75rem",
              fontWeight: 700,
            }}>
              {summary.coveragePct}% covered
            </span>
          </div>
          {radarData.length > 0 ? (
            <ResponsiveContainer width="100%" height={220}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="rgba(255,255,255,0.06)" />
                <PolarAngleAxis
                  dataKey="skill"
                  tick={{ fill: "#94a3b8", fontSize: 10 }}
                />
                <Radar
                  dataKey="value"
                  stroke="#6366f1"
                  fill="#6366f1"
                  fillOpacity={0.25}
                  strokeWidth={2}
                />
                <Tooltip
                  contentStyle={{ background: "#1a2235", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 8, color: "#f1f5f9" }}
                  formatter={(_v, _n, props) => [
                    props.payload.value === 100 ? "✅ Covered" : "⬜ Not yet",
                    props.payload.fullSkill,
                  ]}
                />
              </RadarChart>
            </ResponsiveContainer>
          ) : (
            <p style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>Complete courses to see skill coverage</p>
          )}
        </div>
      </div>

      {/* ── Next 3 Recommended Actions ── */}
      {nextActions.length > 0 && (
        <div className="card-elevated" style={{ marginBottom: 24 }}>
          <h3 style={{ fontSize: "1rem", marginBottom: 16 }}>⚡ Next Recommended Actions</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {nextActions.map((course, i) => course && (
              <div key={course._id} style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "12px 16px",
                background: "var(--bg-glass)",
                border: "1px solid var(--border-subtle)",
                borderRadius: "var(--radius-md)",
              }}>
                <div style={{
                  width: 28, height: 28, borderRadius: "50%",
                  background: i === 0 ? "var(--grad-primary)" : "rgba(255,255,255,0.06)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "0.75rem", fontWeight: 700, flexShrink: 0,
                }}>
                  {i + 1}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 600, fontSize: "0.9rem", marginBottom: 2 }}>{course.name}</div>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                    <span className={`badge badge-${course.level}`}>{course.level}</span>
                    <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>⏱ {course.estHours}h</span>
                  </div>
                </div>
                <button
                  className="btn btn-primary btn-sm"
                  onClick={() => handleStatusChange(course._id, "in-progress")}
                  disabled={updatingCourse === course._id}
                >
                  {updatingCourse === course._id ? <div className="spinner" style={{ width: 12, height: 12 }} /> : "Start →"}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Full Progress Table ── */}
      <div className="card-elevated">
        <h3 style={{ fontSize: "1rem", marginBottom: 16 }}>All Courses</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {progress.map((p) => {
            const course = p.courseId;
            if (!course) return null;
            return (
              <div key={p._id} style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "10px 14px",
                background: "var(--bg-glass)",
                border: "1px solid var(--border-subtle)",
                borderRadius: "var(--radius-md)",
              }}>
                <div style={{
                  width: 10, height: 10, borderRadius: "50%",
                  background: STATUS_COLORS[p.status],
                  flexShrink: 0,
                  boxShadow: p.status === "completed" ? "0 0 8px rgba(16,185,129,0.5)" :
                             p.status === "in-progress" ? "0 0 8px rgba(245,158,11,0.5)" : "none",
                }} />
                <span style={{ flex: 1, fontSize: "0.875rem", fontWeight: 500 }}>{course.name}</span>
                <span className={`badge badge-${course.level}`}>{course.level}</span>
                <select
                  value={p.status}
                  onChange={(e) => handleStatusChange(course._id, e.target.value)}
                  disabled={updatingCourse === course._id}
                  style={{
                    background: "var(--bg-surface)",
                    border: "1px solid var(--border-subtle)",
                    borderRadius: "var(--radius-sm)",
                    color: "var(--text-secondary)",
                    padding: "4px 8px",
                    fontSize: "0.75rem",
                    cursor: "pointer",
                    outline: "none",
                  }}
                >
                  {Object.entries(STATUS_LABELS).map(([val, label]) => (
                    <option key={val} value={val}>{label}</option>
                  ))}
                </select>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
