import { Link } from "react-router-dom";
import { ArrowLeft, FileText, Lock, ShieldCheck, Trophy } from "lucide-react";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";

const sections = [
  {
    id: "acceptance",
    number: "01",
    title: "Acceptance of Terms",
    body: [
      "By accessing or creating an account on UEFA Tournament Hub (UCL Hub), you agree to be bound by these Terms and Conditions and any guidelines published within the application.",
      "If you do not agree with any part of these terms, please discontinue use of the platform before registering an account.",
    ],
  },
  {
    id: "academic-disclaimer",
    number: "02",
    title: "Academic Project & Non-Affiliation Disclaimer",
    body: [
      "UEFA Tournament Hub is an independent academic student web development project created for educational and portfolio demonstration purposes.",
      "Club names, historical Champions League trophy statistics, player goal milestones, and tournament references are presented for informational and fan-engagement purposes only. This site is not affiliated with, endorsed by, or sponsored by UEFA or any football club.",
    ],
  },
  {
    id: "accounts",
    number: "03",
    title: "Fan Accounts & Authentication Security",
    body: [
      "To save Golden Boot picks, matchday trivia scores, and favorite club preferences, you must register with a valid email address, a display name (at least 2 characters), and a password of at least 8 characters including a number.",
      "Passwords are hashed securely before storage and authenticated sessions are maintained using HTTP-only JWT cookies. You are responsible for keeping your login credentials confidential.",
    ],
  },
  {
    id: "fair-play",
    number: "04",
    title: "Acceptable Use & Community Fair Play",
    body: [
      "You agree to use UCL Hub responsibly and refrain from automated scraping, brute-force authentication attempts, unauthorized API probing, or submitting abusive display names.",
      "Accounts found attempting to bypass backend middleware protections or interfere with service availability may be restricted or removed.",
    ],
  },
  {
    id: "privacy",
    number: "05",
    title: "Privacy & Data Handling Notice",
    body: [
      "We collect only the information required to operate your supporter profile: display name, normalized email address, password hash, assigned role ('fan' or 'admin'), and optional favorite UCL club.",
      "Your session token cookie is strictly used for authentication and is cleared immediately when you sign out. We do not sell or share personal account data with third-party advertisers.",
    ],
  },
  {
    id: "updates",
    number: "06",
    title: "Service Availability & Updates",
    body: [
      "Features such as live Golden Boot projections, matchday trivia badges, and tournament dashboards may evolve across development sprints.",
      "We reserve the right to update these Terms and Conditions as new capabilities are introduced. Continued use of the application after updates constitutes acceptance of the revised terms.",
    ],
  },
];

export default function Terms() {
  return (
    <section className="py-12 sm:py-16">
      <Container className="max-w-4xl">
        <div className="mb-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-ucl-gold transition-colors hover:text-ucl-gold-hover"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>

        <Card className="p-6 sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ucl-border pb-6">
            <div>
              <p className="text-[11px] font-bold tracking-[0.16em] text-ucl-gold uppercase">
                Legal &amp; Platform Guidelines
              </p>
              <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Terms &amp; Conditions
              </h1>
              <p className="mt-2 text-sm text-slate-400">
                Governing the use of UEFA Tournament Hub (UCL Hub) fan accounts,
                tournament stats, and trivia features.
              </p>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full border border-ucl-gold/30 bg-ucl-gold/10 px-3.5 py-1.5 text-xs font-semibold text-ucl-gold">
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Effective Sprint 2 • 2026</span>
            </span>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-ucl-border bg-ucl-bg/60 p-4">
              <ShieldCheck
                className="h-5 w-5 text-ucl-gold"
                aria-hidden="true"
              />
              <p className="mt-2 text-sm font-semibold text-white">
                Cookie Security
              </p>
              <p className="mt-1 text-xs text-slate-400">
                HTTP-only JWT sessions &amp; bcrypt password hashing.
              </p>
            </div>
            <div className="rounded-xl border border-ucl-border bg-ucl-bg/60 p-4">
              <Trophy className="h-5 w-5 text-ucl-gold" aria-hidden="true" />
              <p className="mt-2 text-sm font-semibold text-white">
                Academic Showcase
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Built as a full-stack student project for tournament fans.
              </p>
            </div>
            <div className="rounded-xl border border-ucl-border bg-ucl-bg/60 p-4">
              <Lock className="h-5 w-5 text-ucl-gold" aria-hidden="true" />
              <p className="mt-2 text-sm font-semibold text-white">
                Minimal Data
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Only profile name, email, role, and club preference stored.
              </p>
            </div>
          </div>

          <div className="mt-8 space-y-8">
            {sections.map((section) => (
              <article
                key={section.id}
                id={section.id}
                className="scroll-mt-24 border-l-2 border-ucl-border pl-5 transition-colors hover:border-ucl-gold"
              >
                <div className="flex items-baseline gap-2.5">
                  <span className="text-xs font-bold text-ucl-gold">
                    {section.number}
                  </span>
                  <h2 className="text-lg font-bold text-white">
                    {section.title}
                  </h2>
                </div>
                <div className="mt-2.5 space-y-2.5 text-sm leading-relaxed text-slate-300">
                  {section.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-ucl-border pt-6 sm:flex-row sm:items-center">
            <p className="text-xs text-slate-400">
              Ready to create your supporter profile under these terms?
            </p>
            <div className="flex flex-wrap gap-3">
              <Button as={Link} to="/login" variant="secondary">
                Sign In
              </Button>
              <Button as={Link} to="/register">
                Accept &amp; Create Account
              </Button>
            </div>
          </div>
        </Card>
      </Container>
    </section>
  );
}
