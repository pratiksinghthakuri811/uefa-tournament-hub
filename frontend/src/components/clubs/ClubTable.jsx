import { useState } from "react";
import { Pencil, Trash2 } from "lucide-react";

const statusBadgeStyles = {
  Champion: "border-ucl-gold/50 bg-ucl-gold/15 text-ucl-gold",
  "Semi-Final": "border-emerald-500/40 bg-emerald-500/10 text-emerald-300",
  "Quarter-Final": "border-sky-500/40 bg-sky-500/10 text-sky-300",
  "Round of 16": "border-indigo-400/40 bg-indigo-400/10 text-indigo-300",
  "League Phase": "border-ucl-border bg-ucl-bg text-slate-300",
  Eliminated: "border-red-500/30 bg-red-500/10 text-red-300",
};

export default function ClubTable({
  clubs,
  selectedId,
  favoriteClub,
  canManage,
  onSelect,
  onEdit,
  onDelete,
}) {
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  return (
    <div className="overflow-hidden rounded-lg border border-ucl-border bg-ucl-surface">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-ucl-border bg-ucl-bg text-[11px] font-bold tracking-wider text-slate-400 uppercase">
            <tr>
              <th className="px-4 py-3">Club</th>
              <th className="hidden px-4 py-3 sm:table-cell">Nation</th>
              <th className="hidden px-4 py-3 md:table-cell">Home Ground</th>
              <th className="px-4 py-3">Stage</th>
              <th className="px-4 py-3 text-right">Titles</th>
              {canManage && (
                <th className="px-4 py-3 text-right">Admin Actions</th>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-ucl-border tabular-nums">
            {clubs.map((club) => {
              const isSelected = selectedId === club.id;
              const isFavorite =
                favoriteClub &&
                favoriteClub.toLowerCase() === club.name.toLowerCase();
              const isConfirming = confirmDeleteId === club.id;

              return (
                <tr
                  key={club.id}
                  onClick={() => onSelect(club)}
                  className={`cursor-pointer transition-colors ${
                    isSelected
                      ? "bg-ucl-surface-elevated"
                      : "hover:bg-white/[0.02]"
                  }`}
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex w-11 shrink-0 justify-center rounded border border-ucl-border bg-ucl-bg py-0.5 text-[10px] font-bold text-ucl-gold">
                        {club.shortCode}
                      </span>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-sm font-semibold text-white">
                            {club.name}
                          </span>
                          {isFavorite && (
                            <span className="text-[10px] font-bold tracking-wider text-ucl-gold uppercase">
                              Favorite
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-slate-400 sm:hidden">
                          {club.country}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="hidden px-4 py-3 text-slate-300 sm:table-cell">
                    {club.country}
                  </td>

                  <td className="hidden px-4 py-3 text-slate-400 md:table-cell">
                    {club.stadium}
                  </td>

                  <td className="px-4 py-3">
                    <span
                      className={`inline-block rounded border px-2 py-0.5 text-[11px] font-semibold ${
                        statusBadgeStyles[club.status] ||
                        statusBadgeStyles["League Phase"]
                      }`}
                    >
                      {club.status}
                    </span>
                  </td>

                  <td className="px-4 py-3 text-right text-sm font-extrabold text-ucl-gold">
                    {club.uclTitles}
                  </td>

                  {canManage && (
                    <td
                      className="px-4 py-3 text-right"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {isConfirming ? (
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              setConfirmDeleteId(null);
                              onDelete(club);
                            }}
                            className="rounded border border-red-500/50 bg-red-500/20 px-2 py-1 text-[11px] font-bold text-red-200 hover:bg-red-500/30 cursor-pointer"
                          >
                            Confirm
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="rounded border border-ucl-border px-2 py-1 text-[11px] font-semibold text-slate-300 hover:bg-white/5 cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => onEdit(club)}
                            aria-label={`Edit ${club.name}`}
                            className="inline-flex items-center gap-1 rounded border border-ucl-border px-2.5 py-1 text-[11px] font-semibold text-slate-200 transition-colors hover:border-ucl-gold/50 hover:text-ucl-gold cursor-pointer"
                          >
                            <Pencil className="h-3 w-3" aria-hidden="true" />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(club.id)}
                            aria-label={`Delete ${club.name}`}
                            className="inline-flex items-center gap-1 rounded border border-red-500/30 px-2.5 py-1 text-[11px] font-semibold text-red-300 transition-colors hover:bg-red-500/15 cursor-pointer"
                          >
                            <Trash2 className="h-3 w-3" aria-hidden="true" />
                            <span>Delete</span>
                          </button>
                        </div>
                      )}
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
