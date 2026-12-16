import { useState } from "react";
import Container from "../components/layout/Container";
import { MATCHDAY_FIXTURES } from "../data/tournamentData";
import { useAuth } from "../hooks/useAuth";

const STAGES = ["All", "Matchday 6", "Round of 16", "Quarter-Final"];
const STATUS_FILTERS = ["All", "Full Time", "Upcoming"];

export default function Fixtures() {
  const { user } = useAuth();
  const [stage, setStage] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const filtered = MATCHDAY_FIXTURES.filter((fx) => {
    if (stage !== "All" && fx.stage !== stage) return false;
    if (statusFilter !== "All" && fx.status !== statusFilter) return false;
    return true;
  });

  return (
    <section className="py-10 sm:py-12">
      <Container>
        <div className="flex flex-col justify-between gap-4 border-b border-ucl-border pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.16em] text-ucl-gold uppercase">
              2025–26 Matchweek Feed
            </p>
            <h1 className="mt-1.5 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Fixtures &amp; Results
            </h1>
            <p className="mt-1 text-xs text-slate-400 sm:text-sm">
              League Phase matchnights and knockout-round ties across Europe.
            </p>
          </div>
          {user?.favoriteClub && (
            <div className="rounded border border-ucl-gold/30 bg-ucl-gold/10 px-3 py-1.5 text-xs font-semibold text-ucl-gold">
              Highlighting {user.favoriteClub}
            </div>
          )}
        </div>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="group"
            aria-label="Filter fixtures by stage"
            className="flex flex-wrap gap-1.5"
          >
            {STAGES.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setStage(item)}
                className={`rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  stage === item
                    ? "border-ucl-gold bg-ucl-gold text-ucl-bg"
                    : "border-ucl-border bg-ucl-surface text-slate-300 hover:border-slate-500 hover:text-white"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <div
            role="group"
            aria-label="Filter fixtures by match status"
            className="flex gap-1.5"
          >
            {STATUS_FILTERS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setStatusFilter(item)}
                className={`rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  statusFilter === item
                    ? "border-slate-400 bg-ucl-surface-elevated text-white"
                    : "border-ucl-border bg-ucl-surface text-slate-400 hover:text-white"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 divide-y divide-ucl-border overflow-hidden rounded-lg border border-ucl-border bg-ucl-surface">
          {filtered.length === 0 ? (
            <p className="p-8 text-center text-xs text-slate-400">
              No fixtures match the selected stage and status.
            </p>
          ) : (
            filtered.map((fx) => {
              const isFavoriteTie =
                user?.favoriteClub &&
                (fx.home === user.favoriteClub || fx.away === user.favoriteClub);

              return (
                <div
                  key={fx.id}
                  className={`grid items-center gap-4 px-5 py-4 transition-colors hover:bg-white/[0.02] md:grid-cols-12 ${
                    isFavoriteTie ? "border-l-2 border-l-ucl-gold" : ""
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs md:col-span-3 md:flex-col md:items-start">
                    <span className="font-bold tracking-wider text-ucl-gold uppercase">
                      {fx.stage}
                    </span>
                    <span className="text-slate-400 tabular-nums">
                      {fx.date} • {fx.kickoff}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3 tabular-nums md:col-span-6">
                    <div className="flex flex-1 items-center justify-end gap-2 text-right">
                      <span className="text-sm font-semibold text-white">
                        {fx.home}
                      </span>
                      <span className="inline-flex w-10 justify-center rounded border border-ucl-border bg-ucl-bg py-0.5 text-[10px] font-bold text-slate-300">
                        {fx.homeCode}
                      </span>
                    </div>

                    <div className="min-w-20 rounded border border-ucl-border bg-ucl-bg px-3 py-1.5 text-center text-sm font-extrabold text-ucl-gold">
                      {fx.status === "Full Time"
                        ? `${fx.homeScore} - ${fx.awayScore}`
                        : "vs"}
                    </div>

                    <div className="flex flex-1 items-center gap-2 text-left">
                      <span className="inline-flex w-10 justify-center rounded border border-ucl-border bg-ucl-bg py-0.5 text-[10px] font-bold text-slate-300">
                        {fx.awayCode}
                      </span>
                      <span className="text-sm font-semibold text-white">
                        {fx.away}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 text-xs text-slate-400 md:col-span-3 md:justify-end">
                    <span>{fx.venue}</span>
                    <span
                      className={`rounded border px-2 py-0.5 text-[10px] font-bold uppercase ${
                        fx.status === "Full Time"
                          ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                          : "border-ucl-border bg-ucl-bg text-slate-300"
                      }`}
                    >
                      {fx.status === "Full Time" ? "FT" : "SCHED"}
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </Container>
    </section>
  );
}
