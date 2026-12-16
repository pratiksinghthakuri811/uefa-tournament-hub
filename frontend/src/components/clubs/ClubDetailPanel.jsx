import { X } from "lucide-react";

export default function ClubDetailPanel({ club, onClose }) {
  if (!club) return null;

  return (
    <aside
      aria-label={`${club.name} dossier`}
      className="rounded-lg border border-ucl-border bg-ucl-surface p-5"
    >
      <div className="flex items-start justify-between gap-3 border-b border-ucl-border pb-4">
        <div>
          <span className="inline-block rounded border border-ucl-gold/40 bg-ucl-gold/10 px-2 py-0.5 text-[11px] font-bold tracking-wider text-ucl-gold uppercase">
            {club.shortCode}
          </span>
          <h2 className="mt-2 text-lg font-bold text-white">{club.name}</h2>
          <p className="text-xs text-slate-400">{club.country}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close club details"
          className="inline-flex h-8 w-8 items-center justify-center rounded border border-ucl-border text-slate-400 transition-colors hover:bg-white/5 hover:text-white cursor-pointer"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <dl className="mt-4 space-y-3 text-xs">
        <div className="flex items-center justify-between gap-2">
          <dt className="text-slate-400">UCL Titles</dt>
          <dd className="font-bold text-ucl-gold tabular-nums">
            {club.uclTitles}
          </dd>
        </div>

        <div className="flex items-center justify-between gap-2">
          <dt className="text-slate-400">Tournament Stage</dt>
          <dd className="font-semibold text-white">{club.status}</dd>
        </div>

        <div className="flex items-center justify-between gap-2">
          <dt className="text-slate-400">Home Ground</dt>
          <dd className="text-right font-medium text-slate-200">
            {club.stadium}
          </dd>
        </div>

        <div className="flex items-center justify-between gap-2">
          <dt className="text-slate-400">Head Coach</dt>
          <dd className="text-right font-medium text-slate-200">
            {club.manager}
          </dd>
        </div>

        <div className="flex items-center justify-between gap-2">
          <dt className="text-slate-400">Founded</dt>
          <dd className="font-medium text-slate-200 tabular-nums">
            {club.foundedYear}
          </dd>
        </div>
      </dl>
    </aside>
  );
}
