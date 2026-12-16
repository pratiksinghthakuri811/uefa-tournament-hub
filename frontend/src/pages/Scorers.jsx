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
            <p className="text-xs font-bold tracking-[0.16em] text-ucl-gold uppercase">
              Scoring Telemetry
            </p>
            <h1 className="mt-1.5 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Golden Boot &amp; All-Time Leaders
            </h1>
            <p className="mt-1 text-xs text-slate-400 sm:text-sm">
              Track 2025/26 Champions League scoring efficiency and European Cup
              milestones.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 rounded border border-ucl-gold/40 bg-ucl-gold/10 px-3 py-1.5 text-xs">
            <span className="text-slate-300">Your Golden Boot Pick:</span>
            <span className="font-bold text-ucl-gold">{pickedPlayer}</span>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setTab("season")}
            className={`rounded-md border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              tab === "season"
                ? "border-ucl-gold bg-ucl-gold text-ucl-bg"
                : "border-ucl-border bg-ucl-surface text-slate-300 hover:text-white"
            }`}
          >
            2025/26 Golden Boot Race
          </button>
          <button
            type="button"
            onClick={() => setTab("alltime")}
            className={`rounded-md border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              tab === "alltime"
                ? "border-ucl-gold bg-ucl-gold text-ucl-bg"
                : "border-ucl-border bg-ucl-surface text-slate-300 hover:text-white"
            }`}
          >
            All-Time UCL Top Scorers
          </button>
        </div>

        <div className="mt-6 overflow-hidden rounded-lg border border-ucl-border bg-ucl-surface">
          <div className="overflow-x-auto">
            {tab === "season" ? (
              <table className="w-full text-left text-xs">
                <thead className="border-b border-ucl-border bg-ucl-bg text-[11px] font-bold tracking-wider text-slate-400 uppercase">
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
                        className="transition-colors hover:bg-white/[0.02]"
                      >
                        <td className="px-4 py-3 font-bold text-slate-500">
                          {String(row.rank).padStart(2, "0")}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2.5">
                            <span className="inline-flex w-10 justify-center rounded border border-ucl-border bg-ucl-bg py-0.5 text-[10px] font-bold text-ucl-gold">
                              {row.code}
                            </span>
                            <div>
                              <p className="text-sm font-semibold text-white">
                                {row.player}
                              </p>
                              <p className="text-[11px] text-slate-400 sm:hidden">
                                {row.club}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="hidden px-4 py-3 text-slate-300 sm:table-cell">
                          {row.club}
                        </td>
                        <td className="px-4 py-3 text-right text-sm font-extrabold text-ucl-gold">
                          {row.goals}
                        </td>
                        <td className="px-4 py-3 text-right text-slate-300">
                          {row.assists}
                        </td>
                        <td className="hidden px-4 py-3 text-right text-slate-300 md:table-cell">
                          {gPer90}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <button
                            type="button"
                            onClick={() => handleSelectPick(row.player)}
                            className={`inline-flex items-center gap-1 rounded border px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                              isPicked
                                ? "border-ucl-gold bg-ucl-gold text-ucl-bg"
                                : "border-ucl-border bg-ucl-input text-slate-300 hover:border-ucl-gold/50 hover:text-ucl-gold"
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
                <thead className="border-b border-ucl-border bg-ucl-bg text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                  <tr>
                    <th className="px-4 py-3">Rank</th>
                    <th className="px-4 py-3">Player</th>
                    <th className="hidden px-4 py-3 md:table-cell">Clubs</th>
                    <th className="px-4 py-3 text-right">Apps</th>
                    <th className="px-4 py-3 text-right">Titles</th>
                    <th className="px-4 py-3 text-right text-ucl-gold">
                      Goals
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ucl-border tabular-nums">
                  {ALL_TIME_SCORERS.map((row) => (
                    <tr
                      key={row.id}
                      className="transition-colors hover:bg-white/[0.02]"
                    >
                      <td className="px-4 py-3 font-bold text-slate-500">
                        {String(row.rank).padStart(2, "0")}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2.5">
                          <span className="inline-flex w-10 justify-center rounded border border-ucl-border bg-ucl-bg py-0.5 text-[10px] font-bold text-ucl-gold">
                            {row.code}
                          </span>
                          <span className="text-sm font-semibold text-white">
                            {row.player}
                          </span>
                        </div>
                      </td>
                      <td className="hidden px-4 py-3 text-slate-400 md:table-cell">
                        {row.club}
                      </td>
                      <td className="px-4 py-3 text-right text-slate-300">
                        {row.appearances}
                      </td>
                      <td className="px-4 py-3 text-right text-slate-300">
                        {row.titles}
                      </td>
                      <td className="px-4 py-3 text-right text-sm font-extrabold text-ucl-gold">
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
