import { useState } from "react";
import API_URL from "../api";
import Toast from "../components/Toast";

export default function Analyzer({ token }) {
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handlePredict = async () => {
    setError("");
    setLoading(true);
    const response = await fetch(`${API_URL}/sentiment/predict`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ text }),
    });
    const data = await response.json();
    setLoading(false);
    if (!response.ok) {
      setError(data.detail || "Prediction failed.");
      return;
    }
    setResult(data);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1.3fr_0.9fr]">
      <div className="glass-card p-8">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-semibold text-white">Sentiment Analyzer</h1>
            <p className="mt-2 text-slate-400">Paste product reviews or social media comments to see instant sentiment predictions.</p>
          </div>
          <span className="rounded-full bg-cyan-500/15 px-4 py-2 text-sm text-cyan-200">Real-time</span>
        </div>
        <textarea
          rows="10"
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="mt-6 w-full rounded-3xl border border-white/10 bg-slate-900/70 p-5 text-white outline-none focus:border-cyan-400"
          placeholder="Enter a review or comment..."
        />
        <button onClick={handlePredict} disabled={!text || loading} className="button-primary mt-5">
          {loading ? "Analyzing..." : "Analyze Sentiment"}
        </button>
      </div>
      <div className="glass-card p-8">
        <h2 className="text-2xl font-semibold text-white">Prediction Details</h2>
        {!result ? (
          <p className="mt-4 text-slate-400">Your sentiment score, confidence, and keyword hints will appear here.</p>
        ) : (
          <div className="mt-6 space-y-4">
            <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-5">
              <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Sentiment</p>
              <p className="mt-3 text-3xl font-semibold text-white">{result.label}</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-5">
              <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Confidence</p>
              <p className="mt-3 text-3xl font-semibold text-white">{(result.confidence * 100).toFixed(1)}%</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-5">
              <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Keywords</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {result.keywords.map((tag) => (
                  <span key={tag} className="rounded-full bg-slate-800 px-3 py-1 text-sm text-slate-200">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        )}
        <Toast message={error} variant="error" />
      </div>
    </div>
  );
}
