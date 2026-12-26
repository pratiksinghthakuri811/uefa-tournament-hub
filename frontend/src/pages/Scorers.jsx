import { useState } from "react";
import { Check } from "lucide-react";
import Container from "../components/layout/Container";
import {
  ALL_TIME_SCORERS,
  GOLDEN_BOOT_LEADERS,
} from "../data/tournamentData";

const PICK_STORAGE_KEY = "ucl_hub_golden_boot_pick";

export default function Scorers() {
  const [tab, setTab] = useState("season");
  const [pickedPlayer, setPickedPlayer] = useState(() => {
    try {
      return localStorage.getItem(PICK_STORAGE_KEY) || "Raphinha";
    } catch {
      return "Raphinha";
    }
  });

  function handleSelectPick(playerName) {
    setPickedPlayer(playerName);
    try {
      localStorage.setItem(PICK_STORAGE_KEY, playerName);
    } catch {
      // Ignore storage failures in restricted browsing modes
    }
  }

  return (
    <section className="py-10 sm:py-12">
      <Container>
        <div className="flex flex-col justify-between gap-4 border-b border-ucl-border pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.16em] text-ucl-accent uppercase">
              Scoring Telemetry
            </p>
            <h1 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-ucl-text sm:text-3xl">
              Golden Boot &amp; All-Time Leaders
            </h1>
            <p className="mt-1 text-xs text-ucl-muted sm:text-sm">
              Track 2025/26 Champions League scoring efficiency and European Cup
              milestones.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 rounded border border-ucl-accent/35 bg-ucl-accent/10 px-3 py-1.5 text-xs">
            <span className="text-ucl-muted">Your Golden Boot Pick:</span>
            <span className="font-bold text-ucl-accent">{pickedPlayer}</span>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setTab("season")}
            className={`rounded-md border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              tab === "season"
                ? "border-ucl-accent bg-ucl-accent text-white"
                : "border-ucl-border bg-ucl-surface text-ucl-muted hover:text-ucl-text"
            }`}
          >
            2025/26 Golden Boot Race
          </button>
          <button
            type="button"
            onClick={() => setTab("alltime")}
            className={`rounded-md border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              tab === "alltime"
                ? "border-ucl-accent bg-ucl-accent text-white"
                : "border-ucl-border bg-ucl-surface text-ucl-muted hover:text-ucl-text"
            }`}
          >
            All-Time UCL Top Scorers
          </button>
        </div>

        <div className="mt-6 overflow-hidden rounded-lg border border-ucl-border bg-ucl-surface shadow-[0_1px_2px_rgba(21,23,28,0.04)]">
          <div className="overflow-x-auto">
            {tab === "season" ? (
              <table className="w-full text-left text-xs">
                <thead className="border-b border-ucl-border bg-ucl-bg text-[11px] font-bold tracking-wider text-ucl-muted uppercase">
                  <tr>
                    <th className="px-4 py-3">Rank</th>
                    <th className="px-4 py-3">Player</th>
                    <th className="hidden px-4 py-3 sm:table-cell">Club</th>
                    <th className="px-4 py-3 text-right">Goals</th>
                    <th className="px-4 py-3 text-right">Assists</th>
                    <th className="hidden px-4 py-3 text-right md:table-cell">
                      G / 90
                    </th>
                    <th className="px-4 py-3 text-right">Projection</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ucl-border tabular-nums">
                  {GOLDEN_BOOT_LEADERS.map((row) => {
                    const gPer90 = ((row.goals / row.minutes) * 90).toFixed(2);
                    const isPicked = pickedPlayer === row.player;

                    return (
                      <tr
                        key={row.id}
                        className="transition-colors hover:bg-ucl-surface-muted"
                      >
                        <td className="px-4 py-3 font-bold text-ucl-muted">
                          {String(row.rank).padStart(2, "0")}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2.5">
                            <span className="inline-flex w-10 justify-center rounded border border-ucl-border bg-ucl-bg py-0.5 text-[10px] font-bold text-ucl-accent">
                              {row.code}
                            </span>
                            <div>
                              <p className="text-sm font-semibold text-ucl-text">
                                {row.player}
                              </p>
                              <p className="text-[11px] text-ucl-muted sm:hidden">
                                {row.club}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="hidden px-4 py-3 text-ucl-muted sm:table-cell">
                          {row.club}
                        </td>
                        <td className="px-4 py-3 text-right text-sm font-extrabold text-ucl-accent">
                          {row.goals}
                        </td>
                        <td className="px-4 py-3 text-right text-ucl-muted">
                          {row.assists}
                        </td>
                        <td className="hidden px-4 py-3 text-right text-ucl-muted md:table-cell">
                          {gPer90}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <button
                            type="button"
                            onClick={() => handleSelectPick(row.player)}
                            className={`inline-flex items-center gap-1 rounded border px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                              isPicked
                                ? "border-ucl-accent bg-ucl-accent text-white"
                                : "border-ucl-border bg-ucl-surface text-ucl-muted hover:border-ucl-accent/60 hover:text-ucl-accent"
                            }`}
                          >
                            {isPicked && (
                              <Check className="h-3 w-3" aria-hidden="true" />
                            )}
                            <span>{isPicked ? "Picked" : "Pick"}</span>
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            ) : (
              <table className="w-full text-left text-xs">
                <thead className="border-b border-ucl-border bg-ucl-bg text-[11px] font-bold tracking-wider text-ucl-muted uppercase">
                  <tr>
                    <th className="px-4 py-3">Rank</th>
                    <th className="px-4 py-3">Player</th>
                    <th className="hidden px-4 py-3 md:table-cell">Clubs</th>
                    <th className="px-4 py-3 text-right">Apps</th>
                    <th className="px-4 py-3 text-right">Titles</th>
                    <th className="px-4 py-3 text-right text-ucl-accent">
                      Goals
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ucl-border tabular-nums">
                  {ALL_TIME_SCORERS.map((row) => (
                    <tr
                      key={row.id}
                      className="transition-colors hover:bg-ucl-surface-muted"
                    >
                      <td className="px-4 py-3 font-bold text-ucl-muted">
                        {String(row.rank).padStart(2, "0")}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2.5">
                          <span className="inline-flex w-10 justify-center rounded border border-ucl-border bg-ucl-bg py-0.5 text-[10px] font-bold text-ucl-accent">
                            {row.code}
                          </span>
                          <span className="text-sm font-semibold text-ucl-text">
                            {row.player}
                          </span>
                        </div>
                      </td>
                      <td className="hidden px-4 py-3 text-ucl-muted md:table-cell">
                        {row.club}
                      </td>
                      <td className="px-4 py-3 text-right text-ucl-muted">
                        {row.appearances}
                      </td>
                      <td className="px-4 py-3 text-right text-ucl-muted">
                        {row.titles}
                      </td>
                      <td className="px-4 py-3 text-right text-sm font-extrabold text-ucl-accent">
                        {row.goals}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
