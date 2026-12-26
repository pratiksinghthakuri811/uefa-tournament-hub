import { Link } from "react-router-dom";
import Container from "../layout/Container";
import Button from "../ui/Button";

export default function CallToAction() {
  return (
    <section className="pb-16 sm:pb-20">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 rounded-lg border border-ucl-border border-l-4 border-l-ucl-accent bg-ucl-surface px-6 py-8 shadow-[0_1px_2px_rgba(21,23,28,0.04)] sm:flex-row sm:items-center sm:px-8">
          <div className="max-w-xl">
            <p className="text-[11px] font-bold tracking-[0.18em] text-ucl-accent uppercase">
              Matchday Access
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-ucl-text sm:text-[1.75rem]">
              Ready to step into the Broadcast Room?
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-ucl-muted sm:text-sm">
              Sign in as a fan to explore the PostgreSQL Clubs Directory, or use
              your administrator account to manage clubs and user roles.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Button as={Link} to="/register">
              Create Fan Account
            </Button>
            <Button as={Link} to="/login" variant="secondary">
              Sign In
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
