import { Link } from "react-router-dom";
import Container from "../layout/Container";
import Button from "../ui/Button";

export default function CallToAction() {
  return (
    <section className="pb-14 sm:pb-16">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 rounded-lg border border-ucl-gold/30 bg-ucl-surface px-6 py-8 sm:flex-row sm:items-center sm:px-8">
          <div className="max-w-xl">
            <p className="text-xs font-bold tracking-[0.16em] text-ucl-gold uppercase">
              Matchday Access
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-white">
              Ready to step into the Broadcast Room?
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-400 sm:text-sm">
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
