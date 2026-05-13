// src/components/SignupPage.js
// Hasta-Kala — artisan-styled Registration Page

import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./AuthPage.css";

// ── Inline Rangoli Mandala ─────────────────────────────────
function AuthMandala() {
  return (
    <svg width="22" height="22" viewBox="0 0 90 90" fill="none" aria-hidden="true">
      <g transform="translate(45,45)">
        {[0,45,90,135,180,225,270,315].map((deg, i) => (
          <ellipse key={i} cx="0" cy="0" rx="4" ry="20"
            fill={i % 2 === 0 ? "#E8821A" : "#C9942B"} opacity="0.55"
            transform={`rotate(${deg})`} />
        ))}
        {[22.5,67.5,112.5,157.5,202.5,247.5,292.5,337.5].map((deg, i) => (
          <ellipse key={i} cx="0" cy="0" rx="3" ry="13"
            fill={i % 2 === 0 ? "#C9942B" : "#E8821A"} opacity="0.7"
            transform={`rotate(${deg})`} />
        ))}
        {[0,90,180,270].map((deg, i) => (
          <polygon key={i} points="0,-8 3,-3 0,-1 -3,-3"
            fill="#C1432A" opacity="0.8" transform={`rotate(${deg})`} />
        ))}
        <circle r="7" fill="#E8821A" opacity="0.9" />
        <circle r="4" fill="#C9942B" />
        <circle r="2" fill="#FDF6E3" />
      </g>
    </svg>
  );
}

// ── Password strength indicator ────────────────────────────
function PasswordStrength({ password }) {
  if (!password) return null;
  let score = 0;
  if (password.length >= 6)                score++;
  if (password.length >= 10)               score++;
  if (/[A-Z]/.test(password))             score++;
  if (/[0-9]/.test(password))             score++;
  if (/[^A-Za-z0-9]/.test(password))      score++;

  const label  = ["Weak", "Fair", "Good", "Strong", "Very Strong"][score - 1] || "Too short";
  const colors = ["#C1432A", "#C9942B", "#C9942B", "#2A7A4C", "#1A6B5E"];
  const widths  = ["20%", "40%", "60%", "80%", "100%"];

  return (
    <div style={{ marginTop: "0.35rem" }}>
      <div style={{
        height: "3px", borderRadius: "99px",
        background: "var(--border)", overflow: "hidden"
      }}>
        <div style={{
          height: "100%",
          width: widths[score - 1] || "10%",
          background: colors[score - 1] || "var(--border-dark)",
          borderRadius: "99px",
          transition: "width 0.3s, background 0.3s"
        }} />
      </div>
      <span style={{
        fontSize: "0.7rem", color: colors[score - 1] || "var(--muted-lt)",
        fontFamily: "'DM Sans', sans-serif", fontWeight: 600,
        marginTop: "0.2rem", display: "block"
      }}>{label}</span>
    </div>
  );
}

