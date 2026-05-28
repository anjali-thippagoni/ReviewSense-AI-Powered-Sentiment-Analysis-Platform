import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Link, Navigate, useNavigate } from "react-router-dom";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Analyzer from "./pages/Analyzer";
import Dashboard from "./pages/Dashboard";
import HistoryPage from "./pages/History";
import API_URL from "./api";

function ProtectedRoute({ children, token }) {
  return token ? children : <Navigate to="/login" replace />;
}

function Navbar({ token, onLogout }) {
  return (
    <header className="w-full sticky top-0 z-50 bg-slate-950/80 border-b border-white/10 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="font-semibold text-xl tracking-tight text-white">
          ReviewSense
        </Link>
        <nav className="flex items-center gap-4 text-slate-200">
          <Link to="/analyzer" className="hover:text-white">Analyzer</Link>
          <Link to="/dashboard" className="hover:text-white">Dashboard</Link>
          <Link to="/history" className="hover:text-white">History</Link>
          {token ? (
            <button onClick={onLogout} className="button-primary">Sign out</button>
          ) : (
            <Link to="/login" className="button-primary">Login</Link>
          )}
        </nav>
      </div>
    </header>
  );
}

export default function App() {
  const [token, setToken] = useState(localStorage.getItem("reviewSenseToken") || "");
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    if (token) {
      localStorage.setItem("reviewSenseToken", token);
      fetch(`${API_URL}/users/me`, {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then((res) => res.json())
        .then((data) => setProfile(data))
        .catch(() => setProfile(null));
    }
  }, [token]);

  const handleLogout = () => {
    localStorage.removeItem("reviewSenseToken");
    setToken("");
    setProfile(null);
  };

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.18),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(236,72,153,0.16),_transparent_30%)]">
        <Navbar token={token} onLogout={handleLogout} />
        <main className="mx-auto max-w-7xl px-6 py-10">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login onAuth={setToken} />} />
            <Route path="/register" element={<Register onAuth={setToken} />} />
            <Route path="/analyzer" element={<ProtectedRoute token={token}><Analyzer token={token} /></ProtectedRoute>} />
            <Route path="/dashboard" element={<ProtectedRoute token={token}><Dashboard token={token} /></ProtectedRoute>} />
            <Route path="/history" element={<ProtectedRoute token={token}><HistoryPage token={token} /></ProtectedRoute>} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
