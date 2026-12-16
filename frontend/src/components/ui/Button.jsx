const variants = {
  primary:
    "bg-ucl-gold text-ucl-bg hover:bg-ucl-gold-hover font-bold",
  secondary:
    "border border-ucl-border bg-ucl-input text-slate-100 hover:bg-ucl-surface-elevated hover:border-slate-500",
  outline:
    "border border-ucl-gold/50 text-ucl-gold hover:bg-ucl-gold/10",
  danger:
    "border border-red-500/40 bg-red-500/10 text-red-300 hover:bg-red-500/20",
  ghost:
    "text-slate-300 hover:text-white hover:bg-white/5",
};

export default function Button({
  as: Component = "button",
  variant = "primary",
  className = "",
  children,
  ...props
}) {
  return (
    <Component
      className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-md px-4 text-sm font-semibold transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-55 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