export default function SignupPage() {
  const { register } = useAuth();
  const navigate     = useNavigate();

  const [form,     setForm]     = useState({ name: "", email: "", password: "", confirm: "" });
  const [errors,   setErrors]   = useState({});
  const [apiError, setApiError] = useState("");
  const [loading,  setLoading]  = useState(false);
  const [showPass, setShowPass] = useState(false);

  // ── Validation ─────────────────────────────────────────
  function validate() {
    const e = {};
    if (!form.name.trim())                        e.name     = "Full name is required";
    if (!form.email.trim())                       e.email    = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email))    e.email    = "Enter a valid email";
    if (!form.password)                           e.password = "Password is required";
    else if (form.password.length < 6)            e.password = "Must be at least 6 characters";
    if (!form.confirm)                            e.confirm  = "Please confirm your password";
    else if (form.confirm !== form.password)      e.confirm  = "Passwords do not match";
    return e;
  }

  // ── Submit ──────────────────────────────────────────────
  async function handleSubmit(e) {
    e.preventDefault();
    setApiError("");
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);
    try {
      await register(form.name.trim(), form.email.trim().toLowerCase(), form.password);
      navigate("/", { replace: true });
    } catch (err) {
      setApiError(err.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleChange(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) setErrors((e) => { const n = { ...e }; delete n[field]; return n; });
  }

  return (
    <div className="auth-shell" role="main">
      {/* Brand */}
      <div className="auth-brand">
        <div className="auth-brand-icon" aria-hidden="true">🏺</div>
        <div className="auth-brand-name">Hasta-Kala</div>
        <div className="auth-brand-hindi">हस्तकला — Handcraft Management</div>
      </div>

      {/* Card */}
      <div className="auth-card" role="region" aria-label="Registration form">
        <h1 className="auth-heading">Create account</h1>
        <p className="auth-subheading">Join Hasta-Kala to manage your craft shop</p>

        {/* Artisan divider */}
        <div className="auth-divider">
          <span className="auth-divider-motif">❧</span>
        </div>

        {/* API error banner */}
        {apiError && (
          <div className="auth-error-banner" role="alert" aria-live="polite">
            <span aria-hidden="true">⚠️</span>
            <span>{apiError}</span>
          </div>
        )}

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          {/* Full Name */}
          <div className="auth-field">
            <label className="auth-label" htmlFor="signup-name">Full name</label>
            <input
              id="signup-name"
              type="text"
              className={`auth-input${errors.name ? " error" : ""}`}
              placeholder="Your name"
              value={form.name}
              onChange={(e) => handleChange("name", e.target.value)}
              autoComplete="name"
              disabled={loading}
            />
            {errors.name && (
              <span className="auth-field-error" role="alert">
                <span aria-hidden="true">✕</span>{errors.name}
              </span>
            )}
          </div>

          {/* Email */}
          <div className="auth-field">
            <label className="auth-label" htmlFor="signup-email">Email address</label>
            <input
              id="signup-email"
              type="email"
              className={`auth-input${errors.email ? " error" : ""}`}
              placeholder="you@example.com"
              value={form.email}
              onChange={(e) => handleChange("email", e.target.value)}
              autoComplete="email"
              autoCapitalize="none"
              spellCheck={false}
              disabled={loading}
            />
            {errors.email && (
              <span className="auth-field-error" role="alert">
                <span aria-hidden="true">✕</span>{errors.email}
              </span>
            )}
          </div>

          {/* Password */}
          <div className="auth-field">
            <label className="auth-label" htmlFor="signup-password">Password</label>
            <div className="auth-input-wrap">
              <input
                id="signup-password"
                type={showPass ? "text" : "password"}
                className={`auth-input${errors.password ? " error" : ""}`}
                placeholder="At least 6 characters"
                value={form.password}
                onChange={(e) => handleChange("password", e.target.value)}
                autoComplete="new-password"
                disabled={loading}
                style={{ paddingRight: "2.6rem" }}
              />
              <button
                type="button"
                className="auth-eye-btn"
                onClick={() => setShowPass((s) => !s)}
                aria-label={showPass ? "Hide password" : "Show password"}
                tabIndex={-1}
              >
                {showPass ? "🙈" : "👁️"}
              </button>
            </div>
            <PasswordStrength password={form.password} />
            {errors.password && (
              <span className="auth-field-error" role="alert">
                <span aria-hidden="true">✕</span>{errors.password}
              </span>
            )}
          </div>

          {/* Confirm Password */}
          <div className="auth-field">
            <label className="auth-label" htmlFor="signup-confirm">Confirm password</label>
            <input
              id="signup-confirm"
              type="password"
              className={`auth-input${errors.confirm ? " error" : ""}`}
              placeholder="Repeat your password"
              value={form.confirm}
              onChange={(e) => handleChange("confirm", e.target.value)}
              autoComplete="new-password"
              disabled={loading}
            />
            {errors.confirm && (
              <span className="auth-field-error" role="alert">
                <span aria-hidden="true">✕</span>{errors.confirm}
              </span>
            )}
          </div>

          {/* Submit */}
          <button
            id="signup-submit-btn"
            type="submit"
            className="auth-submit-btn"
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="auth-spinner" aria-hidden="true" />
                Creating account…
              </>
            ) : (
              <>
                <AuthMandala />
                Create Account
              </>
            )}
          </button>
        </form>

        {/* Switch to login */}
        <p className="auth-switch">
          Already have an account?{" "}
          <Link to="/login" id="go-to-login-link">Sign in</Link>
        </p>
      </div>

      {/* Artisan quote */}
      <p className="auth-footer-quote">
        "Every thread tells a story — start yours here."
      </p>
    </div>
  );
}
