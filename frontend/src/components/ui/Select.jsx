import { ChevronDown } from "lucide-react";

export default function Select({
  label,
  id,
  options = [],
  error,
  className = "",
  ...props
}) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={id} className="text-xs font-medium text-ucl-text">
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        <select
          id={id}
          aria-invalid={error ? "true" : "false"}
          className={`min-h-11 w-full appearance-none rounded-lg border bg-ucl-surface px-3.5 pr-10 text-sm text-ucl-text outline-none transition-colors focus:border-ucl-accent focus:ring-2 focus:ring-ucl-accent/15 ${
            error ? "border-ucl-live" : "border-ucl-border"
          } ${className}`}
          {...props}
        >
          {options.map((option) => (
            <option
              key={option.value}
              value={option.value}
              className="bg-ucl-surface text-ucl-text"
            >
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-3.5 h-4 w-4 text-ucl-muted"
          aria-hidden="true"
        />
      </div>
      {error && <p className="text-xs text-ucl-live">{error}</p>}
    </div>
  );
}
