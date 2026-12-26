import { useMemo, useState } from "react";
import { ArrowDown, ArrowUp, ChevronsUpDown, Pencil, Trash2 } from "lucide-react";

const statusBadgeStyles = {
  Champion: "border-amber-300 bg-amber-50 text-amber-800",
  "Semi-Final": "border-emerald-300 bg-emerald-50 text-emerald-800",
  "Quarter-Final": "border-sky-300 bg-sky-50 text-sky-800",
  "Round of 16": "border-indigo-300 bg-indigo-50 text-indigo-800",
  "League Phase": "border-ucl-border bg-ucl-surface-muted text-ucl-muted",
  Eliminated: "border-red-200 bg-red-50 text-ucl-live",
};

const stageOrder = {
  Champion: 0,
  "Semi-Final": 1,
  "Quarter-Final": 2,
  "Round of 16": 3,
  "League Phase": 4,
  Eliminated: 5,
};

function compareClubs(a, b, key) {
  switch (key) {
    case "name":
      return a.name.localeCompare(b.name);
    case "country":
      return a.country.localeCompare(b.country) || a.name.localeCompare(b.name);
    case "status":
      return (
        (stageOrder[a.status] ?? 99) - (stageOrder[b.status] ?? 99) ||
        a.name.localeCompare(b.name)
      );
    case "uclTitles":
      return a.uclTitles - b.uclTitles || a.name.localeCompare(b.name);
    default:
      return 0;
  }
}

function SortHeader({ label, sortKey, sort, onSort, className = "" }) {
  const active = sort.key === sortKey;
  const Icon = !active ? ChevronsUpDown : sort.dir === "asc" ? ArrowUp : ArrowDown;
  const ariaSort = !active
    ? "none"
    : sort.dir === "asc"
      ? "ascending"
      : "descending";

  return (
    <th
      scope="col"
      aria-sort={ariaSort}
      className={`sticky top-0 z-10 bg-ucl-surface-muted px-4 py-3 ${className}`}
    >
      <button
        type="button"
        onClick={() => onSort(sortKey)}
        className={`inline-flex items-center gap-1 text-xs font-semibold cursor-pointer hover:text-ucl-text ${
          active ? "text-ucl-text" : "text-ucl-muted"
        }`}
      >
        {label}
        <Icon className="h-3 w-3" aria-hidden="true" />
      </button>
    </th>
  );
}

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
  const [sort, setSort] = useState({ key: "uclTitles", dir: "desc" });

  function handleSort(key) {
    setSort((prev) => {
      if (prev.key === key) {
        return { key, dir: prev.dir === "asc" ? "desc" : "asc" };
      }
      return { key, dir: key === "uclTitles" ? "desc" : "asc" };
    });
  }

  const sortedClubs = useMemo(() => {
    const direction = sort.dir === "asc" ? 1 : -1;
    return [...clubs].sort(
      (a, b) => direction * compareClubs(a, b, sort.key)
    );
  }, [clubs, sort]);

  const headerProps = { sort, onSort: handleSort };

  return (
    <div className="overflow-hidden rounded-lg border border-ucl-border bg-ucl-surface">
      <div className="max-h-[70vh] overflow-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-ucl-border">
              <SortHeader label="Club" sortKey="name" {...headerProps} />
              <SortHeader
                label="Nation"
                sortKey="country"
                {...headerProps}
                className="hidden sm:table-cell"
              />
              <th
                scope="col"
                className="sticky top-0 z-10 hidden bg-ucl-surface-muted px-4 py-3 text-xs font-semibold text-ucl-muted md:table-cell"
              >
                Home ground
              </th>
              <SortHeader label="Stage" sortKey="status" {...headerProps} />
              <SortHeader
                label="Titles"
                sortKey="uclTitles"
                {...headerProps}
                className="text-right"
              />
              {canManage && (
                <th
                  scope="col"
                  className="sticky top-0 z-10 bg-ucl-surface-muted px-4 py-3 text-right text-xs font-semibold text-ucl-muted"
                >
                  Actions
                </th>
              )}
            </tr>
          </thead>

          <tbody className="divide-y divide-ucl-border">
            {sortedClubs.map((club) => {
              const isSelected = selectedId === club.id;
              const isFavorite =
                favoriteClub &&
                favoriteClub.toLowerCase() === club.name.toLowerCase();
              const isConfirming = confirmDeleteId === club.id;

              return (
                <tr
                  key={club.id}
                  onClick={() => onSelect(club)}
                  aria-selected={isSelected}
                  className={`cursor-pointer transition-colors ${
                    isSelected
                      ? "bg-ucl-accent/[0.06]"
                      : "hover:bg-ucl-surface-muted"
                  }`}
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <span className="w-10 shrink-0 text-center font-mono text-[11px] font-medium text-ucl-muted">
                        {club.shortCode}
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="truncate font-medium text-ucl-text">
                            {club.name}
                          </span>
                          {isFavorite && (
                            <span className="rounded bg-ucl-accent px-1.5 py-0.5 text-[10px] font-semibold text-white">
                              Favourite
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-ucl-muted sm:hidden">
                          {club.country}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="hidden px-4 py-3 text-ucl-text sm:table-cell">
                    {club.country}
                  </td>

                  <td className="hidden px-4 py-3 text-ucl-muted md:table-cell">
                    {club.stadium}
                  </td>

                  <td className="px-4 py-3">
                    <span
                      className={`inline-block rounded-md border px-2 py-0.5 text-xs font-medium ${
                        statusBadgeStyles[club.status] ||
                        statusBadgeStyles["League Phase"]
                      }`}
                    >
                      {club.status}
                    </span>
                  </td>

                  <td className="px-4 py-3 text-right font-semibold tabular-nums text-ucl-text">
                    {club.uclTitles}
                  </td>

                  {canManage && (
                    <td
                      className="px-4 py-3 text-right"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {isConfirming ? (
                        <div className="inline-flex items-center gap-2">
                          <span className="text-xs text-ucl-muted">Delete?</span>
                          <button
                            type="button"
                            onClick={() => {
                              setConfirmDeleteId(null);
                              onDelete(club);
                            }}
                            className="rounded-md bg-ucl-live px-2.5 py-1 text-xs font-medium text-white hover:opacity-90 cursor-pointer"
                          >
                            Confirm
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="rounded-md border border-ucl-border px-2.5 py-1 text-xs font-medium text-ucl-text hover:bg-ucl-surface-muted cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onEdit(club)}
                            aria-label={`Edit ${club.name}`}
                            className="inline-flex items-center gap-1 rounded-md border border-ucl-border px-2.5 py-1 text-xs font-medium text-ucl-text hover:border-ucl-accent hover:text-ucl-accent cursor-pointer"
                          >
                            <Pencil className="h-3 w-3" aria-hidden="true" />
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(club.id)}
                            aria-label={`Delete ${club.name}`}
                            className="inline-flex items-center gap-1 rounded-md border border-ucl-border px-2.5 py-1 text-xs font-medium text-ucl-live hover:bg-red-50 cursor-pointer"
                          >
                            <Trash2 className="h-3 w-3" aria-hidden="true" />
                            Delete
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