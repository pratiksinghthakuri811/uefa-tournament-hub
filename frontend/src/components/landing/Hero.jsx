import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Container from "../layout/Container";
import Button from "../ui/Button";
import landingStadium from "../../assets/landing-stadium.jpg";

const heroStats = [
  { value: "36", label: "League Phase Clubs" },
  { value: "15", label: "Club Record Titles" },
  { value: "140", label: "All-Time Scorer Mark" },
  { value: "05", label: "Matchday Trivia Qs" },
];

const liveMatches = [
  "RMA 3 - 1 ACM (FT)",
  "BAY 2 - 2 FCB (FT)",
  "LIV 2 - 0 INT (FT)",
  "MCI vs RMA — 04 MAR 21:00 CET",
];

export default function Hero() {
  return (
    <section id="top" className="border-b border-ucl-border bg-ucl-bg">
      <div className="border-b border-ucl-border bg-ucl-surface">
        <Container className="flex flex-wrap items-center justify-between gap-3 py-2 text-[11px] font-semibold tracking-wider uppercase">
          <span className="text-ucl-gold">UCL Broadcast Desk</span>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-slate-400 tabular-nums">
            {liveMatches.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </Container>
      </div>

      <Container className="grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <p className="text-xs font-bold tracking-[0.18em] text-ucl-gold uppercase">
            UEFA Champions League // 2025–26 Companion
          </p>

          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Every club, fixture, and Golden Boot race on one broadcast desk.
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Explore Europe&apos;s club honors ledger, track matchday fixtures and
            top scorers, test your Champions League recall, and manage the
            official clubs directory with role-based access control.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Button as={Link} to="/clubs">
              <span>Open Clubs Directory</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button as={Link} to="/fixtures" variant="secondary">
              View Matchday Fixtures
            </Button>
            <Button as={Link} to="/scorers" variant="ghost">
              Golden Boot Table
            </Button>
          </div>

          <div className="mt-8 grid grid-cols-2 divide-y divide-ucl-border border border-ucl-border bg-ucl-surface sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            {heroStats.map((stat) => (
              <div key={stat.label} className="px-4 py-3">
                <p className="text-xl font-extrabold text-ucl-gold tabular-nums">
                  {stat.value}
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-slate-400">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-lg border border-ucl-border bg-ucl-surface">
            <div className="flex items-center justify-between border-b border-ucl-border px-4 py-2.5 text-[11px] font-bold tracking-wider uppercase">
              <span className="text-ucl-gold">Stadium Feed</span>
              <span className="text-slate-400 tabular-nums">KO 21:00 CET</span>
            </div>
            <img
              src={landingStadium}
              alt="European football stadium illuminated under night floodlights"
              className="aspect-video w-full object-cover"
            />
            <div className="divide-y divide-ucl-border border-t border-ucl-border text-xs">
              <div className="flex items-center justify-between px-4 py-2.5">
                <span className="text-slate-400">Directory Access</span>
                <span className="font-semibold text-white">
                  PostgreSQL CRUD + Admin RBAC
                </span>
              </div>
              <div className="flex items-center justify-between px-4 py-2.5">
                <span className="text-slate-400">Supporter Modules</span>
                <span className="font-semibold text-white">
                  Fixtures, Scorers, Trivia
                </span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
