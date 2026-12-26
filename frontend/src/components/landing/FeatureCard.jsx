import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export default function FeatureCard({
  number,
  title,
  description,
  to,
  tag,
}) {
  const content = (
    <div className="group flex h-full flex-col justify-between p-5 transition-colors duration-150 hover:bg-ucl-surface-muted sm:p-6">
      <div>
        <div className="flex items-center justify-between text-xs">
          <span className="font-bold tracking-wider text-ucl-accent uppercase tabular-nums">
            0{number}
          </span>
          <span className="rounded border border-ucl-border bg-ucl-bg px-2 py-0.5 text-[10px] font-semibold tracking-wider text-ucl-muted uppercase">
            {tag}
          </span>
        </div>
        <h3 className="mt-4 text-base font-bold text-ucl-text transition-colors group-hover:text-ucl-accent">
          {title}
        </h3>
        <p className="mt-1.5 text-xs leading-relaxed text-ucl-muted">
          {description}
        </p>
      </div>
      {to && (
        <div className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-ucl-accent">
          <span>Open module</span>
          <ArrowUpRight
            className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </div>
      )}
    </div>
  );

  if (to) {
    return (
      <Link to={to} className="block h-full">
        {content}
      </Link>
    );
  }

  return content;
}
