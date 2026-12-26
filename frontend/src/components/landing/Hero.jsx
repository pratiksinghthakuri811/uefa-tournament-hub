import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Container from "../layout/Container";
import Button from "../ui/Button";

export default function Hero() {
  return (
    <section id="top" className="border-b border-ucl-border bg-ucl-bg">
      <Container className="grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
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
        </div>

        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-lg border border-ucl-border bg-ucl-surface shadow-[0_10px_30px_-12px_rgba(19,41,75,0.14)]">
            <video
              src="/hero-video.mp4"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              aria-label="UEFA Champions League matchnight highlights"
              className="aspect-video w-full object-cover"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
