export default function Card({ children, className = "" }) {
  return (
    <div
      className={`rounded-2xl border border-ucl-border bg-ucl-surface p-6 shadow-lg shadow-black/25 ${className}`}
    >
      {children}
    </div>
  );
}
