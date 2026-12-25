export default function Card({ children, className = "" }) {
  return (
    <div
      className={`rounded-lg border border-ucl-border bg-ucl-surface p-5 ${className}`}
    >
      {children}
    </div>
  );
}
