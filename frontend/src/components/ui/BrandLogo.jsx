export default function BrandLogo({ className = "" }) {
  return (
    <span
      className={`inline-flex items-center gap-2 text-sm font-extrabold tracking-[0.2em] text-ucl-accent uppercase ${className}`}
    >
      <span
        aria-hidden="true"
        className="inline-block h-2.5 w-2.5 rotate-45 rounded-[2px] bg-ucl-accent"
      />
      <span>UCL HUB</span>
    </span>
  );
}
