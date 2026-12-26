import { Link } from "react-router-dom";
import Container from "../components/layout/Container";
import Button from "../components/ui/Button";

export default function Forbidden() {
  return (
    <section className="flex min-h-[calc(100vh-8.5rem)] items-center py-16">
      <Container className="max-w-lg text-center">
        <div className="rounded-lg border border-red-200 bg-ucl-surface p-8">
          <p className="text-xs font-bold tracking-[0.18em] text-ucl-live uppercase tabular-nums">
            HTTP 403 // RBAC GUARD
          </p>
          <h1 className="mt-2 text-2xl font-extrabold text-ucl-text">
            Administrator clearance required
          </h1>
          <p className="mt-2 text-sm text-ucl-muted">
            Your signed-in account does not hold the{" "}
            <span className="font-semibold text-ucl-text">admin</span> role
            required to open this route.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button as={Link} to="/dashboard">
              Back to Dashboard
            </Button>
            <Button as={Link} to="/clubs" variant="secondary">
              Browse Clubs Directory
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
