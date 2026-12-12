import {
  CalendarClock,
  Flame,
  Hash,
  LogOut,
  Mail,
  Shield,
  Sparkles,
  Trophy,
  User,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import Container from "../components/layout/Container";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import { useAuth } from "../hooks/useAuth";

const clubTitles = {
  "Real Madrid": "15 UCL Titles",
  "AC Milan": "7 UCL Titles",
  "Bayern Munich": "6 UCL Titles",
  "Liverpool FC": "6 UCL Titles",
  "FC Barcelona": "5 UCL Titles",
  Ajax: "4 UCL Titles",
  "Inter Milan": "3 UCL Titles",
  "Manchester United": "3 UCL Titles",
  Juventus: "2 UCL Titles",
  Chelsea: "2 UCL Titles",
  Porto: "2 UCL Titles",
};

const hubModules = [
  {
    icon: Trophy,
    title: "Club Trophy Leaderboard",
    status: "Synced to Profile",
    description:
      "Follow Europe's most decorated clubs and compare all-time European Cup wins.",
  },
  {
    icon: Flame,
    title: "Golden Boot Projections",
    status: "Upcoming Sprint",
    description:
      "Track top Champions League goal scorers and live goal-per-90 matchday form.",
  },
  {
    icon: Sparkles,
    title: "UCL Matchday Trivia",
    status: "Upcoming Sprint",
    description:
      "Test your Champions League knowledge and build supporter streaks each matchweek.",
  },
];

function formatCreatedAt(value) {
  if (!value) {
    return {
      dateTime: "Unavailable",
      dateOnly: "Unavailable",
      timeOnly: "Unavailable",
    };
  }

  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    return {
      dateTime: String(value),
      dateOnly: String(value),
      timeOnly: "",
    };
  }

  return {
    dateTime: parsed.toLocaleString(undefined, {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    }),
    dateOnly: parsed.toLocaleDateString(undefined, {
      year: "numeric",
      month: "long",
      day: "numeric",
    }),
    timeOnly: parsed.toLocaleTimeString(undefined, {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    }),
  };
}

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const created = formatCreatedAt(user.createdAt);
  const clubBadge = clubTitles[user.favoriteClub] || "European Contender";

  async function handleLogout() {
    await logout();
    navigate("/login", { replace: true });
  }

  return (
    <section className="py-12 sm:py-16">
      <Container>
        <div className="flex flex-col gap-6 rounded-2xl border border-ucl-border bg-ucl-surface p-6 shadow-xl shadow-black/30 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="border-l-4 border-ucl-gold pl-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <p className="text-xs font-bold tracking-[0.16em] text-ucl-gold uppercase">
                UEFA Tournament Hub Dashboard
              </p>
              <span className="inline-flex items-center gap-1 rounded-full border border-ucl-gold/40 bg-ucl-gold/10 px-2.5 py-0.5 text-[11px] font-semibold capitalize text-ucl-gold">
                <Shield className="h-3 w-3" aria-hidden="true" />
                {user.role}
              </span>
            </div>
            <h1 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
              Welcome, {user.name}
            </h1>
            <p className="mt-1 text-sm text-slate-400">
              Authenticated via PostgreSQL &amp; JWT session. Member since{" "}
              <span className="font-medium text-slate-200">
                {created.dateTime}
              </span>
              .
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <Button type="button" variant="outline" onClick={handleLogout}>
              <LogOut className="h-4 w-4" aria-hidden="true" />
              <span>Sign Out</span>
            </Button>
          </div>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <Card>
            <div className="flex items-center gap-3 text-ucl-gold">
              <User className="h-5 w-5" aria-hidden="true" />
              <h2 className="text-xs font-bold tracking-wider uppercase">
                User Name
              </h2>
            </div>
            <p className="mt-3 text-lg font-bold text-white">{user.name}</p>
            <p className="mt-1 text-xs text-slate-400">
              Registered UEFA Hub supporter display name
            </p>
          </Card>

          <Card>
            <div className="flex items-center gap-3 text-ucl-gold">
              <Shield className="h-5 w-5" aria-hidden="true" />
              <h2 className="text-xs font-bold tracking-wider uppercase">
                Role
              </h2>
            </div>
            <p className="mt-3 inline-flex items-center gap-2 text-lg font-bold capitalize text-white">
              <Sparkles className="h-4 w-4 text-ucl-gold" aria-hidden="true" />
              <span>{user.role}</span>
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Assigned PostgreSQL account access role
            </p>
          </Card>

          <Card>
            <div className="flex items-center gap-3 text-ucl-gold">
              <CalendarClock className="h-5 w-5" aria-hidden="true" />
              <h2 className="text-xs font-bold tracking-wider uppercase">
                Account Created
              </h2>
            </div>
            <p className="mt-3 text-lg font-bold text-white">
              {created.dateOnly}
            </p>
            <p className="mt-1 text-xs font-medium text-ucl-gold">
              {created.timeOnly}
            </p>
          </Card>

          <Card>
            <div className="flex items-center gap-3 text-ucl-gold">
              <Mail className="h-5 w-5" aria-hidden="true" />
              <h2 className="text-xs font-bold tracking-wider uppercase">
                Account Email
              </h2>
            </div>
            <p className="mt-3 break-all text-base font-semibold text-white">
              {user.email}
            </p>
          </Card>

          <Card>
            <div className="flex items-center gap-3 text-ucl-gold">
              <Trophy className="h-5 w-5" aria-hidden="true" />
              <h2 className="text-xs font-bold tracking-wider uppercase">
                Favorite UCL Club
              </h2>
            </div>
            <p className="mt-3 text-base font-semibold text-white">
              {user.favoriteClub || "Not selected yet"}
            </p>
            <p className="mt-1 text-xs text-slate-400">{clubBadge}</p>
          </Card>

          <Card>
            <div className="flex items-center gap-3 text-ucl-gold">
              <Hash className="h-5 w-5" aria-hidden="true" />
              <h2 className="text-xs font-bold tracking-wider uppercase">
                Supporter ID
              </h2>
            </div>
            <p className="mt-3 text-base font-semibold text-white">
              #{user.id}
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Primary key in PostgreSQL users table
            </p>
          </Card>
        </div>

        <div className="mt-10">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold text-white">
              Tournament Hub Modules
            </h2>
            <span className="text-xs font-medium text-slate-400">
              Sprint 3 Authenticated Workspace
            </span>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {hubModules.map(({ icon: Icon, title, status, description }) => (
              <Card key={title} className="flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-ucl-gold/30 bg-ucl-gold/10 text-ucl-gold">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="rounded-full border border-ucl-border bg-ucl-input px-2.5 py-1 text-[11px] font-medium text-slate-300">
                      {status}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-bold text-white">
                    {title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                    {description}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
