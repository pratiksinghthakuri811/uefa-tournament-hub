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
      <div className="border-b border-ucl-border bg-ucl-surface-muted">
        <Container className="flex flex-wrap items-center justify-between gap-3 py-2.5 text-[11px] font-semibold tracking-wider uppercase">
          <span className="inline-flex items-center gap-2 text-ucl-accent">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-ucl-live"
            />
            <span>UCL Broadcast Desk</span>
          </span>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-ucl-muted tabular-nums">
            {liveMatches.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </Container>
      </div>

      <Container className="grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <p className="text-[11px] font-bold tracking-[0.2em] text-ucl-accent uppercase">
            UEFA Champions League // 2025–26 Companion
          </p>

          <h1 className="mt-3.5 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-ucl-text sm:text-5xl lg:text-[3.25rem]">
            Every club, fixture, and Golden Boot race on one broadcast desk.
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-ucl-muted sm:text-base">
            Explore Europe&apos;s club honors ledger, track matchday fixtures and
            top scorers, test your Champions League recall, and manage the
            official clubs directory with role-based access control.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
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

          <div className="mt-10 grid grid-cols-2 divide-y divide-ucl-border overflow-hidden rounded-lg border border-ucl-border bg-ucl-surface shadow-[0_1px_2px_rgba(21,23,28,0.04)] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            {heroStats.map((stat) => (
              <div key={stat.label} className="px-4 py-3.5">
                <p className="font-display text-2xl font-semibold text-ucl-accent tabular-nums">
                  {stat.value}
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-ucl-muted">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-lg border border-ucl-border bg-ucl-surface shadow-[0_10px_30px_-12px_rgba(19,41,75,0.14)]">
            <div className="flex items-center justify-between border-b border-ucl-border bg-ucl-surface-muted px-4 py-2.5 text-[11px] font-bold tracking-wider uppercase">
              <span className="text-ucl-accent">Stadium Feed</span>
              <span className="text-ucl-muted tabular-nums">KO 21:00 CET</span>
            </div>
            <div className="overflow-hidden bg-ucl-bg">
              <img
                src={landingStadium}
                alt="European football stadium illuminated under night floodlights"
                className="aspect-video w-full object-cover"
              />
            </div>
            <div className="divide-y divide-ucl-border border-t border-ucl-border text-xs">
              <div className="flex items-center justify-between px-4 py-3">
                <span className="text-ucl-muted">Directory Access</span>
                <span className="font-semibold text-ucl-text">
                  PostgreSQL CRUD + Admin RBAC
                </span>
              </div>
              <div className="flex items-center justify-between px-4 py-3">
                <span className="text-ucl-muted">Supporter Modules</span>
                <span className="font-semibold text-ucl-text">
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
