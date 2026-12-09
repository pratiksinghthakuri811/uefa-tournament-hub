import { Trophy } from "lucide-react";
import Container from "../layout/Container";

const clubHonors = [
  { rank: "01", club: "Real Madrid", country: "Spain", titles: 15 },
  { rank: "02", club: "AC Milan", country: "Italy", titles: 7 },
  { rank: "03", club: "Bayern Munich", country: "Germany", titles: 6 },
  { rank: "04", club: "Liverpool FC", country: "England", titles: 6 },
  { rank: "05", club: "FC Barcelona", country: "Spain", titles: 5 },
  { rank: "06", club: "Ajax", country: "Netherlands", titles: 4 },
];

export default function TrophyLeaders() {
  return (
    <section
      id="honors"
      className="scroll-mt-20 border-y border-ucl-border/70 bg-ucl-surface/40 py-16 sm:py-20"
    >
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-bold tracking-[0.16em] text-ucl-gold uppercase">
              European Cup Heritage
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Most UEFA Champions League Titles
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
              Pick your favorite European club when you register and follow
              historic trophy counts, head-to-head records, and knockout paths
              from one dashboard.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-ucl-border bg-ucl-surface shadow-xl shadow-black/30">
              <div className="flex items-center justify-between border-b border-ucl-border px-5 py-3.5 text-xs font-bold tracking-wider text-slate-400 uppercase">
                <span>Clubs</span>
                <span className="flex items-center gap-1.5 text-ucl-gold">
                  <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Titles</span>
                </span>
              </div>
              <div className="divide-y divide-ucl-border/70">
                {clubHonors.map((item) => (
                  <div
                    key={item.club}
                    className="flex items-center justify-between px-5 py-3.5 transition-colors hover:bg-white/[0.02]"
                  >
                    <div className="flex items-center gap-4">
                      <span className="w-6 text-xs font-bold text-slate-500">
                        {item.rank}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-white">
                          {item.club}
                        </p>
                        <p className="text-xs text-slate-400">{item.country}</p>
                      </div>
                    </div>
                    <span className="rounded-lg bg-ucl-gold/10 px-3 py-1 text-base font-extrabold text-ucl-gold">
                      {item.titles}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
