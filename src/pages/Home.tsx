import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

// Inline SVG icons
const ShieldIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);

const StudentIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10">
    <path d="M22 10v6M2 10l10-5 10 5-10 5-10-5z" />
    <path d="M6 12v5c3 3 9 3 12 0v-5" />
  </svg>
);

const TeacherIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10">
    <rect x="2" y="3" width="20" height="14" rx="2" />
    <path d="M8 21h8M12 17v4" />
    <path d="M7 8h4M7 11h2" />
    <circle cx="16" cy="9" r="2" />
    <path d="M14 13h4" />
  </svg>
);

const EyeIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

// Animated grid dots background
const GridBackground = () => (
  <div className="absolute inset-0 overflow-hidden">
    {/* Dot grid */}
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px)`,
        backgroundSize: "32px 32px",
      }}
    />
    {/* Glow orbs */}
    <div
      style={{
        position: "absolute",
        top: "-20%",
        left: "-10%",
        width: "60%",
        height: "60%",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(99,102,241,0.35) 0%, transparent 70%)",
        filter: "blur(40px)",
      }}
    />
    <div
      style={{
        position: "absolute",
        bottom: "-20%",
        right: "-10%",
        width: "55%",
        height: "55%",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(59,130,246,0.3) 0%, transparent 70%)",
        filter: "blur(40px)",
      }}
    />
    <div
      style={{
        position: "absolute",
        top: "40%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        width: "40%",
        height: "40%",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(139,92,246,0.2) 0%, transparent 70%)",
        filter: "blur(60px)",
      }}
    />
  </div>
);

// Floating particles
const Particle = ({ delay, x, y, size }: { delay: number; x: string; y: string; size: number }) => (
  <motion.div
    style={{
      position: "absolute",
      left: x,
      top: y,
      width: size,
      height: size,
      borderRadius: "50%",
      background: "rgba(255,255,255,0.15)",
      border: "1px solid rgba(255,255,255,0.2)",
    }}
    animate={{
      y: [0, -20, 0],
      opacity: [0.3, 0.8, 0.3],
    }}
    transition={{
      duration: 4 + delay,
      repeat: Infinity,
      delay,
      ease: "easeInOut",
    }}
  />
);

const staggerContainer = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
};

export default function Home() {
  const navigate = useNavigate();

  const particles = [
    { delay: 0, x: "8%", y: "15%", size: 6 },
    { delay: 1.2, x: "88%", y: "12%", size: 10 },
    { delay: 0.6, x: "5%", y: "75%", size: 8 },
    { delay: 2, x: "92%", y: "70%", size: 5 },
    { delay: 0.9, x: "50%", y: "8%", size: 7 },
    { delay: 1.5, x: "25%", y: "88%", size: 9 },
    { delay: 0.3, x: "75%", y: "90%", size: 6 },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0f0c29 0%, #1a1560 40%, #0d1b4b 70%, #0a0a1a 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Outfit', 'Segoe UI', sans-serif",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=Space+Mono:wght@400;700&display=swap');

        .portal-card {
          position: relative;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 24px;
          padding: 40px 32px;
          cursor: pointer;
          transition: all 0.4s cubic-bezier(0.22, 1, 0.36, 1);
          overflow: hidden;
          width: 200px;
          text-align: center;
        }
        .portal-card::before {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: 24px;
          opacity: 0;
          transition: opacity 0.4s ease;
          z-index: 0;
        }
        .portal-card.student::before {
          background: linear-gradient(135deg, rgba(59,130,246,0.25), rgba(99,102,241,0.15));
        }
        .portal-card.teacher::before {
          background: linear-gradient(135deg, rgba(139,92,246,0.25), rgba(59,130,246,0.15));
        }
        .portal-card:hover::before {
          opacity: 1;
        }
        .portal-card:hover {
          border-color: rgba(255,255,255,0.25);
          transform: translateY(-6px);
          box-shadow: 0 20px 60px rgba(0,0,0,0.4), 0 0 40px rgba(99,102,241,0.2);
        }
        .portal-card .card-content {
          position: relative;
          z-index: 1;
        }
        .icon-wrapper {
          width: 72px;
          height: 72px;
          border-radius: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 20px;
          transition: transform 0.3s ease;
        }
        .student .icon-wrapper {
          background: linear-gradient(135deg, rgba(59,130,246,0.3), rgba(99,102,241,0.2));
          border: 1px solid rgba(99,102,241,0.4);
          color: #93c5fd;
          box-shadow: 0 0 20px rgba(59,130,246,0.2);
        }
        .teacher .icon-wrapper {
          background: linear-gradient(135deg, rgba(139,92,246,0.3), rgba(168,85,247,0.2));
          border: 1px solid rgba(139,92,246,0.4);
          color: #c4b5fd;
          box-shadow: 0 0 20px rgba(139,92,246,0.2);
        }
        .portal-card:hover .icon-wrapper {
          transform: scale(1.08);
        }
        .enter-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          padding: 8px 16px;
          border-radius: 100px;
          margin-top: 16px;
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
          background: rgba(255,255,255,0.07);
          color: rgba(255,255,255,0.6);
        }
        .portal-card:hover .enter-btn {
          background: rgba(255,255,255,0.12);
          color: rgba(255,255,255,0.9);
          gap: 10px;
        }
        .badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 100px;
          padding: 6px 14px;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.5);
          margin-bottom: 24px;
        }
        .divider {
          width: 60px;
          height: 2px;
          background: linear-gradient(90deg, transparent, rgba(99,102,241,0.6), transparent);
          margin: 20px auto;
          border-radius: 1px;
        }
      `}</style>

      <GridBackground />
      {particles.map((p, i) => (
        <Particle key={i} {...p} />
      ))}

      {/* Scanning line animation */}
      <motion.div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "2px",
          background: "linear-gradient(90deg, transparent, rgba(99,102,241,0.6), rgba(59,130,246,0.8), rgba(99,102,241,0.6), transparent)",
          zIndex: 5,
        }}
        animate={{ top: ["0%", "100%", "0%"] }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      />

      {/* Main content */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="show"
        style={{
          position: "relative",
          zIndex: 10,
          textAlign: "center",
          color: "white",
          maxWidth: "700px",
          padding: "0 24px",
        }}
      >
        {/* Badge */}
        <motion.div variants={fadeUp} style={{ display: "flex", justifyContent: "center" }}>
          <div className="badge">
            <EyeIcon />
            <span>AI-Powered Proctoring</span>
          </div>
        </motion.div>

        {/* Shield Logo */}
        <motion.div
          variants={fadeUp}
          style={{ display: "flex", justifyContent: "center", marginBottom: "16px" }}
        >
          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            style={{
              width: 72,
              height: 72,
              borderRadius: "20px",
              background: "linear-gradient(135deg, rgba(99,102,241,0.4), rgba(59,130,246,0.3))",
              border: "1px solid rgba(99,102,241,0.5)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 0 40px rgba(99,102,241,0.3)",
              color: "#a5b4fc",
            }}
          >
            <ShieldIcon />
          </motion.div>
        </motion.div>

        {/* Title */}
        <motion.div variants={fadeUp}>
          <h1
            style={{
              fontFamily: "'Outfit', sans-serif",
              fontSize: "clamp(48px, 8vw, 80px)",
              fontWeight: 900,
              letterSpacing: "-0.03em",
              lineHeight: 1,
              marginBottom: "4px",
              background: "linear-gradient(135deg, #ffffff 30%, #a5b4fc 60%, #93c5fd 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            VIGILANTEX
          </h1>
        </motion.div>

        {/* Subtitle */}
        <motion.div variants={fadeUp}>
          <p
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: "12px",
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              color: "rgba(165,180,252,0.7)",
              marginBottom: "8px",
            }}
          >
            Smart Exam Monitoring System
          </p>
        </motion.div>

        {/* Tagline */}
        <motion.div variants={fadeUp}>
          <p
            style={{
              fontSize: "15px",
              color: "rgba(255,255,255,0.4)",
              fontWeight: 300,
              marginBottom: "16px",
            }}
          >
            Integrity. Intelligence. Insight.
          </p>
        </motion.div>

        <motion.div variants={fadeUp}>
          <div className="divider" />
        </motion.div>

        {/* Welcome text */}
        <motion.div variants={fadeUp}>
          <p
            style={{
              fontSize: "16px",
              color: "rgba(255,255,255,0.55)",
              fontWeight: 400,
              marginBottom: "40px",
              lineHeight: 1.6,
            }}
          >
            Welcome. Select your portal to continue.
          </p>
        </motion.div>

        {/* Portal Cards */}
        <motion.div
          variants={fadeUp}
          style={{
            display: "flex",
            gap: "24px",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          {/* Student Card */}
          <motion.div
            className="portal-card student"
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate("/student-login")}
          >
            <div className="card-content">
              <div className="icon-wrapper">
                <StudentIcon />
              </div>
              <div
                style={{
                  fontSize: "18px",
                  fontWeight: 700,
                  color: "white",
                  marginBottom: "6px",
                  letterSpacing: "-0.01em",
                }}
              >
                Student
              </div>
              <div
                style={{
                  fontSize: "12px",
                  color: "rgba(255,255,255,0.4)",
                  fontWeight: 400,
                  lineHeight: 1.5,
                }}
              >
                Access your exam portal and sessions
              </div>
              <button className="enter-btn">
                Enter <ArrowIcon />
              </button>
            </div>
          </motion.div>

          {/* Teacher Card */}
          <motion.div
            className="portal-card teacher"
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate("/teacher-login")}
          >
            <div className="card-content">
              <div className="icon-wrapper">
                <TeacherIcon />
              </div>
              <div
                style={{
                  fontSize: "18px",
                  fontWeight: 700,
                  color: "white",
                  marginBottom: "6px",
                  letterSpacing: "-0.01em",
                }}
              >
                Teacher
              </div>
              <div
                style={{
                  fontSize: "12px",
                  color: "rgba(255,255,255,0.4)",
                  fontWeight: 400,
                  lineHeight: 1.5,
                }}
              >
                Manage exams and monitor students
              </div>
              <button className="enter-btn">
                Enter <ArrowIcon />
              </button>
            </div>
          </motion.div>
        </motion.div>

        {/* Footer note */}
        <motion.div variants={fadeUp}>
          <p
            style={{
              marginTop: "40px",
              fontSize: "11px",
              color: "rgba(255,255,255,0.2)",
              letterSpacing: "0.1em",
              fontFamily: "'Space Mono', monospace",
            }}
          >
            SECURED BY AI · END-TO-END MONITORED
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
