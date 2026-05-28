import { useEffect, useState } from "react";
import API_URL from "../api";

export default function HistoryPage({ token }) {
  const [reviews, setReviews] = useState([]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    fetch(`${API_URL}/history`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then(setReviews);
  }, [token]);

  const handleSearch = async () => {
    const url = query ? `${API_URL}/history?query=${encodeURIComponent(query)}` : `${API_URL}/history`;
    const response = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
    const data = await response.json();
    setReviews(data);
  };

  return (
    <div className="space-y-8">
      <div className="glass-card p-8">
        <h1 className="text-3xl font-semibold text-white">Review History</h1>
        <p className="mt-3 text-slate-400">Search and filter your sentiment analysis records with fast review history lookup.</p>
      </div>
      <div className="glass-card p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search reviews"
            className="w-full rounded-3xl border border-white/10 bg-slate-900/70 px-4 py-3 text-white outline-none focus:border-cyan-400 sm:max-w-md"
          />
          <button onClick={handleSearch} className="button-primary whitespace-nowrap">Search</button>
        </div>
      </div>
      <div className="grid gap-5">
        {reviews.length === 0 ? (
          <div className="glass-card p-8 text-slate-400">No review history yet. Start analyzing text to store records.</div>
        ) : (
          reviews.map((item) => (
            <div key={item.id} className="glass-card p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-slate-200">{new Date(item.created_at).toLocaleString()}</p>
                <span className={`rounded-full px-3 py-1 text-sm ${item.sentiment === "positive" ? "bg-emerald-500/15 text-emerald-300" : item.sentiment === "negative" ? "bg-rose-500/15 text-rose-300" : "bg-slate-500/15 text-slate-200"}`}>
                  {item.sentiment}
                </span>
              </div>
              <p className="mt-4 text-slate-100">{item.text}</p>
              <p className="mt-3 text-slate-400">Confidence: {(item.confidence * 100).toFixed(1)}%</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
