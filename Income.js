// src/App.js
import React, { useState, useEffect, useCallback, useRef } from "react";
import { BrowserRouter as Router, Routes, Route, NavLink, useNavigate } from "react-router-dom";
import "./App.css";
import QuickBill    from "./components/QuickBill";
import Dashboard    from "./components/Dashboard";
import Income       from "./components/Income";
import LoginPage    from "./components/LoginPage";
import SignupPage   from "./components/SignupPage";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { createSession, resetAllSales, getAdminKey } from "./services/api";

// ── Tab definitions ─────────────────────────────────────────
const TABS = [
  { id: "bill",      path: "/",          label: "Bill",       icon: "🧾" },
  { id: "dashboard", path: "/dashboard", label: "Top Sellers", icon: "🏆" },
  { id: "income",    path: "/income",    label: "Income",      icon: "💰" },
];

// ── Rangoli Mandala SVG ──────────────────────────────────────
function RangoliMandala() {
  return (
    <svg className="mandala-spin" width="90" height="90" viewBox="0 0 90 90" fill="none">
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

// ── User badge with logout dropdown ─────────────────────────
function UserBadge() {
  const { user, logout } = useAuth();
  const navigate         = useNavigate();
  const [open, setOpen]  = useState(false);
  const ref              = useRef(null);

  // Close on click outside
  useEffect(() => {
    function handler(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  if (!user) return null;

  const initials = user.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  function handleLogout() {
    setOpen(false);
    logout();
    navigate("/login", { replace: true });
  }

  return (
    <div style={{ position: "relative", flexShrink: 0 }} ref={ref}>
      <button
        className="header-user-badge"
        onClick={() => setOpen((s) => !s)}
        aria-label="User menu"
        aria-expanded={open}
        id="user-menu-btn"
      >
        <div className="header-user-avatar" aria-hidden="true">{initials}</div>
        <span className="header-user-name">{user.name.split(" ")[0]}</span>
        <span aria-hidden="true" style={{ marginLeft: "auto", fontSize: "0.6rem", opacity: 0.6 }}>▾</span>
      </button>

      {open && (
        <div className="logout-dropdown" role="menu">
          <div style={{
            padding: "0.55rem 1rem 0.3rem",
            borderBottom: "1px solid var(--border)",
            marginBottom: "0.2rem"
          }}>
            <div style={{ fontFamily: "'Noto Serif', serif", fontWeight: 700, fontSize: "0.82rem", color: "var(--text)" }}>
              {user.name}
            </div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.7rem", color: "var(--muted)", marginTop: "0.1rem" }}>
              {user.email}
            </div>
          </div>
          <button
            className="logout-dropdown-item danger"
            onClick={handleLogout}
            role="menuitem"
            id="logout-btn"
          >
            <span aria-hidden="true">🚪</span>
            Sign out
          </button>
        </div>
      )}
    </div>
  );
}

// ── Main app shell (requires auth) ──────────────────────────
function AppShell() {
  const [toast, setToast]           = useState({ msg: "", type: "", visible: false });
  const [sessionId, setSessionId]   = useState(localStorage.getItem("hk_sessionId") || "");
  const [sessionTime, setSessionTime] = useState(localStorage.getItem("hk_sessionTime") || "");
  const [adminKey, setAdminKey]     = useState(getAdminKey());
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);
  const [resetInput, setResetInput] = useState("");

  // UI-only splash
  const [showSplash, setShowSplash] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setShowSplash(false), 1800);
    return () => clearTimeout(t);
  }, []);

  const showToast = useCallback((msg, type = "success") => {
    setToast({ msg, type, visible: true });
    setTimeout(() => setToast((t) => ({ ...t, visible: false })), 2800);
  }, []);

  // Session bootstrap
  useEffect(() => {
    if (!getAdminKey()) {
      console.warn("[Hasta-Kala] No admin key set — protected features disabled.");
    }
    if (!sessionId) {
      const key = getAdminKey();
      if (key) {
        createSession()
          .then((data) => {
            localStorage.setItem("hk_sessionId", data.sessionId);
            localStorage.setItem("hk_sessionTime", data.createdAt);
            setSessionId(data.sessionId);
            setSessionTime(data.createdAt);
          })
          .catch(() => createFallbackSession());
      } else {
        createFallbackSession();
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessionId]);

  const createFallbackSession = () => {
    const fallback = Date.now().toString(36);
    localStorage.setItem("hk_sessionId", fallback);
    localStorage.setItem("hk_sessionTime", new Date().toISOString());
    setSessionId(fallback);
    setSessionTime(new Date().toISOString());
  };

  const handleNewSession = async () => {
    const key = getAdminKey();
    if (key) {
      try {
        const data = await createSession();
        localStorage.setItem("hk_sessionId", data.sessionId);
        localStorage.setItem("hk_sessionTime", data.createdAt);
        setSessionId(data.sessionId);
        setSessionTime(data.createdAt);
        showToast("🆕 New session started");
      } catch {
        showToast("❌ Failed to create session", "error");
        return;
      }
    } else {
      createFallbackSession();
      showToast("🆕 New local session started");
    }
  };

  const handleAdminSave = (key) => {
    localStorage.setItem("hk_adminKey", key);
    setAdminKey(key);
    setShowAdminModal(false);
    showToast("🔐 Admin key saved");
  };

  const handleReset = async () => {
    if (resetInput !== "RESET") return;
    try {
      await resetAllSales();
      showToast("🗑️ All data deleted");
      setShowResetModal(false);
      setResetInput("");
      handleNewSession();
    } catch (err) {
      showToast("❌ " + err.message, "error");
    }
  };

  const formatSessionTime = (iso) => {
    if (!iso) return "";
    const d = new Date(iso);
    return d.toLocaleDateString("en-IN", { day: "numeric", month: "short" }) + " " +
      d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
  };

  return (
    <>
      {/* Splash Screen */}
      <div className={`splash-screen ${showSplash ? "" : "hidden"}`} aria-hidden={!showSplash}>
        <div className="splash-title">Hasta-Kala</div>
        <div className="splash-subtitle">हस्तकला</div>
        <RangoliMandala />
        <div className="splash-skeletons">
          <div className="skeleton-bar" />
          <div className="skeleton-bar" />
          <div className="skeleton-bar" />
        </div>
      </div>

      <div className="app-shell">
        {/* Header */}
        <header className="app-header">
          <div className="header-logo" aria-hidden="true">🏺</div>
          <div className="header-info">
            <div className="header-title">Hasta-Kala Shop</div>
            <div className="header-subtitle">हस्तकला — Handcraft Management</div>
          </div>

          {/* User badge (shows logged-in user + logout) */}
          <UserBadge />

          {/* Admin key button */}
          <button
            className="header-admin-btn"
            onClick={() => setShowAdminModal(true)}
            title="Admin Settings"
          >
            {adminKey ? "🔓" : "🔒"}
          </button>
        </header>

        {/* Session Bar */}
        <div className="session-bar">
          <div className="session-info">
            <span className="session-dot" />
            <span className="session-label">
              Session: {formatSessionTime(sessionTime) || "Active"}
            </span>
          </div>
          <div className="session-actions">
            <button className="session-btn" onClick={handleNewSession}>🆕 New</button>
            {adminKey && (
              <button
                className="session-btn session-btn-danger"
                onClick={() => setShowResetModal(true)}
              >
                ⚠️ Reset
              </button>
            )}
          </div>
        </div>

        {/* Toast */}
        <div className={`toast ${toast.type} ${toast.visible ? "show" : ""}`} role="status" aria-live="polite">
          {toast.msg}
        </div>

        {/* Page content */}
        <main className="page-content">
          <Routes>
            <Route path="/"          element={<QuickBill  showToast={showToast} />} />
            <Route path="/dashboard" element={<Dashboard  showToast={showToast} key={sessionId} />} />
            <Route path="/income"    element={<Income     showToast={showToast} key={sessionId} />} />
          </Routes>
        </main>

        {/* Bottom navigation */}
        <nav className="bottom-nav" aria-label="Main navigation">
          {TABS.map((tab) => (
            <NavLink
              key={tab.id}
              to={tab.path}
              id={`nav-${tab.id}`}
              className={({ isActive }) => `nav-tab ${isActive ? "active" : ""}`}
              end={tab.path === "/"}
            >
              <span className="nav-icon" aria-hidden="true">{tab.icon}</span>
              {tab.label}
            </NavLink>
          ))}
        </nav>

        {/* Admin Key Modal */}
        {showAdminModal && (
          <AdminModal
            currentKey={adminKey}
            onSave={handleAdminSave}
            onClose={() => setShowAdminModal(false)}
          />
        )}

        {/* Reset Confirmation Modal */}
        {showResetModal && (
          <div className="modal-overlay" onClick={() => setShowResetModal(false)}>
            <div className="modal-card modal-danger" onClick={(e) => e.stopPropagation()}>
              <div className="modal-icon">⚠️</div>
              <h3>Factory Reset</h3>
              <p className="modal-desc">
                This will permanently delete <strong>ALL sales data</strong>.
                Type <strong>RESET</strong> to confirm.
              </p>
              <input
                type="text"
                className="modal-input"
                placeholder="Type RESET"
                value={resetInput}
                onChange={(e) => setResetInput(e.target.value)}
                autoFocus
              />
              <div className="modal-actions">
                <button className="modal-btn modal-btn-cancel" onClick={() => setShowResetModal(false)}>Cancel</button>
                <button
                  className="modal-btn modal-btn-danger"
                  disabled={resetInput !== "RESET"}
                  onClick={handleReset}
                >
                  Delete Everything
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

// ── Admin Key Modal ───────────────────────────────────────────
function AdminModal({ currentKey, onSave, onClose }) {
  const [key, setKey] = useState(currentKey);
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-icon">🔐</div>
        <h3>Admin Access</h3>
        <p className="modal-desc">Enter your admin key to unlock protected features.</p>
        <input
          type="password"
          className="modal-input"
          placeholder="Enter admin key…"
          value={key}
          onChange={(e) => setKey(e.target.value)}
          autoFocus
        />
        <div className="modal-actions">
          <button className="modal-btn modal-btn-cancel" onClick={onClose}>Cancel</button>
          <button className="modal-btn modal-btn-primary" onClick={() => onSave(key)}>Save Key</button>
        </div>
      </div>
    </div>
  );
}

// ── Root with AuthProvider + Router ─────────────────────────
export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public auth routes */}
          <Route path="/login"  element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />

          {/* Protected app shell — all existing tabs */}
          <Route
            path="/*"
            element={
              <ProtectedRoute>
                <AppShell />
              </ProtectedRoute>
            }
          />
        </Routes>
      </Router>
    </AuthProvider>
  );
}
