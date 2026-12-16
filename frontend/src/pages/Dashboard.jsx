import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, LogOut } from "lucide-react";
import Container from "../components/layout/Container";
import Alert from "../components/ui/Alert";
import Button from "../components/ui/Button";
import { getClubs } from "../api/clubs";
import { useAuth } from "../hooks/useAuth";

function formatDateTime(value) {
  if (!value) return "Unavailable";
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return String(value);
  return parsed.toLocaleString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function Dashboard() {
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const [clubs, setClubs] = useState([]);
  const [loadingClubs, setLoadingClubs] = useState(true);
  const [clubError, setClubError] = useState("");

  useEffect(() => {
    getClubs()
      .then((data) => setClubs(data.clubs))
      .catch((err) => setClubError(err.message))
      .finally(() => setLoadingClubs(false));
  }, []);

  async function handleLogout() {
    await logout();
    navigate("/login", { replace: true });
  }

  let goldenBootPick = "Raphinha";
  let triviaBest = "0";
  try {
    goldenBootPick =
      localStorage.getItem("ucl_hub_golden_boot_pick") || "Raphinha";
    triviaBest = localStorage.getItem("ucl_hub_trivia_best") || "0";
  } catch {
    // Ignore storage access errors
  }

  const topClub = clubs[0];

  return (
    <section className="py-10 sm:py-12">
      <Container>
        <div className="flex flex-col justify-between gap-5 rounded-lg border border-ucl-border bg-ucl-surface p-6 sm:flex-row sm:items-center">
          <div className="border-l-4 border-ucl-gold pl-4">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-[11px] font-bold tracking-[0.16em] text-ucl-gold uppercase">
                Broadcast Console
              </p>
              <span
                className={`inline-flex items-center rounded border px-2 py-0.5 text-[10px] font-bold uppercase ${
                  isAdmin
                    ? "border-ucl-gold/40 bg-ucl-gold/10 text-ucl-gold"
                    : "border-ucl-border bg-ucl-bg text-slate-300"
                }`}
              >
                {user.role}
              </span>
            </div>
            <h1 className="mt-1.5 text-2xl font-extrabold text-white sm:text-3xl">
              Welcome, {user.name}
            </h1>
            <p className="mt-1 text-xs text-slate-400 tabular-nums">
              {user.email} &bull; Supporter #{user.id} &bull; Joined{" "}
              {formatDateTime(user.createdAt)}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Button as={Link} to="/clubs">
              <span>Open Clubs Directory</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            {isAdmin && (
              <Button as={Link} to="/admin/users" variant="secondary">
                Manage Users
              </Button>
            )}
            <Button type="button" variant="outline" onClick={handleLogout}>
              <LogOut className="h-4 w-4" aria-hidden="true" />
              <span>Sign Out</span>
            </Button>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 divide-y divide-ucl-border rounded-lg border border-ucl-border bg-ucl-surface text-xs tabular-nums lg:grid-cols-4 lg:divide-x lg:divide-y-0">
          <div className="p-4">
            <p className="text-[11px] font-semibold text-slate-400 uppercase">
              Favorite Club
            </p>
            <p className="mt-1.5 text-base font-bold text-white">
              {user.favoriteClub || "Not set"}
            </p>
          </div>
          <div className="p-4">
            <p className="text-[11px] font-semibold text-slate-400 uppercase">
              RBAC Clearance
            </p>
            <p className="mt-1.5 text-base font-bold capitalize text-ucl-gold">
              {user.role}
            </p>
          </div>
          <div className="p-4">
            <p className="text-[11px] font-semibold text-slate-400 uppercase">
              Golden Boot Pick
            </p>
            <p className="mt-1.5 text-base font-bold text-white">
              {goldenBootPick}
            </p>
          </div>
          <div className="p-4">
            <p className="text-[11px] font-semibold text-slate-400 uppercase">
              Best Trivia Score
            </p>
            <p className="mt-1.5 text-base font-bold text-white">
              {triviaBest} / 5
            </p>
          </div>
        </div>

        <div className="mt-8">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
            <div>
              <h2 className="text-base font-bold text-white">
                Live PostgreSQL Clubs Snapshot
              </h2>
              <p className="text-xs text-slate-400">
                Top clubs loaded from protected <code>/api/clubs</code>{" "}
                endpoint
                {topClub ? ` • Leader: ${topClub.name} (${topClub.uclTitles})` : ""}
              </p>
            </div>
            <Link
              to="/clubs"
              className="text-xs font-semibold text-ucl-gold hover:text-ucl-gold-hover"
            >
              Manage or filter all {clubs.length} clubs &rarr;
            </Link>
          </div>

          <Alert>{clubError}</Alert>

          {loadingClubs ? (
            <div className="rounded-lg border border-ucl-border bg-ucl-surface p-6 text-xs text-slate-400">
              Loading clubs from API...
            </div>
          ) : (
            <div className="overflow-hidden rounded-lg border border-ucl-border bg-ucl-surface">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-ucl-border bg-ucl-bg text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                  <tr>
                    <th className="px-4 py-2.5">Code</th>
                    <th className="px-4 py-2.5">Club</th>
                    <th className="hidden px-4 py-2.5 sm:table-cell">Stadium</th>
                    <th className="px-4 py-2.5">Stage</th>
                    <th className="px-4 py-2.5 text-right">Titles</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ucl-border tabular-nums">
                  {clubs.slice(0, 6).map((club) => (
                    <tr
                      key={club.id}
                      className="transition-colors hover:bg-white/[0.02]"
                    >
                      <td className="px-4 py-2.5 font-bold text-ucl-gold">
                        {club.shortCode}
                      </td>
                      <td className="px-4 py-2.5 font-semibold text-white">
                        {club.name}
                      </td>
                      <td className="hidden px-4 py-2.5 text-slate-400 sm:table-cell">
                        {club.stadium}
                      </td>
                      <td className="px-4 py-2.5 text-slate-300">
                        {club.status}
                      </td>
                      <td className="px-4 py-2.5 text-right font-extrabold text-ucl-gold">
                        {club.uclTitles}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
