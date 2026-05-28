import { useEffect, useState } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from "recharts";
import API_URL from "../api";

const palette = ["#38bdf8", "#fb7185", "#a78bfa"];

export default function Dashboard({ token }) {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch(`${API_URL}/analytics`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then(setData);
  }, [token]);

  const chartData = data
    ? [
        { name: "Positive", value: data.positive_count },
        { name: "Negative", value: data.negative_count },
        { name: "Neutral", value: data.neutral_count },
      ]
    : [];

  return (
    <div className="space-y-8">
      <div className="glass-card p-8">
        <h1 className="text-3xl font-semibold text-white">Analytics Dashboard</h1>
        <p className="mt-3 text-slate-400">Monitor sentiment trends, top keywords, and review distribution for your dataset.</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        {data && [
          { label: "Total Reviews", value: data.total_reviews },
          { label: "Positive", value: data.positive_count },
          { label: "Negative", value: data.negative_count },
        ].map((item) => (
          <div key={item.label} className="glass-card p-6">
            <p className="text-sm uppercase tracking-[0.25em] text-slate-400">{item.label}</p>
            <p className="mt-4 text-4xl font-semibold text-white">{item.value}</p>
          </div>
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="glass-card p-6">
          <h2 className="text-xl font-semibold text-white">Sentiment Distribution</h2>
          <div className="mt-6 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={chartData} dataKey="value" nameKey="name" innerRadius={60} outerRadius={90} paddingAngle={4}>
                  {chartData.map((entry, index) => (
                    <Cell key={entry.name} fill={palette[index % palette.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `${value}`} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="glass-card p-6">
          <h2 className="text-xl font-semibold text-white">Top Keywords</h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {data?.top_keywords?.length ? (
              data.top_keywords.map((keyword) => (
                <span key={keyword} className="rounded-full bg-slate-800 px-4 py-2 text-sm text-slate-200">{keyword}</span>
              ))
            ) : (
              <p className="text-slate-400">No keywords yet. Analyze reviews to populate this chart.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
