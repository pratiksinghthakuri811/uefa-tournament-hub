import { Link } from "react-router-dom";
import Container from "./Container";

const currentYear = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="border-t border-ucl-border bg-ucl-bg py-6">
      <Container className="flex flex-col items-start justify-between gap-4 text-xs text-slate-400 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <p className="font-bold tracking-wider text-ucl-gold uppercase">
            UCL HUB // BROADCAST ROOM
          </p>
          <p>
            &copy; {currentYear} UEFA Tournament Hub. Built with Express,
            PostgreSQL &amp; React.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-5">
          <Link to="/fixtures" className="transition-colors hover:text-ucl-gold">
            Fixtures
          </Link>
          <Link to="/scorers" className="transition-colors hover:text-ucl-gold">
            Scorers
          </Link>
          <Link to="/trivia" className="transition-colors hover:text-ucl-gold">
            Trivia
          </Link>
          <Link
            to="/terms#privacy"
            className="transition-colors hover:text-ucl-gold"
          >
            Privacy
          </Link>
          <Link to="/terms" className="transition-colors hover:text-ucl-gold">
            Terms
          </Link>
        </div>
      </Container>
    </footer>
  );
}
