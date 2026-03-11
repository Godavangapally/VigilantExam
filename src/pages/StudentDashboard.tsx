import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

// ─── Icons ────────────────────────────────────────────────────────────────────
const ShieldIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: 20, height: 20 }}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);
const ExamIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: 22, height: 22 }}>
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="16" y1="13" x2="8" y2="13" />
    <line x1="16" y1="17" x2="8" y2="17" />
    <line x1="10" y1="9" x2="8" y2="9" />
  </svg>
);
const ScoreIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: 22, height: 22 }}>
    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
  </svg>
);
const AIIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: 22, height: 22 }}>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 8v4M12 16h.01" />
    <path d="M8 12a4 4 0 0 1 8 0" />
  </svg>
);
const CalendarIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: 16, height: 16 }}>
    <rect x="3" y="4" width="18" height="18" rx="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);
const ClockIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: 14, height: 14 }}>
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);
const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 13, height: 13 }}>
    <polyline points="20 6 9 17 4 12" />
  </svg>
);
const AlertIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: 13, height: 13 }}>
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
    <line x1="12" y1="9" x2="12" y2="13" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);
const PlayIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" stroke="none" style={{ width: 14, height: 14 }}>
    <polygon points="5 3 19 12 5 21 5 3" />
  </svg>
);
const LogoutIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: 16, height: 16 }}>
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    <polyline points="16 17 21 12 16 7" />
    <line x1="21" y1="12" x2="9" y2="12" />
  </svg>
);
const BellIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: 17, height: 17 }}>
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
  </svg>
);

// ─── Background ───────────────────────────────────────────────────────────────
const GridBackground = () => (
  <div style={{ position: "fixed", inset: 0, overflow: "hidden", zIndex: 0 }}>
    <div style={{
      position: "absolute", inset: 0,
      backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px)`,
      backgroundSize: "32px 32px",
    }} />
    <div style={{
      position: "absolute", top: "-20%", left: "-10%", width: "50%", height: "50%",
      borderRadius: "50%",
      background: "radial-gradient(circle, rgba(99,102,241,0.2) 0%, transparent 70%)",
      filter: "blur(50px)",
    }} />
    <div style={{
      position: "absolute", bottom: "-10%", right: "0%", width: "45%", height: "45%",
      borderRadius: "50%",
      background: "radial-gradient(circle, rgba(59,130,246,0.18) 0%, transparent 70%)",
      filter: "blur(50px)",
    }} />
  </div>
);

// ─── Data ─────────────────────────────────────────────────────────────────────
const upcomingExams = [
  { subject: "Advanced Mathematics", date: "Feb 22, 2026", time: "10:00 AM", duration: "2h", status: "upcoming" },
  { subject: "Data Structures", date: "Feb 25, 2026", time: "2:00 PM", duration: "1.5h", status: "upcoming" },
  { subject: "Physics Lab", date: "Mar 1, 2026", time: "11:00 AM", duration: "3h", status: "upcoming" },
];

const recentResults = [
  { subject: "Operating Systems", score: 91, grade: "A", flags: 0, date: "Feb 10" },
  { subject: "Database Management", score: 74, grade: "B", flags: 1, date: "Feb 5" },
  { subject: "Computer Networks", score: 83, grade: "B+", flags: 0, date: "Jan 28" },
  { subject: "Software Engineering", score: 68, grade: "C+", flags: 2, date: "Jan 20" },
];

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
};

// ─── Stat Card ────────────────────────────────────────────────────────────────
function StatCard({ title, value, sub, icon, gradient, glow }: {
  title: string; value: string; sub: string;
  icon: React.ReactNode; gradient: string; glow: string;
}) {
  return (
    <motion.div variants={fadeUp} style={{
      background: "rgba(255,255,255,0.04)",
      border: "1px solid rgba(255,255,255,0.08)",
      borderRadius: 20,
      padding: "28px 24px",
      position: "relative",
      overflow: "hidden",
      transition: "all 0.3s ease",
    }}
    whileHover={{ y: -4, boxShadow: `0 20px 50px ${glow}` }}
    >
      {/* Gradient blob */}
      <div style={{
        position: "absolute", top: -20, right: -20,
        width: 100, height: 100, borderRadius: "50%",
        background: gradient, filter: "blur(30px)", opacity: 0.6,
      }} />
      <div style={{ position: "relative", zIndex: 1 }}>
        <div style={{
          width: 44, height: 44, borderRadius: 12,
          background: "rgba(255,255,255,0.07)",
          border: "1px solid rgba(255,255,255,0.1)",
          display: "flex", alignItems: "center", justifyContent: "center",
          color: "rgba(255,255,255,0.7)", marginBottom: 16,
        }}>
          {icon}
        </div>
        <div style={{ fontSize: 30, fontWeight: 800, color: "white", letterSpacing: "-0.02em", lineHeight: 1 }}>
          {value}
        </div>
        <div style={{ fontSize: 13, fontWeight: 600, color: "rgba(255,255,255,0.6)", marginTop: 6 }}>{title}</div>
        <div style={{ fontSize: 11, color: "rgba(255,255,255,0.25)", marginTop: 3 }}>{sub}</div>
      </div>
    </motion.div>
  );
}

// ─── Mini score bar ───────────────────────────────────────────────────────────
function ScoreBar({ score }: { score: number }) {
  const color = score >= 85 ? "#34d399" : score >= 70 ? "#60a5fa" : "#f87171";
  return (
    <div style={{ flex: 1, height: 4, background: "rgba(255,255,255,0.07)", borderRadius: 4, overflow: "hidden" }}>
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${score}%` }}
        transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
        style={{ height: "100%", background: color, borderRadius: 4 }}
      />
    </div>
  );
}

