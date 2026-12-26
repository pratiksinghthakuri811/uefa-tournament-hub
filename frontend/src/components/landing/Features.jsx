import Container from "../layout/Container";
import FeatureCard from "./FeatureCard";

const modules = [
  {
    title: "Clubs Directory & Dossiers",
    tag: "Admin CRUD + PDF",
    to: "/clubs",
    description:
      "Search, follow clubs, and unlock scouting dossier PDFs. Admins manage club entries, PDF uploads, and follower lists.",
  },
  {
    title: "Fixtures & Match Briefs",
    tag: "PostgreSQL Schedule",
    to: "/fixtures",
    description:
      "Live database fixtures with stage filters, favorite-club highlights, admin CRUD controls, and downloadable match brief PDFs.",
  },
  {
    title: "Matchday Score Predictions",
    tag: "User & Admin CRUD",
    to: "/predictions",
    description:
      "Supporters log, edit, and delete score calls per tie while admins review and moderate predictions across the hub.",
  },
  {
    title: "Scorers, Trivia & Profile",
    tag: "Identity + Uploads",
    to: "/profile",
    description:
      "Mandatory supporter profile pictures with JPG/PNG/WebP validation, optional admin avatars, Golden Boot picks, and trivia.",
  },
];

export default function Features() {
  return (
    <section id="features" className="scroll-mt-16 py-16 sm:py-20">
      <Container>
        <div className="flex flex-col justify-between gap-3 border-b border-ucl-border pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-bold tracking-[0.18em] text-ucl-accent uppercase">
              Broadcast Modules
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-ucl-text sm:text-3xl">
              Built for matchnights and tournament management
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-ucl-muted sm:text-sm">
            Structured workflows split between public matchday consoles and
            authenticated club &amp; user administration.
          </p>
        </div>

        <div className="mt-7 grid overflow-hidden rounded-lg border border-ucl-border bg-ucl-surface shadow-[0_1px_2px_rgba(21,23,28,0.04)] sm:grid-cols-2 lg:grid-cols-4">
          {modules.map((mod, index) => (
            <div
              key={mod.title}
              className={`border-ucl-border ${
                index > 0 ? "border-t sm:border-t-0" : ""
              } ${index % 2 === 1 ? "sm:border-l" : ""} ${
                index >= 2 ? "sm:border-t lg:border-t-0" : ""
              } ${index > 0 ? "lg:border-l" : ""}`}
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
