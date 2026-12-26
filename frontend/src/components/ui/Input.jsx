export default function Input({
  label,
  rightLabel,
  id,
  icon: Icon,
  hint,
  error,
  className = "",
  ...props
}) {
  return (
    <div className="flex flex-col gap-1.5">
      {(label || rightLabel) && (
        <div className="flex items-center justify-between gap-2">
          {label && (
            <label htmlFor={id} className="text-xs font-medium text-ucl-text">
              {label}
            </label>
          )}
          {rightLabel}
        </div>
      )}
      <div className="relative flex items-center">
        {Icon && (
          <Icon
            className="pointer-events-none absolute left-3.5 h-4 w-4 text-ucl-muted"
            aria-hidden="true"
          />
        )}
        <input
          id={id}
          aria-invalid={error ? "true" : "false"}
          className={`min-h-11 w-full rounded-lg border bg-ucl-surface text-sm text-ucl-text outline-none transition-colors placeholder:text-ucl-muted/70 focus:border-ucl-accent focus:ring-2 focus:ring-ucl-accent/15 ${
            Icon ? "pl-10 pr-3.5" : "px-3.5"
          } ${error ? "border-ucl-live" : "border-ucl-border"} ${className}`}
          {...props}
        />
      </div>
      {hint && !error && <p className="text-xs text-ucl-muted">{hint}</p>}
      {error && <p className="text-xs text-ucl-live">{error}</p>}
    </div>
  );
}