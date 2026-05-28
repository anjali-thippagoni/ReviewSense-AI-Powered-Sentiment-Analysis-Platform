import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Landing() {
  return (
    <section className="space-y-10">
      <div className="glass-card p-10 shadow-xl border-white/10">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">AI Sentiment Studio</p>
            <h1 className="mt-4 text-4xl font-bold text-white sm:text-5xl">ReviewSense analyzes sentiment in real time and turns comments into actionable insights.</h1>
            <p className="mt-6 max-w-xl leading-8 text-slate-300">Upload reviews, analyze social posts, and track sentiment trends with an intelligent dashboard built for product teams and marketers.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/register" className="button-primary">Get Started</Link>
              <Link to="/analyzer" className="px-6 py-3 rounded-full border border-white/10 text-white hover:bg-white/5">Live Demo</Link>
            </div>
          </div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="rounded-[2rem] bg-slate-900/80 p-8 shadow-glass">
            <div className="space-y-4 text-slate-200">
              <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-6">
                <p className="text-sm uppercase text-cyan-300">Sentiment Snapshot</p>
                <p className="mt-4 text-2xl font-semibold">Positive 68%</p>
                <p className="leading-7 text-slate-400">Track product sentiment, customer emotion, and review trends in a modern SaaS dashboard.</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-5">
                  <p className="text-sm text-slate-400">Realtime Predictions</p>
                  <p className="mt-3 text-xl font-semibold text-white">Instant inference</p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-5">
                  <p className="text-sm text-slate-400">Analytics</p>
                  <p className="mt-3 text-xl font-semibold text-white">Trends & keywords</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        {[
          {title: "Secure Auth", detail: "JWT auth, hashed passwords, and profile management."},
          {title: "NLP Engine", detail: "Text cleaning, tokenization, and logistic regression scoring."},
          {title: "Analytics", detail: "Charts for sentiment ratio, trends, and keyword extraction."},
        ].map((card) => (
          <div key={card.title} className="glass-card p-6">
            <h2 className="text-xl font-semibold text-white">{card.title}</h2>
            <p className="mt-3 text-slate-300">{card.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
