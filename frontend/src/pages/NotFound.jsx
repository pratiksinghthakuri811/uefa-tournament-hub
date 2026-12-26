import { Link } from "react-router-dom";
import Container from "../components/layout/Container";
import Button from "../components/ui/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-[65vh] items-center py-16">
      <Container className="text-center">
        <p className="text-sm font-bold tracking-[0.2em] text-ucl-accent uppercase">
          404 • Offside
        </p>
        <h1 className="mt-3 text-4xl font-extrabold text-ucl-text sm:text-5xl">
          Page not found
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm text-ucl-muted">
          The tournament page you&apos;re looking for doesn&apos;t exist or has
          moved.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Button as={Link} to="/">
            Return Home
          </Button>
          <Button as={Link} to="/login" variant="secondary">
            Sign In
          </Button>
        </div>
      </Container>
    </section>
  );
}
