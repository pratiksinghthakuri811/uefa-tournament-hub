const styles = {
  error: "border-red-200 bg-red-50 text-ucl-live",
  success: "border-emerald-200 bg-emerald-50 text-emerald-800",
  info: "border-ucl-accent/20 bg-ucl-accent/5 text-ucl-accent",
};

export default function Alert({ type = "error", children }) {
  if (!children) return null;

  return (
    <div
      role="alert"
      className={`rounded-lg border px-3.5 py-2.5 text-sm leading-relaxed ${styles[type]}`}
    >
      {children}
    </div>
  );
}