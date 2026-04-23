"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuthStore } from "@/store/authStore";
import { Bot, Mail, Lock, User, Loader2, AlertCircle } from "lucide-react";

const C = {
  navy:        "#0A192F",
  navyLight:   "#112240",
  navyLighter: "#1D3461",
  cyan:        "#64FFDA",
  slatePro:    "#8892B0",
  slateLight:  "#CCD6F6",
};

export default function RegisterPage() {
  const [name,     setName]     = useState("");
  const [email,    setEmail]    = useState("");
  const [password, setPassword] = useState("");
  const [confirm,  setConfirm]  = useState("");
  const [formError, setFormError] = useState("");

  const { register, isLoading, error, clearError } = useAuthStore();
  const router = useRouter();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    clearError();
    setFormError("");

    if (password !== confirm) {
      setFormError("Passwords do not match");
      return;
    }
    if (password.length < 8) {
      setFormError("Password must be at least 8 characters");
      return;
    }

    try {
      await register(name, email, password);
      router.replace("/chat");
    } catch {}
  };

  const displayError = formError || error;

  const inputStyle = {
    width:           "100%",
    padding:         "11px 12px 11px 38px",
    backgroundColor: C.navy,
    border:          `1px solid ${C.navyLighter}`,
    borderRadius:    "8px",
    color:           C.slateLight,
    fontSize:        "14px",
    outline:         "none",
    boxSizing:       "border-box" as const,
  };

  return (
    <div style={{ minHeight: "100vh", backgroundColor: C.navy, display: "flex", alignItems: "center", justifyContent: "center", padding: "24px" }}>
      <div style={{ width: "100%", maxWidth: "400px" }}>

        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <div style={{ width: "56px", height: "56px", borderRadius: "16px", backgroundColor: C.cyan, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
            <Bot size={28} color={C.navy} />
          </div>
          <h1 style={{ color: C.slateLight, fontSize: "24px", fontWeight: 600, marginBottom: "6px" }}>
            Create your account
          </h1>
          <p style={{ color: C.slatePro, fontSize: "14px" }}>
            Join Pro4 Automation AI today
          </p>
        </div>

        {/* Card */}
        <div style={{ backgroundColor: C.navyLight, borderRadius: "16px", border: `1px solid ${C.navyLighter}`, padding: "32px" }}>

          {/* Error */}
          {displayError && (
            <div style={{ display: "flex", alignItems: "center", gap: "8px", padding: "12px", borderRadius: "8px", backgroundColor: "rgba(127,29,29,0.4)", border: "1px solid #7f1d1d", marginBottom: "20px" }}>
              <AlertCircle size={15} color="#fca5a5" />
              <span style={{ color: "#fca5a5", fontSize: "13px" }}>{displayError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit}>

            {/* Name */}
            <div style={{ marginBottom: "16px" }}>
              <label style={{ display: "block", color: C.slatePro, fontSize: "12px", fontWeight: 500, marginBottom: "8px", letterSpacing: "0.05em" }}>FULL NAME</label>
              <div style={{ position: "relative" }}>
                <User size={15} color={C.slatePro} style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)" }} />
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} required placeholder="Alex Johnson" style={inputStyle}
                  onFocus={(e) => e.target.style.borderColor = C.cyan}
                  onBlur={(e)  => e.target.style.borderColor = C.navyLighter} />
              </div>
            </div>

            {/* Email */}
            <div style={{ marginBottom: "16px" }}>
              <label style={{ display: "block", color: C.slatePro, fontSize: "12px", fontWeight: 500, marginBottom: "8px", letterSpacing: "0.05em" }}>EMAIL</label>
              <div style={{ position: "relative" }}>
                <Mail size={15} color={C.slatePro} style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)" }} />
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="you@example.com" style={inputStyle}
                  onFocus={(e) => e.target.style.borderColor = C.cyan}
                  onBlur={(e)  => e.target.style.borderColor = C.navyLighter} />
              </div>
            </div>

            {/* Password */}
            <div style={{ marginBottom: "16px" }}>
              <label style={{ display: "block", color: C.slatePro, fontSize: "12px", fontWeight: 500, marginBottom: "8px", letterSpacing: "0.05em" }}>PASSWORD</label>
              <div style={{ position: "relative" }}>
                <Lock size={15} color={C.slatePro} style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)" }} />
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required placeholder="Min. 8 characters" style={inputStyle}
                  onFocus={(e) => e.target.style.borderColor = C.cyan}
                  onBlur={(e)  => e.target.style.borderColor = C.navyLighter} />
              </div>
            </div>

            {/* Confirm Password */}
            <div style={{ marginBottom: "24px" }}>
              <label style={{ display: "block", color: C.slatePro, fontSize: "12px", fontWeight: 500, marginBottom: "8px", letterSpacing: "0.05em" }}>CONFIRM PASSWORD</label>
              <div style={{ position: "relative" }}>
                <Lock size={15} color={C.slatePro} style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)" }} />
                <input type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} required placeholder="••••••••" style={inputStyle}
                  onFocus={(e) => e.target.style.borderColor = C.cyan}
                  onBlur={(e)  => e.target.style.borderColor = C.navyLighter} />
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading}
              style={{ width: "100%", padding: "12px", backgroundColor: C.cyan, border: "none", borderRadius: "8px", color: C.navy, fontSize: "14px", fontWeight: 600, cursor: isLoading ? "not-allowed" : "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", opacity: isLoading ? 0.7 : 1 }}
            >
              {isLoading ? (
                <>
                  <Loader2 size={16} style={{ animation: "spin 0.8s linear infinite" }} />
                  Creating account...
                </>
              ) : "Create Account"}
            </button>
          </form>

          <p style={{ textAlign: "center", color: C.slatePro, fontSize: "13px", marginTop: "20px" }}>
            Already have an account?{" "}
            <Link href="/login" style={{ color: C.cyan, textDecoration: "none", fontWeight: 500 }}>
              Sign in
            </Link>
          </p>
        </div>
      </div>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}