"use client";

import { LogIn, ArrowRight } from "lucide-react";
import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    
    // Example placeholder login
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    
    if (error) {
      setError(error.message);
    } else {
      // Typically redirect to dashboard
      window.location.href = "/dashboard";
    }
    
    setLoading(false);
  };

  return (
    <main style={{ 
      minHeight: "100vh", 
      display: "flex", 
      alignItems: "center", 
      justifyContent: "center", 
      position: "relative", 
      overflow: "hidden",
      padding: "2rem" 
    }}>
      {/* Background gradients for aesthetic flair */}
      <div style={{ position: "absolute", top: "-20%", left: "-10%", width: "70%", height: "70%", background: "radial-gradient(circle, rgba(79,70,229,0.15) 0%, rgba(11,13,18,0) 70%)", zIndex: -1, mixBlendMode: "screen" }} />
      <div style={{ position: "absolute", bottom: "-20%", right: "-10%", width: "70%", height: "70%", background: "radial-gradient(circle, rgba(165,180,252,0.1) 0%, rgba(11,13,18,0) 70%)", zIndex: -1, mixBlendMode: "screen" }} />

      <div className="glass-panel" style={{ width: "100%", maxWidth: "420px" }}>
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <div style={{ 
            background: "rgba(79, 70, 229, 0.1)", 
            width: "56px", 
            height: "56px", 
            borderRadius: "16px", 
            display: "inline-flex", 
            alignItems: "center", 
            justifyContent: "center", 
            marginBottom: "1rem",
            border: "1px solid rgba(79, 70, 229, 0.2)"
          }}>
            <LogIn size={28} color="#a5b4fc" />
          </div>
          <h1 style={{ fontSize: "2rem", fontWeight: 800, color: "#f8fafc", marginBottom: "0.5rem" }}>Welcome Back</h1>
          <p style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>Enter your credentials to access the platform.</p>
        </div>

        <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
          {error && (
            <div style={{ padding: "0.75rem", background: "rgba(239, 68, 68, 0.1)", border: "1px solid rgba(239, 68, 68, 0.3)", borderRadius: "8px", color: "#fca5a5", fontSize: "0.875rem", textAlign: "center" }}>
              {error}
            </div>
          )}

          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            <label htmlFor="email" style={{ fontSize: "0.875rem", fontWeight: 500, color: "#e2e8f0" }}>Email Address</label>
            <input 
              id="email" 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@example.com"
              required
              style={{
                width: "100%",
                padding: "0.875rem 1rem",
                background: "rgba(255, 255, 255, 0.03)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                borderRadius: "10px",
                color: "#fff",
                fontSize: "1rem",
                transition: "all var(--transition-fast)",
                outline: "none"
              }}
              onFocus={(e) => e.target.style.borderColor = "var(--primary)"}
              onBlur={(e) => e.target.style.borderColor = "rgba(255, 255, 255, 0.1)"}
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            <label htmlFor="password" style={{ fontSize: "0.875rem", fontWeight: 500, color: "#e2e8f0" }}>Password</label>
            <input 
              id="password" 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              style={{
                width: "100%",
                padding: "0.875rem 1rem",
                background: "rgba(255, 255, 255, 0.03)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                borderRadius: "10px",
                color: "#fff",
                fontSize: "1rem",
                transition: "all var(--transition-fast)",
                outline: "none"
              }}
              onFocus={(e) => e.target.style.borderColor = "var(--primary)"}
              onBlur={(e) => e.target.style.borderColor = "rgba(255, 255, 255, 0.1)"}
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            style={{
              backgroundColor: "var(--primary)",
              color: "#fff",
              padding: "0.875rem",
              borderRadius: "10px",
              fontWeight: 600,
              fontSize: "1rem",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              boxShadow: "0 4px 14px 0 rgba(79, 70, 229, 0.39)",
              cursor: loading ? "not-allowed" : "pointer",
              transition: "all var(--transition-fast)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "0.5rem",
              marginTop: "0.5rem",
              opacity: loading ? 0.7 : 1
            }}
            onMouseEnter={(e) => {
              if (!loading) {
                e.currentTarget.style.backgroundColor = "var(--primary-hover)";
                e.currentTarget.style.transform = "translateY(-1px)";
              }
            }}
            onMouseLeave={(e) => {
              if (!loading) {
                e.currentTarget.style.backgroundColor = "var(--primary)";
                e.currentTarget.style.transform = "none";
              }
            }}
          >
            {loading ? "Signing in..." : (
              <>Sign In <ArrowRight size={18} /></>
            )}
          </button>
        </form>

        <div style={{ marginTop: "2rem", textAlign: "center", fontSize: "0.875rem", color: "var(--text-muted)" }}>
          Don&apos;t have an account? <span style={{ color: "var(--primary)", cursor: "pointer", fontWeight: 500 }}>Contact Administrator</span>
        </div>
      </div>
    </main>
  );
}
