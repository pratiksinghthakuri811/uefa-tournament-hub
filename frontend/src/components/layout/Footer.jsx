import { Link } from "react-router-dom";
import Container from "./Container";

const currentYear = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="border-t border-ucl-border/80 bg-ucl-bg py-6">
      <Container className="flex flex-col items-start justify-between gap-4 text-xs text-slate-400 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <p className="font-bold tracking-wider text-ucl-gold uppercase">
            UCL HUB
          </p>
          <p>
            &copy; {currentYear} UEFA Champions League Tournament Hub. Academic
            Student Project.
          </p>
        </div>
        <div className="flex items-center gap-6">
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
