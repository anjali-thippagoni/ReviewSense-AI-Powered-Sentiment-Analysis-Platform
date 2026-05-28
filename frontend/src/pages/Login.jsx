import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API_URL from "../api";
import Toast from "../components/Toast";

export default function Login({ onAuth }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    const response = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await response.json();
    if (!response.ok) {
      setError(data.detail || "Login failed.");
      return;
    }
    onAuth(data.access_token);
    navigate("/analyzer");
  };

  return (
    <div className="mx-auto max-w-xl space-y-8 glass-card p-10">
      <div>
        <h1 className="text-3xl font-semibold text-white">Welcome back</h1>
        <p className="mt-3 text-slate-400">Sign in to analyze reviews, track sentiment history, and explore dashboard analytics.</p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        <label className="block">
          <span className="text-slate-300">Email</span>
          <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required className="mt-2 w-full rounded-3xl border border-white/10 bg-slate-900/70 px-4 py-3 text-white outline-none focus:border-cyan-400" />
        </label>
        <label className="block">
          <span className="text-slate-300">Password</span>
          <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" required className="mt-2 w-full rounded-3xl border border-white/10 bg-slate-900/70 px-4 py-3 text-white outline-none focus:border-cyan-400" />
        </label>
        <button type="submit" className="button-primary w-full">Sign in</button>
      </form>
      <p className="text-slate-400">Don’t have an account? <Link to="/register" className="text-cyan-300">Register</Link></p>
      <Toast message={error} variant="error" />
    </div>
  );
}
