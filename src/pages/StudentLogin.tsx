import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

// Icons
const ShieldIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);

const StudentIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: 28, height: 28 }}>
    <path d="M22 10v6M2 10l10-5 10 5-10 5-10-5z" />
    <path d="M6 12v5c3 3 9 3 12 0v-5" />
  </svg>
);

const MailIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: 16, height: 16 }}>
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="M2 7l10 7 10-7" />
  </svg>
);

const LockIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: 16, height: 16 }}>
    <rect x="3" y="11" width="18" height="11" rx="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
);

const EyeIcon = ({ show }: { show: boolean }) =>
  show ? (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: 16, height: 16 }}>
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: 16, height: 16 }}>
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  );

const AlertIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: 14, height: 14 }}>
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="8" x2="12" y2="12" />
    <line x1="12" y1="16" x2="12.01" y2="16" />
  </svg>
);

const ArrowLeftIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 14, height: 14 }}>
    <path d="M19 12H5M12 19l-7-7 7-7" />
  </svg>
);

const GridBackground = () => (
  <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
    <div style={{
      position: "absolute", inset: 0,
      backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.07) 1px, transparent 1px)`,
      backgroundSize: "32px 32px",
    }} />
    <div style={{
      position: "absolute", top: "-20%", left: "-10%",
      width: "60%", height: "60%", borderRadius: "50%",
      background: "radial-gradient(circle, rgba(99,102,241,0.3) 0%, transparent 70%)",
      filter: "blur(40px)",
    }} />
    <div style={{
      position: "absolute", bottom: "-20%", right: "-10%",
      width: "55%", height: "55%", borderRadius: "50%",
      background: "radial-gradient(circle, rgba(59,130,246,0.25) 0%, transparent 70%)",
      filter: "blur(40px)",
    }} />
  </div>
);

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }
  }),
};

export default function StudentLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleLogin = async () => {
    setError("");
    if (!email.endsWith("@college.edu")) {
      setError("Please use your official college email address.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 900));
    setLoading(false);
    navigate("/student");
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0f0c29 0%, #1a1560 40%, #0d1b4b 70%, #0a0a1a 100%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "'Outfit', 'Segoe UI', sans-serif",
      position: "relative",
      overflow: "hidden",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=Space+Mono:wght@400;700&display=swap');

        .input-wrapper {
          position: relative;
          margin-bottom: 16px;
        }
        .input-icon {
          position: absolute;
          left: 16px;
          top: 50%;
          transform: translateY(-50%);
          color: rgba(165,180,252,0.5);
          pointer-events: none;
          transition: color 0.2s ease;
          z-index: 1;
        }
        .input-field {
          width: 100%;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 14px;
          padding: 14px 16px 14px 44px;
          color: white;
          font-size: 14px;
          font-family: 'Outfit', sans-serif;
          font-weight: 400;
          outline: none;
          transition: all 0.25s ease;
          box-sizing: border-box;
        }
        .input-field::placeholder { color: rgba(255,255,255,0.25); }
        .input-field:focus {
          background: rgba(99,102,241,0.1);
          border-color: rgba(99,102,241,0.6);
          box-shadow: 0 0 0 3px rgba(99,102,241,0.12), 0 0 20px rgba(99,102,241,0.1);
        }
        .input-field.has-error {
          border-color: rgba(239,68,68,0.6);
          background: rgba(239,68,68,0.06);
        }
        .input-field.has-error:focus {
          box-shadow: 0 0 0 3px rgba(239,68,68,0.12);
        }
        .input-wrapper:focus-within .input-icon {
          color: rgba(165,180,252,0.9);
        }
        .eye-btn {
          position: absolute;
          right: 14px;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          cursor: pointer;
          color: rgba(255,255,255,0.3);
          transition: color 0.2s ease;
          display: flex;
          align-items: center;
          padding: 4px;
        }
        .eye-btn:hover { color: rgba(255,255,255,0.7); }
        .login-btn {
          width: 100%;
          padding: 14px;
          border: none;
          border-radius: 14px;
          font-family: 'Outfit', sans-serif;
          font-size: 15px;
          font-weight: 600;
          letter-spacing: 0.02em;
          cursor: pointer;
          position: relative;
          overflow: hidden;
          transition: all 0.3s ease;
          background: linear-gradient(135deg, #4f46e5, #3b82f6);
          color: white;
          box-shadow: 0 4px 24px rgba(79,70,229,0.35);
        }
        .login-btn:hover:not(:disabled) {
          box-shadow: 0 6px 32px rgba(79,70,229,0.5);
          transform: translateY(-1px);
        }
        .login-btn:active:not(:disabled) { transform: translateY(0); }
        .login-btn:disabled { opacity: 0.7; cursor: not-allowed; }
        .back-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: none;
          border: none;
          color: rgba(255,255,255,0.3);
          font-family: 'Outfit', sans-serif;
          font-size: 12px;
          font-weight: 500;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          cursor: pointer;
          padding: 0;
          transition: color 0.2s ease;
          margin-bottom: 24px;
        }
        .back-btn:hover { color: rgba(255,255,255,0.7); }
        .spinner {
          width: 16px;
          height: 16px;
          border: 2px solid rgba(255,255,255,0.3);
          border-top-color: white;
          border-radius: 50%;
          animation: spin 0.7s linear infinite;
          display: inline-block;
          vertical-align: middle;
          margin-right: 8px;
        }
        @keyframes spin { to { transform: rotate(360deg); } }
        .scan-line {
          position: absolute;
          left: 0; right: 0;
          height: 2px;
          background: linear-gradient(90deg, transparent, rgba(99,102,241,0.6), rgba(59,130,246,0.8), rgba(99,102,241,0.6), transparent);
        }
      `}</style>

      <GridBackground />

      {/* Scanning line */}
      <motion.div
        className="scan-line"
        animate={{ top: ["0%", "100%", "0%"] }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        style={{ position: "absolute", zIndex: 5 }}
      />

      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
        style={{
          position: "relative",
          zIndex: 10,
          width: "100%",
          maxWidth: 420,
          padding: "0 20px",
        }}
      >
        {/* Card */}
        <div style={{
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: 28,
          padding: "40px 36px",
          backdropFilter: "blur(24px)",
          boxShadow: "0 32px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.05) inset",
        }}>

          {/* Back button */}
          <motion.button custom={0} variants={fadeUp} initial="hidden" animate="show" className="back-btn" onClick={() => navigate("/")}>
            <ArrowLeftIcon /> Back to home
          </motion.button>

          {/* Header */}
          <motion.div custom={1} variants={fadeUp} initial="hidden" animate="show" style={{ textAlign: "center", marginBottom: 32 }}>
            {/* Icon badge */}
            <div style={{
              width: 64, height: 64, borderRadius: 18,
              background: "linear-gradient(135deg, rgba(59,130,246,0.3), rgba(99,102,241,0.2))",
              border: "1px solid rgba(99,102,241,0.4)",
              display: "flex", alignItems: "center", justifyContent: "center",
              margin: "0 auto 20px",
              color: "#93c5fd",
              boxShadow: "0 0 30px rgba(59,130,246,0.2)",
            }}>
              <StudentIcon />
            </div>

            <div style={{
              display: "inline-flex", alignItems: "center", gap: 6,
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 100, padding: "4px 12px",
              marginBottom: 14,
            }}>
              <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(165,180,252,0.6)" }}>
                Student Portal
              </span>
            </div>

            <h1 style={{
              fontFamily: "'Outfit', sans-serif",
              fontSize: 26, fontWeight: 800,
              letterSpacing: "-0.02em",
              color: "white",
              margin: 0,
              lineHeight: 1.2,
            }}>
              Welcome back
            </h1>
            <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 13, marginTop: 6, fontWeight: 400 }}>
              Sign in with your college credentials
            </p>
          </motion.div>

          {/* Form */}
          <motion.div custom={2} variants={fadeUp} initial="hidden" animate="show">
            <div className="input-wrapper">
              <span className="input-icon"><MailIcon /></span>
              <input
                type="email"
                placeholder="you@college.edu"
                className={`input-field${error ? " has-error" : ""}`}
                value={email}
                onChange={(e) => { setEmail(e.target.value); setError(""); }}
                onFocus={() => setFocusedField("email")}
                onBlur={() => setFocusedField(null)}
                onKeyDown={(e) => e.key === "Enter" && handleLogin()}
              />
            </div>
          </motion.div>

          <motion.div custom={3} variants={fadeUp} initial="hidden" animate="show">
            <div className="input-wrapper">
              <span className="input-icon"><LockIcon /></span>
              <input
                type={showPass ? "text" : "password"}
                placeholder="Password"
                className={`input-field${error ? " has-error" : ""}`}
                style={{ paddingRight: 44 }}
                value={password}
                onChange={(e) => { setPassword(e.target.value); setError(""); }}
                onFocus={() => setFocusedField("password")}
                onBlur={() => setFocusedField(null)}
                onKeyDown={(e) => e.key === "Enter" && handleLogin()}
              />
              <button className="eye-btn" onClick={() => setShowPass(!showPass)} tabIndex={-1}>
                <EyeIcon show={showPass} />
              </button>
            </div>
          </motion.div>

          {/* Error */}
          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -6, height: 0 }}
                animate={{ opacity: 1, y: 0, height: "auto" }}
                exit={{ opacity: 0, y: -6, height: 0 }}
                transition={{ duration: 0.25 }}
                style={{
                  display: "flex", alignItems: "center", gap: 8,
                  background: "rgba(239,68,68,0.1)",
                  border: "1px solid rgba(239,68,68,0.25)",
                  borderRadius: 10, padding: "10px 14px",
                  marginBottom: 16, color: "#fca5a5",
                  fontSize: 12, fontWeight: 500,
                }}
              >
                <AlertIcon />
                {error}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Forgot password */}
          <motion.div custom={4} variants={fadeUp} initial="hidden" animate="show" style={{ textAlign: "right", marginBottom: 20, marginTop: -4 }}>
            <button style={{
              background: "none", border: "none", cursor: "pointer",
              color: "rgba(165,180,252,0.6)", fontSize: 12, fontFamily: "'Outfit', sans-serif",
              fontWeight: 500, transition: "color 0.2s",
            }}
            onMouseEnter={e => (e.currentTarget.style.color = "rgba(165,180,252,1)")}
            onMouseLeave={e => (e.currentTarget.style.color = "rgba(165,180,252,0.6)")}
            >
              Forgot password?
            </button>
          </motion.div>

          {/* Login button */}
          <motion.div custom={5} variants={fadeUp} initial="hidden" animate="show">
            <motion.button
              className="login-btn"
              onClick={handleLogin}
              disabled={loading}
              whileTap={{ scale: 0.98 }}
            >
              {loading ? (
                <><span className="spinner" /> Authenticating...</>
              ) : (
                "Sign In"
              )}
            </motion.button>
          </motion.div>

          {/* Divider */}
          <motion.div custom={6} variants={fadeUp} initial="hidden" animate="show" style={{
            display: "flex", alignItems: "center", gap: 12, margin: "24px 0",
          }}>
            <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.08)" }} />
            <span style={{ fontSize: 11, color: "rgba(255,255,255,0.2)", fontFamily: "'Space Mono', monospace", letterSpacing: "0.1em" }}>OR</span>
            <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.08)" }} />
          </motion.div>

          {/* Teacher login link */}
          <motion.div custom={7} variants={fadeUp} initial="hidden" animate="show" style={{ textAlign: "center" }}>
            <span style={{ fontSize: 13, color: "rgba(255,255,255,0.3)" }}>Are you a teacher? </span>
            <button
              onClick={() => navigate("/teacher-login")}
              style={{
                background: "none", border: "none", cursor: "pointer",
                color: "rgba(165,180,252,0.8)", fontSize: 13, fontFamily: "'Outfit', sans-serif",
                fontWeight: 600, transition: "color 0.2s",
              }}
              onMouseEnter={e => (e.currentTarget.style.color = "rgba(165,180,252,1)")}
              onMouseLeave={e => (e.currentTarget.style.color = "rgba(165,180,252,0.8)")}
            >
              Teacher Portal →
            </button>
          </motion.div>

        </div>

        {/* Bottom security note */}
        <motion.p
          custom={8} variants={fadeUp} initial="hidden" animate="show"
          style={{
            textAlign: "center", marginTop: 20,
            fontSize: 11, color: "rgba(255,255,255,0.15)",
            fontFamily: "'Space Mono', monospace", letterSpacing: "0.1em",
          }}
        >
          🔒 &nbsp;SECURED · AI MONITORED SESSION
        </motion.p>
      </motion.div>
    </div>
  );
}