// ─── Main Dashboard ───────────────────────────────────────────────────────────
export default function StudentDashboard() {
  const navigate = useNavigate();
  const [activeNav, setActiveNav] = useState("dashboard");

  const navItems = [
    { id: "dashboard", label: "Dashboard" },
    { id: "exams", label: "My Exams" },
    { id: "results", label: "Results" },
    { id: "profile", label: "Profile" },
  ];

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0f0c29 0%, #1a1560 40%, #0d1b4b 70%, #0a0a1a 100%)",
      fontFamily: "'Outfit', 'Segoe UI', sans-serif",
      color: "white",
      position: "relative",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=Space+Mono:wght@400;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 4px; }
        .nav-btn {
          background: none; border: none; cursor: pointer;
          font-family: 'Outfit', sans-serif; font-size: 13px; font-weight: 500;
          color: rgba(255,255,255,0.35); padding: 8px 16px; border-radius: 10px;
          transition: all 0.2s ease; letter-spacing: 0.01em;
        }
        .nav-btn.active {
          background: rgba(99,102,241,0.2);
          border: 1px solid rgba(99,102,241,0.35);
          color: rgba(165,180,252,1);
        }
        .nav-btn:hover:not(.active) { color: rgba(255,255,255,0.7); background: rgba(255,255,255,0.05); }
        .exam-row {
          display: flex; align-items: center; gap: 16px;
          padding: 16px 20px; border-radius: 14px;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.06);
          transition: all 0.25s ease; cursor: pointer;
          margin-bottom: 10px;
        }
        .exam-row:hover {
          background: rgba(99,102,241,0.08);
          border-color: rgba(99,102,241,0.2);
          transform: translateX(4px);
        }
        .result-row {
          display: flex; align-items: center; gap: 16px;
          padding: 14px 20px; border-radius: 14px;
          border: 1px solid rgba(255,255,255,0.06);
          margin-bottom: 8px;
          transition: all 0.25s ease;
        }
        .result-row:hover { background: rgba(255,255,255,0.03); }
        .start-btn {
          display: inline-flex; align-items: center; gap: 6px;
          background: linear-gradient(135deg, #4f46e5, #3b82f6);
          border: none; border-radius: 10px;
          color: white; font-family: 'Outfit', sans-serif;
          font-size: 12px; font-weight: 600; padding: 8px 16px;
          cursor: pointer; transition: all 0.3s ease;
          box-shadow: 0 4px 16px rgba(79,70,229,0.3);
          white-space: nowrap;
        }
        .start-btn:hover { box-shadow: 0 6px 24px rgba(79,70,229,0.5); transform: translateY(-1px); }
        .scan-line {
          position: fixed; left: 0; right: 0; height: 1px; z-index: 50;
          background: linear-gradient(90deg, transparent, rgba(99,102,241,0.4), rgba(59,130,246,0.6), rgba(99,102,241,0.4), transparent);
        }
        .icon-circle {
          width: 38px; height: 38px; border-radius: 10px; flex-shrink: 0;
          display: flex; align-items: center; justify-content: center;
        }
      `}</style>

      <GridBackground />

      {/* Scanning line */}
      <motion.div className="scan-line"
        animate={{ top: ["0%", "100%", "0%"] }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
      />

      {/* ── Topbar ── */}
      <div style={{
        position: "sticky", top: 0, zIndex: 40,
        background: "rgba(10,8,30,0.8)",
        borderBottom: "1px solid rgba(255,255,255,0.07)",
        backdropFilter: "blur(20px)",
        padding: "0 32px",
        display: "flex", alignItems: "center", gap: 24, height: 60,
      }}>
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
          <div style={{
            width: 32, height: 32, borderRadius: 9,
            background: "linear-gradient(135deg, rgba(99,102,241,0.5), rgba(59,130,246,0.4))",
            border: "1px solid rgba(99,102,241,0.5)",
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "#a5b4fc",
          }}>
            <ShieldIcon />
          </div>
          <span style={{ fontWeight: 800, fontSize: 15, letterSpacing: "-0.01em" }}>VIGILANTEX</span>
        </div>

        {/* Nav */}
        <nav style={{ display: "flex", gap: 4, flex: 1 }}>
          {navItems.map(n => (
            <button key={n.id} className={`nav-btn ${activeNav === n.id ? "active" : ""}`}
              onClick={() => setActiveNav(n.id)}>
              {n.label}
            </button>
          ))}
        </nav>

        {/* Right */}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {/* Bell */}
          <button style={{
            position: "relative", background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.08)", borderRadius: 10,
            width: 36, height: 36, cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "rgba(255,255,255,0.5)", transition: "all 0.2s",
          }}
          onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.09)"; e.currentTarget.style.color = "rgba(255,255,255,0.9)"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.05)"; e.currentTarget.style.color = "rgba(255,255,255,0.5)"; }}
          >
            <BellIcon />
            <span style={{
              position: "absolute", top: 7, right: 7,
              width: 6, height: 6, borderRadius: "50%",
              background: "#f87171",
            }} />
          </button>

          {/* Avatar */}
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{
              width: 32, height: 32, borderRadius: 10,
              background: "linear-gradient(135deg, rgba(59,130,246,0.4), rgba(99,102,241,0.3))",
              border: "1px solid rgba(99,102,241,0.4)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 13, fontWeight: 700, color: "#93c5fd",
            }}>
              AS
            </div>
            <div>
              <div style={{ fontSize: 12, fontWeight: 600, color: "rgba(255,255,255,0.85)" }}>Alex Singh</div>
              <div style={{ fontSize: 10, color: "rgba(255,255,255,0.3)", fontFamily: "'Space Mono', monospace" }}>CS • Sem 5</div>
            </div>
          </div>

          {/* Logout */}
          <button onClick={() => navigate("/")} style={{
            background: "none", border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 10, color: "rgba(255,255,255,0.3)", cursor: "pointer",
            width: 36, height: 36,
            display: "flex", alignItems: "center", justifyContent: "center",
            transition: "all 0.2s",
          }}
          onMouseEnter={e => { e.currentTarget.style.color = "#f87171"; e.currentTarget.style.borderColor = "rgba(248,113,113,0.3)"; }}
          onMouseLeave={e => { e.currentTarget.style.color = "rgba(255,255,255,0.3)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"; }}
          >
            <LogoutIcon />
          </button>
        </div>
      </div>

      {/* ── Page Content ── */}
      <div style={{ position: "relative", zIndex: 10, padding: "36px 32px", maxWidth: 1100, margin: "0 auto" }}>

        {/* Header */}
        <motion.div variants={stagger} initial="hidden" animate="show">
          <motion.div variants={fadeUp} style={{ marginBottom: 32 }}>
            <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
              <div>
                <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(165,180,252,0.5)", marginBottom: 6 }}>
                  Student Dashboard
                </p>
                <h1 style={{ fontSize: "clamp(24px, 3vw, 34px)", fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.15 }}>
                  Good morning, <span style={{ background: "linear-gradient(90deg, #a5b4fc, #93c5fd)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Alex</span> 👋
                </h1>
                <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 13, marginTop: 4 }}>
                  Thursday, February 19, 2026 · 3 exams coming up
                </p>
              </div>
              <div style={{
                background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.2)",
                borderRadius: 12, padding: "10px 16px", display: "flex", alignItems: "center", gap: 8,
              }}>
                <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#f87171", display: "block", animation: "pulse 2s infinite" }} />
                <span style={{ fontSize: 12, color: "#fca5a5", fontWeight: 600 }}>AI Monitoring Active</span>
              </div>
            </div>
          </motion.div>

          {/* ── Stat Cards ── */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 28 }}>
            <StatCard
              title="Total Exams" value="12" sub="4 completed · 3 upcoming"
              icon={<ExamIcon />}
              gradient="radial-gradient(circle, rgba(59,130,246,0.4), transparent)"
              glow="rgba(59,130,246,0.15)"
            />
            <StatCard
              title="Average Score" value="78%" sub="+3% from last semester"
              icon={<ScoreIcon />}
              gradient="radial-gradient(circle, rgba(52,211,153,0.4), transparent)"
              glow="rgba(52,211,153,0.15)"
            />
            <StatCard
              title="AI Confidence" value="High" sub="Low violation risk"
              icon={<AIIcon />}
              gradient="radial-gradient(circle, rgba(139,92,246,0.4), transparent)"
              glow="rgba(139,92,246,0.15)"
            />
          </div>

          {/* ── Two columns ── */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>

            {/* Upcoming Exams */}
            <motion.div variants={fadeUp} style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: 20, padding: "24px",
            }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
                <div>
                  <h2 style={{ fontSize: 15, fontWeight: 700, color: "white" }}>Upcoming Exams</h2>
                  <p style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", marginTop: 2 }}>Next 30 days</p>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 6, color: "rgba(165,180,252,0.6)" }}>
                  <CalendarIcon />
                  <span style={{ fontSize: 11, fontFamily: "'Space Mono', monospace" }}>Feb 2026</span>
                </div>
              </div>

              {upcomingExams.map((exam, i) => (
                <motion.div key={i} className="exam-row" variants={fadeUp}
                  whileHover={{ x: 4 }}>
                  <div className="icon-circle" style={{ background: "rgba(59,130,246,0.12)", border: "1px solid rgba(59,130,246,0.2)", color: "#60a5fa" }}>
                    <ExamIcon />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: "rgba(255,255,255,0.85)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                      {exam.subject}
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 4 }}>
                      <span style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", display: "flex", alignItems: "center", gap: 4 }}>
                        <CalendarIcon /> {exam.date}
                      </span>
                      <span style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", display: "flex", alignItems: "center", gap: 4 }}>
                        <ClockIcon /> {exam.time} · {exam.duration}
                      </span>
                    </div>
                  </div>
                  <button className="start-btn"><PlayIcon /> Start</button>
                </motion.div>
              ))}
            </motion.div>

            {/* Recent Results */}
            <motion.div variants={fadeUp} style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: 20, padding: "24px",
            }}>
              <div style={{ marginBottom: 20 }}>
                <h2 style={{ fontSize: 15, fontWeight: 700, color: "white" }}>Recent Results</h2>
                <p style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", marginTop: 2 }}>Last 4 exams</p>
              </div>

              {recentResults.map((r, i) => {
                const scoreColor = r.score >= 85 ? "#34d399" : r.score >= 70 ? "#60a5fa" : "#f87171";
                const gradeColor = r.score >= 85 ? "rgba(52,211,153,0.15)" : r.score >= 70 ? "rgba(96,165,250,0.15)" : "rgba(248,113,113,0.15)";
                return (
                  <motion.div key={i} className="result-row" variants={fadeUp}>
                    <div className="icon-circle" style={{ background: gradeColor, border: `1px solid ${scoreColor}30`, color: scoreColor, fontSize: 14, fontWeight: 800 }}>
                      {r.grade}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
                        <span style={{ fontSize: 13, fontWeight: 600, color: "rgba(255,255,255,0.8)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: "65%" }}>
                          {r.subject}
                        </span>
                        <span style={{ fontSize: 13, fontWeight: 700, color: scoreColor, flexShrink: 0 }}>{r.score}%</span>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <ScoreBar score={r.score} />
                        <span style={{ fontSize: 10, color: "rgba(255,255,255,0.2)", flexShrink: 0 }}>{r.date}</span>
                      </div>
                      {r.flags > 0 && (
                        <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 5, color: "#fbbf24", fontSize: 10 }}>
                          <AlertIcon />
                          <span>{r.flags} AI flag{r.flags > 1 ? "s" : ""} detected</span>
                        </div>
                      )}
                      {r.flags === 0 && (
                        <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 5, color: "#34d399", fontSize: 10 }}>
                          <CheckIcon />
                          <span>No violations</span>
                        </div>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>

          </div>
        </motion.div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
      `}</style>
    </div>
  );
}