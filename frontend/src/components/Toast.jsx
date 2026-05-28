export default function Toast({ message, variant = "default" }) {
  if (!message) return null;
  const base = "fixed bottom-6 right-6 px-4 py-3 rounded-2xl text-sm font-medium shadow-lg";
  const style = variant === "error" ? "bg-rose-500/95 text-white" : "bg-slate-900/95 text-white";
  return <div className={`${base} ${style}`}>{message}</div>;
}
