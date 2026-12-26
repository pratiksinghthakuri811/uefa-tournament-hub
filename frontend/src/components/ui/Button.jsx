const variants = {
  primary:
    "bg-ucl-accent text-white hover:bg-ucl-accent-hover font-semibold shadow-[0_1px_2px_rgba(19,41,75,0.22)]",
  secondary:
    "border border-ucl-border bg-ucl-surface text-ucl-text hover:bg-ucl-surface-muted hover:border-ucl-muted shadow-[0_1px_2px_rgba(21,23,28,0.04)]",
  outline:
    "border border-ucl-accent/80 text-ucl-accent hover:bg-ucl-accent/5 hover:border-ucl-accent",
  danger:
    "border border-red-200 bg-red-50 text-ucl-live hover:bg-red-100",
  ghost:
    "text-ucl-muted hover:text-ucl-text hover:bg-ucl-surface-muted",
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
      className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-md px-4 text-sm font-medium transition-all duration-150 active:translate-y-px cursor-pointer disabled:cursor-not-allowed disabled:opacity-55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ucl-accent ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}