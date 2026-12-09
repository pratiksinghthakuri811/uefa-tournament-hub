import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, Trophy } from "lucide-react";
import Container from "../layout/Container";
import Button from "../ui/Button";
import landingStadium from "../../assets/landing-stadium.jpg";

const heroStats = [
  { value: "140", label: "All-Time Top Goals" },
  { value: "15", label: "Club Trophy Record" },
  { value: "36", label: "League Phase Clubs" },
  { value: "5 Qs", label: "Matchday Trivia" },
];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-ucl-border/70 bg-ucl-bg py-14 sm:py-20 lg:py-24"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 20%, rgba(236, 195, 77, 0.22), transparent 45%), radial-gradient(circle at 80% 10%, rgba(56, 189, 248, 0.14), transparent 40%)`,
        }}
      />
      <Container className="relative grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-ucl-gold/30 bg-ucl-gold/10 px-3.5 py-1 text-xs font-bold tracking-wider text-ucl-gold uppercase">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>UEFA Champions League Companion</span>
          </div>

          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            European Glory,{" "}
            <span className="text-ucl-gold">Tracked in One Hub.</span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Follow all-time top scorers, club trophy counts, Golden Boot
            projections, and matchday trivia streaks inside a fast, secure fan
            portal built for Champions League nights.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button as={Link} to="/register" className="sm:min-w-48">
              <span>Create Fan Account</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button as={Link} to="/login" variant="secondary">
              Sign In to UCL Hub
            </Button>
            <Button as="a" href="#features" variant="ghost">
              Explore Features
            </Button>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {heroStats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-ucl-border bg-ucl-surface/80 px-4 py-3"
              >
                <p className="text-xl font-extrabold text-ucl-gold">
                  {stat.value}
                </p>
                <p className="mt-0.5 text-xs text-slate-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-2xl border border-ucl-border bg-ucl-surface shadow-2xl shadow-black/50">
            <img
              src={landingStadium}
              alt="European football stadium illuminated under night floodlights"
              className="aspect-video w-full object-cover sm:aspect-[4/3]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ucl-bg via-ucl-bg/40 to-transparent" />
            <div className="relative -mt-20 p-6">
              <div className="flex items-center gap-2 text-xs font-bold tracking-widest text-ucl-gold uppercase">
                <Trophy className="h-4 w-4" aria-hidden="true" />
                <span>Matchday Spotlight</span>
              </div>
              <h2 className="mt-2 text-xl font-bold text-white">
                Road to the European Cup
              </h2>
              <p className="mt-1 text-sm text-slate-300">
                Save your favorite club, lock in Golden Boot predictions, and
                compete on weekly Champions League trivia.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
