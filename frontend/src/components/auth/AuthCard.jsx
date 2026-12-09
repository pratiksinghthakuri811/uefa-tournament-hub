export default function AuthCard({
  eyebrow,
  title,
  subtitle,
  children,
  footer,
}) {
  return (
    <div className="w-full rounded-2xl border border-ucl-border bg-ucl-surface p-6 shadow-2xl shadow-black/40 sm:p-8">
      {eyebrow && (
        <p className="text-[11px] font-bold tracking-[0.16em] text-ucl-gold uppercase">
          {eyebrow}
        </p>
      )}
      <h1 className="mt-2 text-2xl font-bold tracking-tight text-white">
        {title}
      </h1>
      {subtitle && (
        <p className="mt-1.5 text-sm text-slate-400">{subtitle}</p>
      )}
      <div className="mt-6">{children}</div>
      {footer && (
        <p className="mt-6 text-center text-xs text-slate-400">{footer}</p>
      )}
    </div>
  );
}
