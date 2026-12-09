import Card from "../ui/Card";

export default function FeatureCard({ icon: Icon, number, title, description }) {
  return (
    <Card className="flex h-full flex-col transition-colors hover:border-ucl-gold/50">
      <div className="flex items-center justify-between">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-ucl-gold/30 bg-ucl-gold/10 text-ucl-gold">
          {Icon ? <Icon className="h-5 w-5" aria-hidden="true" /> : number}
        </div>
        <span className="text-xs font-semibold text-slate-500">0{number}</span>
      </div>
      <h3 className="mt-4 text-lg font-bold text-white">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-400">
        {description}
      </p>
    </Card>
  );
}
