const styles = {
  error: "border-red-500/40 bg-red-500/10 text-red-300",
  success: "border-emerald-500/40 bg-emerald-500/10 text-emerald-300",
  info: "border-ucl-gold/40 bg-ucl-gold/10 text-ucl-gold",
};

export default function Alert({ type = "error", children }) {
  if (!children) return null;

  return (
    <div
      role="alert"
      className={`rounded-lg border px-3.5 py-2.5 text-xs leading-relaxed ${styles[type]}`}
    >
      {children}
    </div>
  );
}
