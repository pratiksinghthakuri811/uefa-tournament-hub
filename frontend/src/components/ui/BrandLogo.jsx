export function BrandIcon({ className = "h-5 w-5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.8" />
      <polygon
        points="12,5.5 13.8,9.7 18.4,10.1 14.9,13.1 16,17.6 12,15.2 8,17.6 9.1,13.1 5.6,10.1 10.2,9.7"
        fill="currentColor"
      />
    </svg>
  );
}

export default function BrandLogo({ className = "" }) {
  return (
    <span
      className={`inline-flex items-center gap-2 text-sm font-extrabold tracking-wider text-ucl-gold uppercase ${className}`}
    >
      <BrandIcon className="h-5 w-5" />
      <span>UCL HUB</span>
    </span>
  );
}
