import { useEffect, useState } from "react";
import { Plus, Search } from "lucide-react";
import Container from "../components/layout/Container";
import Alert from "../components/ui/Alert";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import ClubDetailPanel from "../components/clubs/ClubDetailPanel";
import ClubForm from "../components/clubs/ClubForm";
import ClubTable from "../components/clubs/ClubTable";
import {
  createClub,
  deleteClub,
  followClub,
  getClubs,
  unfollowClub,
  updateClub,
} from "../api/clubs";
import { useAuth } from "../hooks/useAuth";
import { useDebounce } from "../hooks/useDebounce";
import { CLUB_STATUS_OPTIONS } from "../utils/validators";

const filterStatuses = ["All", ...CLUB_STATUS_OPTIONS];

export default function Clubs() {
  const { user, isAdmin } = useAuth();
  const [clubs, setClubs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [tab, setTab] = useState("all");
  const [editing, setEditing] = useState(null);
  const [selectedClub, setSelectedClub] = useState(null);

  const debouncedSearch = useDebounce(search, 250);

  useEffect(() => {
    let ignore = false;

    getClubs({ search: debouncedSearch, status: statusFilter })
      .then((data) => {
        if (ignore) return;
        setClubs(data.clubs);
        setSelectedClub((prev) =>
          prev
            ? data.clubs.find((c) => c.id === prev.id) ?? null
            : data.clubs[0] ?? null
        );
        setError("");
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [debouncedSearch, statusFilter]);

  function openForm(club = {}) {
    setNotice("");
    setError("");
    setEditing(club);
  }

  function replaceClub(updated) {
    setClubs((prev) =>
      prev
        .map((c) => (c.id === updated.id ? { ...c, ...updated } : c))
        .sort(
          (a, b) => b.uclTitles - a.uclTitles || a.name.localeCompare(b.name)
        )
    );
    setSelectedClub((prev) =>
      prev?.id === updated.id ? { ...prev, ...updated } : prev
    );
  }

  async function handleCreate(payload) {
    const data = await createClub(payload);
    setClubs((prev) =>
      [...prev, data.club].sort(
        (a, b) => b.uclTitles - a.uclTitles || a.name.localeCompare(b.name)
      )
    );
    setSelectedClub(data.club);
    setEditing(null);
    setNotice(`${data.club.name} added to UEFA Clubs Directory.`);
  }

  async function handleUpdate(payload) {
    const data = await updateClub(editing.id, payload);
    replaceClub(data.club);
    setEditing(null);
    setNotice(`${data.club.name} updated.`);
  }

  async function handleDelete(club) {
    setNotice("");
    setError("");
    try {
      await deleteClub(club.id);
      setClubs((prev) => prev.filter((c) => c.id !== club.id));
      if (selectedClub?.id === club.id) {
        setSelectedClub(null);
      }
      setNotice(`${club.name} removed from directory.`);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleToggleFollow(club) {
    setNotice("");
    setError("");
    try {
      const data = club.isFollowing
        ? await unfollowClub(club.id)
        : await followClub(club.id);
      replaceClub(data.club);
      setNotice(data.message);
    } catch (err) {
      setError(err.message);
    }
  }

  const followedCount = clubs.filter((c) => c.isFollowing).length;
  const visibleClubs =
    !isAdmin && tab === "following"
      ? clubs.filter((c) => c.isFollowing)
      : clubs;

  const totalTitles = visibleClubs.reduce((sum, club) => sum + club.uclTitles, 0);
  const knockoutClubs = visibleClubs.filter(
    (club) => !["League Phase", "Eliminated"].includes(club.status)
  ).length;
  const isEditingExisting = Boolean(editing && editing.id);

  return (
    <section className="py-10 sm:py-12">
      <Container>
        <div className="flex flex-col justify-between gap-4 border-b border-ucl-border pb-6 sm:flex-row sm:items-end">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold tracking-[0.16em] text-ucl-gold uppercase">
                PostgreSQL Clubs Ledger
              </span>
              <span
                className={`inline-flex items-center rounded border px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase ${
                  isAdmin
                    ? "border-ucl-gold/40 bg-ucl-gold/10 text-ucl-gold"
                    : "border-ucl-border bg-ucl-surface text-slate-300"
                }`}
              >
                {isAdmin
                  ? "Admin: Full CRUD + Dossier PDF"
                  : "Fan: Follow & Read Dossiers"}
              </span>
            </div>
            <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              UEFA Clubs Directory
            </h1>
            <p className="mt-1 text-xs text-slate-400 sm:text-sm">
              Select a club row to follow it, inspect its dossier PDF, or manage records.
            </p>
          </div>

          {isAdmin && (
            <Button onClick={() => openForm()} className="w-full sm:w-auto">
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Add Club</span>
            </Button>
          )}
        </div>

        <div className="mt-5 grid grid-cols-3 divide-x divide-ucl-border rounded-lg border border-ucl-border bg-ucl-surface text-xs tabular-nums">
          <div className="px-4 py-3">
            <p className="text-[11px] font-semibold text-slate-400 uppercase">
              Clubs Shown
            </p>
            <p className="mt-1 text-lg font-extrabold text-white">
              {visibleClubs.length}
            </p>
          </div>
          <div className="px-4 py-3">
            <p className="text-[11px] font-semibold text-slate-400 uppercase">
              Combined Titles
            </p>
            <p className="mt-1 text-lg font-extrabold text-ucl-gold">
              {totalTitles}
            </p>
          </div>
          <div className="px-4 py-3">
            <p className="text-[11px] font-semibold text-slate-400 uppercase">
              Knockout Active
            </p>
            <p className="mt-1 text-lg font-extrabold text-white">
              {knockoutClubs}
            </p>
          </div>
        </div>

        <div className="mt-5 space-y-4">
          <Alert type="success">{notice}</Alert>
          <Alert>{error}</Alert>

          {isAdmin && editing && (
            <ClubForm
              key={editing.id ?? "new"}
              initial={isEditingExisting ? editing : null}
              title={
                isEditingExisting ? `Edit ${editing.name}` : "Register New Club"
              }
              submitLabel={isEditingExisting ? "Save Changes" : "Create Club"}
              onSubmit={isEditingExisting ? handleUpdate : handleCreate}
              onCancel={() => setEditing(null)}
            />
          )}

          {!isAdmin && (
            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                variant={tab === "all" ? "primary" : "outline"}
                aria-pressed={tab === "all"}
                onClick={() => setTab("all")}
                className="min-h-9 px-3.5 text-xs"
              >
                All Clubs ({clubs.length})
              </Button>
              <Button
                type="button"
                variant={tab === "following" ? "primary" : "outline"}
                aria-pressed={tab === "following"}
                onClick={() => setTab("following")}
                className="min-h-9 px-3.5 text-xs"
              >
                Following ({followedCount})
              </Button>
            </div>
          )}

          <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div className="w-full lg:max-w-sm">
              <Input
                id="club-search"
                type="search"
                label="Search clubs, country, stadium, or code"
                placeholder="e.g. Real Madrid, Spain, RMA"
                icon={Search}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div
              role="group"
              aria-label="Filter clubs by tournament stage"
              className="flex flex-wrap gap-1.5"
            >
              {filterStatuses.map((status) => {
                const active = statusFilter === status;
                return (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setStatusFilter(status)}
                    className={`rounded-md border px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? "border-ucl-gold bg-ucl-gold text-ucl-bg"
                        : "border-ucl-border bg-ucl-surface text-slate-300 hover:border-slate-500 hover:text-white"
                    }`}
                  >
                    {status}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-6 grid items-start gap-6 lg:grid-cols-12">
          <div className={selectedClub ? "lg:col-span-8 xl:col-span-9" : "lg:col-span-12"}>
            {loading ? (
              <div className="rounded-lg border border-ucl-border bg-ucl-surface p-8 text-center text-xs text-slate-400">
                Loading UEFA clubs directory...
              </div>
            ) : visibleClubs.length === 0 ? (
              <div className="rounded-lg border border-ucl-border bg-ucl-surface p-8 text-center text-xs text-slate-400">
                {tab === "following"
                  ? "You are not following any clubs yet. Select a club row to follow it."
                  : "No clubs match your current filter."}
              </div>
            ) : (
              <ClubTable
                clubs={visibleClubs}
                selectedId={selectedClub?.id}
                favoriteClub={user?.favoriteClub}
                canManage={isAdmin}
                onSelect={setSelectedClub}
                onEdit={openForm}
                onDelete={handleDelete}
              />
            )}
          </div>

          {selectedClub && (
            <div className="lg:col-span-4 xl:col-span-3">
              <ClubDetailPanel
                club={selectedClub}
                isAdmin={isAdmin}
                onToggleFollow={handleToggleFollow}
                onClubUpdated={replaceClub}
                onClose={() => setSelectedClub(null)}
              />
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
