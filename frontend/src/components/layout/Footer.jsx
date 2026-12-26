import { Link } from "react-router-dom";
import Container from "./Container";

const currentYear = new Date().getFullYear();

const links = [
  { to: "/fixtures", label: "Fixtures" },
  { to: "/scorers", label: "Scorers" },
  { to: "/trivia", label: "Trivia" },
  { to: "/terms", label: "Terms" },
  { to: "/terms#privacy", label: "Privacy" },
];

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-ucl-border bg-ucl-surface">
      <Container className="flex flex-col gap-4 py-8 text-xs text-ucl-muted sm:flex-row sm:items-center sm:justify-between sm:text-sm">
        <p>
          &copy; {currentYear} UCL Hub. Not affiliated with UEFA.
        </p>

        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
          {links.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className="hover:text-ucl-text hover:underline underline-offset-4"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </Container>
    </footer>
  );
}