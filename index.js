// src/components/LoginPage.js
// Hasta-Kala — artisan-styled Login Page

import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./AuthPage.css";

// ── Inline Rangoli Mandala (same as App.js splash) ───────────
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

export default function LoginPage() {
  const { login } = useAuth();
  const navigate   = useNavigate();
  const location   = useLocation();
  const from       = location.state?.from?.pathname || "/";

  const [form,       setForm]       = useState({ email: "", password: "" });
  const [errors,     setErrors]     = useState({});
  const [apiError,   setApiError]   = useState("");
  const [loading,    setLoading]    = useState(false);
  const [showPass,   setShowPass]   = useState(false);

  // ── Validation ───────────────────────────────────────────
  function validate() {
    const e = {};
    if (!form.email.trim())                      e.email    = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email))   e.email    = "Enter a valid email";
    if (!form.password)                          e.password = "Password is required";
    return e;
  }

  // ── Submit ───────────────────────────────────────────────
  async function handleSubmit(e) {
    e.preventDefault();
    setApiError("");
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);
    try {
      await login(form.email.trim().toLowerCase(), form.password);
      navigate(from, { replace: true });
    } catch (err) {
      setApiError(err.message || "Login failed. Please try again.");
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
      <div className="auth-card" role="region" aria-label="Login form">
        <h1 className="auth-heading">Welcome back</h1>
        <p className="auth-subheading">Sign in to manage your craft shop</p>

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
          {/* Email */}
          <div className="auth-field">
            <label className="auth-label" htmlFor="login-email">Email address</label>
            <div className="auth-input-wrap">
              <input
                id="login-email"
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
            </div>
            {errors.email && (
              <span className="auth-field-error" role="alert">
                <span aria-hidden="true">✕</span>{errors.email}
              </span>
            )}
          </div>

          {/* Password */}
          <div className="auth-field">
            <label className="auth-label" htmlFor="login-password">Password</label>
            <div className="auth-input-wrap">
              <input
                id="login-password"
                type={showPass ? "text" : "password"}
                className={`auth-input${errors.password ? " error" : ""}`}
                placeholder="Your password"
                value={form.password}
                onChange={(e) => handleChange("password", e.target.value)}
                autoComplete="current-password"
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
            {errors.password && (
              <span className="auth-field-error" role="alert">
                <span aria-hidden="true">✕</span>{errors.password}
              </span>
            )}
          </div>

          {/* Submit */}
          <button
            id="login-submit-btn"
            type="submit"
            className="auth-submit-btn"
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="auth-spinner" aria-hidden="true" />
                Signing in…
              </>
            ) : (
              <>
                <AuthMandala />
                Sign In
              </>
            )}
          </button>
        </form>

        {/* Switch to signup */}
        <p className="auth-switch">
          New to Hasta-Kala?{" "}
          <Link to="/signup" id="go-to-signup-link">Create account</Link>
        </p>
      </div>

      {/* Artisan quote */}
      <p className="auth-footer-quote">
        "Crafted with care, managed with ease."
      </p>
    </div>
  );
}
