import { Trophy, Shield, Mail, Sparkles } from "lucide-react";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import { useAuth } from "../hooks/useAuth";

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <section className="py-12 sm:py-16">
      <Container>
        <div className="border-l-4 border-ucl-gold pl-4">
          <p className="text-xs font-bold tracking-[0.16em] text-ucl-gold uppercase">
            Supporter Hub
          </p>
          <h1 className="mt-1 text-3xl font-extrabold text-white">
            Welcome, {user.name}
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Your authenticated UEFA Tournament Hub profile is active.
          </p>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <Card>
            <div className="flex items-center gap-3 text-ucl-gold">
              <Mail className="h-5 w-5" aria-hidden="true" />
              <h2 className="text-sm font-bold uppercase tracking-wider">
                Account Email
              </h2>
            </div>
            <p className="mt-3 text-base font-semibold text-white">
              {user.email}
            </p>
          </Card>

          <Card>
            <div className="flex items-center gap-3 text-ucl-gold">
              <Trophy className="h-5 w-5" aria-hidden="true" />
              <h2 className="text-sm font-bold uppercase tracking-wider">
                Favorite UCL Club
              </h2>
            </div>
            <p className="mt-3 text-base font-semibold text-white">
              {user.favoriteClub || "Not selected yet"}
            </p>
          </Card>

          <Card>
            <div className="flex items-center gap-3 text-ucl-gold">
              <Shield className="h-5 w-5" aria-hidden="true" />
              <h2 className="text-sm font-bold uppercase tracking-wider">
                Member Role
              </h2>
            </div>
            <p className="mt-3 inline-flex items-center gap-2 text-base font-semibold capitalize text-white">
              <Sparkles className="h-4 w-4 text-ucl-gold" aria-hidden="true" />
              <span>{user.role}</span>
            </p>
          </Card>
        </div>
      </Container>
    </section>
  );
}
