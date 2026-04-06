import { ArrowRight, BookOpen, Clock, ShieldCheck, Zap } from "lucide-react";

export default function Home() {
  return (
    <main style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      position: "relative",
      overflow: "hidden",
      padding: "5rem 0"
    }}>
      {/* Background gradients */}
      <div style={{ position: "absolute", top: "-20%", left: "-10%", width: "70%", height: "70%", background: "radial-gradient(circle, rgba(79,70,229,0.15) 0%, rgba(11,13,18,0) 70%)", zIndex: -1, mixBlendMode: "screen" }} />
      <div style={{ position: "absolute", bottom: "-20%", right: "-10%", width: "70%", height: "70%", background: "radial-gradient(circle, rgba(165,180,252,0.1) 0%, rgba(11,13,18,0) 70%)", zIndex: -1, mixBlendMode: "screen" }} />

      <div className="container" style={{ textAlign: "center", position: "relative", zIndex: 1 }}>
        <div style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "0.5rem",
          padding: "0.5rem 1rem",
          background: "rgba(255,255,255,0.03)",
          border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: "999px",
          marginBottom: "2rem",
          fontSize: "0.875rem",
          color: "var(--text-muted)",
          fontWeight: 500,
          backdropFilter: "blur(8px)"
        }}>
          <Zap size={16} color="#a5b4fc" fill="#a5b4fc" />
          <span style={{ color: "#e2e8f0" }}>Next-Generation CBT Engine</span>
        </div>

        <h1 className="title">
          Elevate Your Testing<br />
          Experience
        </h1>
        <p className="subtitle">
          Deliver secure, highly-scalable, and deeply engaging computer-based tests with our advanced assessment platform designed for the modern web.
        </p>

        <button className="btn-primary">
          Start Assessment <ArrowRight size={20} />
        </button>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "2rem",
          marginTop: "5rem",
          maxWidth: "1000px",
          marginLeft: "auto",
          marginRight: "auto"
        }}>
          {/* Feature 1 */}
          <div className="glass-panel" style={{ textAlign: "left" }}>
            <div style={{
              background: "rgba(79, 70, 229, 0.1)",
              width: "48px",
              height: "48px",
              borderRadius: "12px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: "1.5rem",
              border: "1px solid rgba(79, 70, 229, 0.2)"
            }}>
              <ShieldCheck size={24} color="#a5b4fc" />
            </div>
            <h3 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "0.75rem", color: "#f8fafc" }}>Bank-Grade Security</h3>
            <p style={{ color: "var(--text-muted)", fontSize: "0.95rem", lineHeight: 1.6 }}>Advanced proctoring, locked-down browsers, and encrypted questions to prevent unauthorized access.</p>
          </div>

          {/* Feature 2 */}
          <div className="glass-panel" style={{ textAlign: "left" }}>
            <div style={{
              background: "rgba(79, 70, 229, 0.1)",
              width: "48px",
              height: "48px",
              borderRadius: "12px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: "1.5rem",
              border: "1px solid rgba(79, 70, 229, 0.2)"
            }}>
              <BookOpen size={24} color="#a5b4fc" />
            </div>
            <h3 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "0.75rem", color: "#f8fafc" }}>Interactive Formats</h3>
            <p style={{ color: "var(--text-muted)", fontSize: "0.95rem", lineHeight: 1.6 }}>From multiple-choice to rich multimedia inputs, evaluate knowledge with modern question designs.</p>
          </div>

          {/* Feature 3 */}
          <div className="glass-panel" style={{ textAlign: "left" }}>
            <div style={{
              background: "rgba(79, 70, 229, 0.1)",
              width: "48px",
              height: "48px",
              borderRadius: "12px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: "1.5rem",
              border: "1px solid rgba(79, 70, 229, 0.2)"
            }}>
              <Clock size={24} color="#a5b4fc" />
            </div>
            <h3 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "0.75rem", color: "#f8fafc" }}>Real-Time Insights</h3>
            <p style={{ color: "var(--text-muted)", fontSize: "0.95rem", lineHeight: 1.6 }}>Instant scoring, comprehensive result dashboards, and detailed performance breakdown analytics.</p>
          </div>
        </div>
      </div>
    </main>
  );
}
