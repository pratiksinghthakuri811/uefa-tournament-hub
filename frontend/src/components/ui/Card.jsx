export default function Card({ children, className = "" }) {
  return (
    <div
      className={`rounded-lg border border-ucl-border bg-ucl-surface p-5 shadow-[0_1px_2px_rgba(21,23,28,0.04)] ${className}`}
    >
      {children}
    </div>
  );
}
