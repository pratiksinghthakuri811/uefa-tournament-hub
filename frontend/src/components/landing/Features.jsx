import Container from "../layout/Container";
import FeatureCard from "./FeatureCard";

const modules = [
  {
    title: "Clubs Directory & RBAC",
    tag: "PostgreSQL CRUD",
    to: "/clubs",
    description:
      "Search and filter registered UEFA clubs. Fans browse the ledger while admins create, edit, and remove club records.",
  },
  {
    title: "Fixtures & Matchday Desk",
    tag: "Schedule",
    to: "/fixtures",
    description:
      "Switch between League Phase results and knockout ties with kickoff times, venues, and favorite-club highlights.",
  },
  {
    title: "Golden Boot & All-Time Leaders",
    tag: "Analytics",
    to: "/scorers",
    description:
      "Compare 2025/26 scoring efficiency per 90 minutes against all-time European Cup legends and lock in your pick.",
  },
  {
    title: "Matchday Trivia Console",
    tag: "Interactive",
    to: "/trivia",
    description:
      "Answer five curated Champions League questions with instant historical notes and save your supporter rating.",
  },
];

export default function Features() {
  return (
    <section id="features" className="scroll-mt-16 py-14 sm:py-16">
      <Container>
        <div className="flex flex-col justify-between gap-3 border-b border-ucl-border pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.16em] text-ucl-gold uppercase">
              Broadcast Modules
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Built for matchnights and tournament management
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-slate-400">
            Structured workflows split between public matchday consoles and
            authenticated club &amp; user administration.
          </p>
        </div>

        <div className="mt-6 grid divide-y divide-ucl-border rounded-lg border border-ucl-border bg-ucl-surface sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {modules.map((mod, index) => (
            <div
              key={mod.title}
              className={index >= 2 ? "border-t border-ucl-border lg:border-t-0" : ""}
            >
              <FeatureCard
                number={index + 1}
                title={mod.title}
                tag={mod.tag}
                to={mod.to}
                description={mod.description}
              />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
