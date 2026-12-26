export default function AuthCard({
  eyebrow,
  title,
  subtitle,
  children,
  footer,
}) {
  return (
    <div className="w-full rounded-lg border border-ucl-border bg-ucl-surface p-6 sm:p-7">
      {eyebrow && (
        <p className="text-[11px] font-bold tracking-[0.16em] text-ucl-accent uppercase">
          {eyebrow}
        </p>
      )}
      <h1 className="mt-2 font-display text-2xl font-bold tracking-tight text-ucl-text sm:text-3xl">
        {title}
      </h1>
      {subtitle && (
        <p className="mt-1.5 text-sm text-ucl-muted">{subtitle}</p>
      )}
      <div className="mt-6">{children}</div>
      {footer && (
        <p className="mt-6 text-center text-xs text-ucl-muted">{footer}</p>
      )}
    </div>
  );
}
