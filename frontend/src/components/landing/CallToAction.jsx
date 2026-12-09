import { Link } from "react-router-dom";
import Container from "../layout/Container";
import Button from "../ui/Button";

export default function CallToAction() {
  return (
    <section className="pb-16 sm:pb-20">
      <Container>
        <div className="relative overflow-hidden rounded-3xl border border-ucl-gold/30 bg-gradient-to-br from-ucl-surface-elevated via-ucl-surface to-ucl-bg px-6 py-12 text-center shadow-2xl shadow-black/40 sm:px-12">
          <p className="text-xs font-bold tracking-[0.16em] text-ucl-gold uppercase">
            Ready For Matchday
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Join the UEFA Tournament Hub
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-slate-300 sm:text-base">
            Create your free supporter profile to save Golden Boot projections,
            track your club, and unlock matchday trivia.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button as={Link} to="/register">
              Create Fan Account
            </Button>
            <Button as={Link} to="/terms" variant="secondary">
              Read Terms &amp; Conditions
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
