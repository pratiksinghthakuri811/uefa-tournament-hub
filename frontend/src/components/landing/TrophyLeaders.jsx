import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Container from "../layout/Container";
import Button from "../ui/Button";

const clubHonors = [
  { rank: "01", code: "RMA", club: "Real Madrid", country: "Spain", titles: 15 },
  { rank: "02", code: "ACM", club: "AC Milan", country: "Italy", titles: 7 },
  { rank: "03", code: "BAY", club: "Bayern Munich", country: "Germany", titles: 6 },
  { rank: "04", code: "LIV", club: "Liverpool FC", country: "England", titles: 6 },
  { rank: "05", code: "FCB", club: "FC Barcelona", country: "Spain", titles: 5 },
  { rank: "06", code: "AJA", club: "Ajax", country: "Netherlands", titles: 4 },
];

export default function TrophyLeaders() {
  return (
    <section
      id="honors"
      className="scroll-mt-16 border-y border-ucl-border bg-ucl-surface/50 py-14 sm:py-16"
    >
      <Container>
        <div className="grid items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-bold tracking-[0.16em] text-ucl-gold uppercase">
              European Cup Heritage
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              All-Time Trophy Ledger
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Six clubs account for 43 European Cup triumphs. Sign in to open
              the full PostgreSQL directory, filter by knockout stage, or manage
              entries as a hub administrator.
            </p>
            <div className="mt-6">
              <Button as={Link} to="/clubs" variant="outline">
                <span>Inspect Full Club Ledger</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-lg border border-ucl-border bg-ucl-surface">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-ucl-border bg-ucl-bg text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                  <tr>
                    <th className="px-4 py-3">Pos</th>
                    <th className="px-4 py-3">Club</th>
                    <th className="hidden px-4 py-3 sm:table-cell">Nation</th>
                    <th className="px-4 py-3 text-right text-ucl-gold">
                      Titles
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ucl-border tabular-nums">
                  {clubHonors.map((item) => (
                    <tr
                      key={item.club}
                      className="transition-colors hover:bg-white/[0.02]"
                    >
                      <td className="px-4 py-3 font-bold text-slate-500">
                        {item.rank}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2.5">
                          <span className="inline-flex w-10 justify-center rounded border border-ucl-border bg-ucl-bg py-0.5 text-[10px] font-bold text-ucl-gold">
                            {item.code}
                          </span>
                          <span className="text-sm font-semibold text-white">
                            {item.club}
                          </span>
                        </div>
                      </td>
                      <td className="hidden px-4 py-3 text-slate-400 sm:table-cell">
                        {item.country}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="inline-flex items-center gap-3">
                          <div className="hidden h-1.5 w-20 overflow-hidden rounded-full bg-ucl-bg sm:block">
                            <div
                              className="h-full bg-ucl-gold"
                              style={{ width: `${(item.titles / 15) * 100}%` }}
                            />
                          </div>
                          <span className="w-6 text-right text-sm font-extrabold text-ucl-gold">
                            {item.titles}
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
