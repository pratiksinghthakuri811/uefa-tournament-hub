import { useState } from "react";
import { Eye, EyeOff, Lock } from "lucide-react";

export default function PasswordInput({
  label,
  rightLabel,
  id,
  hint,
  error,
  className = "",
  ...props
}) {
  const [visible, setVisible] = useState(false);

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
        <Lock
          className="pointer-events-none absolute left-3.5 h-4 w-4 text-ucl-muted"
          aria-hidden="true"
        />
        <input
          id={id}
          type={visible ? "text" : "password"}
          aria-invalid={error ? "true" : "false"}
          className={`min-h-11 w-full rounded-lg border bg-ucl-surface pl-10 pr-11 text-sm text-ucl-text outline-none transition-colors placeholder:text-ucl-muted/70 focus:border-ucl-accent focus:ring-2 focus:ring-ucl-accent/15 ${
            error ? "border-ucl-live" : "border-ucl-border"
          } ${className}`}
          {...props}
        />
        <button
          type="button"
          onClick={() => setVisible((prev) => !prev)}
          aria-label={visible ? "Hide password" : "Show password"}
          className="absolute right-2.5 flex h-8 w-8 items-center justify-center rounded-md text-ucl-muted transition-colors hover:bg-ucl-surface-muted hover:text-ucl-text cursor-pointer"
        >
          {visible ? (
            <EyeOff className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Eye className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>
      {hint && !error && <p className="text-xs text-ucl-muted">{hint}</p>}
      {error && <p className="text-xs text-ucl-live">{error}</p>}
    </div>
  );
}
