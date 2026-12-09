const variants = {
  primary:
    "bg-ucl-gold text-ucl-bg hover:bg-ucl-gold-hover shadow-sm shadow-ucl-gold/15",
  secondary:
    "border border-ucl-border bg-ucl-input text-slate-100 hover:bg-slate-800/80 hover:border-slate-600",
  outline:
    "border border-ucl-gold/50 text-ucl-gold hover:bg-ucl-gold/10",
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
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 text-sm font-semibold transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
