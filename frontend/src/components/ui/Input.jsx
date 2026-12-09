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
            <label htmlFor={id} className="text-xs font-medium text-slate-300">
              {label}
            </label>
          )}
          {rightLabel}
        </div>
      )}
      <div className="relative flex items-center">
        {Icon && (
          <Icon
            className="pointer-events-none absolute left-3.5 h-4 w-4 text-slate-400"
            aria-hidden="true"
          />
        )}
        <input
          id={id}
          aria-invalid={error ? "true" : "false"}
          className={`min-h-11 w-full rounded-lg border bg-ucl-input text-sm text-slate-100 outline-none transition-colors placeholder:text-slate-500 focus:border-ucl-gold focus:ring-2 focus:ring-ucl-gold/20 ${
            Icon ? "pl-10 pr-3.5" : "px-3.5"
          } ${error ? "border-red-500" : "border-ucl-border"} ${className}`}
          {...props}
        />
      </div>
      {hint && !error && <p className="text-xs text-slate-400">{hint}</p>}
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
}
