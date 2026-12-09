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
        <label htmlFor={id} className="text-xs font-medium text-slate-300">
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        <select
          id={id}
          aria-invalid={error ? "true" : "false"}
          className={`min-h-11 w-full appearance-none rounded-lg border bg-ucl-input px-3.5 pr-10 text-sm text-slate-100 outline-none transition-colors focus:border-ucl-gold focus:ring-2 focus:ring-ucl-gold/20 ${
            error ? "border-red-500" : "border-ucl-border"
          } ${className}`}
          {...props}
        >
          {options.map((option) => (
            <option
              key={option.value}
              value={option.value}
              className="bg-ucl-surface text-slate-100"
            >
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-3.5 h-4 w-4 text-slate-400"
          aria-hidden="true"
        />
      </div>
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
}
