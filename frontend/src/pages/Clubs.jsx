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

const byTitlesThenName = (a, b) =>
  b.uclTitles - a.uclTitles || a.name.localeCompare(b.name);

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
        .sort(byTitlesThenName)
    );
    setSelectedClub((prev) =>
      prev?.id === updated.id ? { ...prev, ...updated } : prev
    );
  }

  async function handleCreate(payload) {
    const data = await createClub(payload);
    setClubs((prev) => [...prev, data.club].sort(byTitlesThenName));
    setSelectedClub(data.club);
    setEditing(null);
    setNotice(`${data.club.name} added.`);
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
      setNotice(`${club.name} removed.`);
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

  const isEditingExisting = Boolean(editing && editing.id);

  return (
    <section className="py-8 sm:py-10">
      <Container>
        <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-display text-3xl font-medium tracking-tight text-ucl-text sm:text-4xl">
              Clubs
            </h1>
            <p className="mt-1 text-sm text-ucl-muted">
              {loading
                ? "Loading clubs…"
                : `${visibleClubs.length} of ${clubs.length} clubs`}
              {" · "}
              {isAdmin
                ? "Select a row to view details or edit it."
                : "Select a row to see details. Follow clubs to build your list."}
            </p>
          </div>

          {isAdmin && (
            <Button onClick={() => openForm()} className="w-full sm:w-auto">
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Add club</span>
            </Button>
          )}
        </header>

        <div className="mt-6 space-y-4">
          <Alert type="success">{notice}</Alert>
          <Alert>{error}</Alert>

          {isAdmin && editing && (
            <ClubForm
              key={editing.id ?? "new"}
              initial={isEditingExisting ? editing : null}
              title={
                isEditingExisting ? `Edit ${editing.name}` : "New club"
              }
              submitLabel={isEditingExisting ? "Save changes" : "Create club"}
              onSubmit={isEditingExisting ? handleUpdate : handleCreate}
              onCancel={() => setEditing(null)}
            />
          )}

          {!isAdmin && (
            <div
              role="tablist"
              aria-label="Clubs view"
              className="flex gap-6 border-b border-ucl-border"
            >
              {[
                { id: "all", label: `All clubs` },
                { id: "following", label: `Following (${followedCount})` },
              ].map((t) => {
                const active = tab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setTab(t.id)}
                    className={`-mb-px border-b-2 pb-2.5 text-sm font-medium transition-colors cursor-pointer ${
                      active
                        ? "border-ucl-accent text-ucl-text"
                        : "border-transparent text-ucl-muted hover:text-ucl-text"
                    }`}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>
          )}

          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="w-full lg:max-w-sm">
              <Input
                id="club-search"
                type="search"
                label="Search"
                placeholder="Club, country, stadium or code"
                icon={Search}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div
              role="group"
              aria-label="Filter by tournament stage"
              className="flex flex-wrap gap-1.5"
            >
              {filterStatuses.map((status) => {
                const active = statusFilter === status;
                return (
                  <button
                    key={status}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setStatusFilter(status)}
                    className={`rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? "border-ucl-accent bg-ucl-accent text-white"
                        : "border-ucl-border bg-ucl-surface text-ucl-muted hover:border-ucl-text hover:text-ucl-text"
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
          <div
            className={
              selectedClub ? "lg:col-span-8 xl:col-span-9" : "lg:col-span-12"
            }
          >
            {loading ? (
              <p className="py-12 text-center text-sm text-ucl-muted">
                Loading clubs…
              </p>
            ) : visibleClubs.length === 0 ? (
              <p className="py-12 text-center text-sm text-ucl-muted">
                {tab === "following"
                  ? "You aren't following any clubs yet. Select a club and follow it."
                  : "No clubs match this search."}
              </p>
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
            <aside className="lg:col-span-4 xl:col-span-3">
              <ClubDetailPanel
                club={selectedClub}
                isAdmin={isAdmin}
                onToggleFollow={handleToggleFollow}
                onClubUpdated={replaceClub}
                onClose={() => setSelectedClub(null)}
              />
            </aside>
          )}
        </div>
      </Container>
    </section>
  );
}