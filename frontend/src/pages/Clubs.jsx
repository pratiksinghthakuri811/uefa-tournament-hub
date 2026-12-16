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
  getClubs,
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
          prev ? data.clubs.find((c) => c.id === prev.id) ?? null : data.clubs[0] ?? null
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
    setClubs((prev) =>
      prev
        .map((c) => (c.id === data.club.id ? data.club : c))
        .sort(
          (a, b) => b.uclTitles - a.uclTitles || a.name.localeCompare(b.name)
        )
    );
    setSelectedClub(data.club);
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

  const totalTitles = clubs.reduce((sum, club) => sum + club.uclTitles, 0);
  const knockoutClubs = clubs.filter(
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
                  ? "Admin: Full CRUD Enabled"
                  : "Fan: Read-Only Access"}
              </span>
            </div>
            <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              UEFA Clubs Directory
            </h1>
            <p className="mt-1 text-xs text-slate-400 sm:text-sm">
              Click any club row to inspect stadium, manager, and European Cup
              history.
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
              {clubs.length}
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
              title={isEditingExisting ? `Edit ${editing.name}` : "Register New Club"}
              submitLabel={isEditingExisting ? "Save Changes" : "Create Club"}
              onSubmit={isEditingExisting ? handleUpdate : handleCreate}
              onCancel={() => setEditing(null)}
            />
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
          <div className={selectedClub ? "lg:col-span-8" : "lg:col-span-12"}>
            {loading ? (
              <div className="rounded-lg border border-ucl-border bg-ucl-surface p-8 text-center text-xs text-slate-400">
                Loading UEFA clubs directory...
              </div>
            ) : clubs.length === 0 ? (
              <div className="rounded-lg border border-ucl-border bg-ucl-surface p-8 text-center text-xs text-slate-400">
                No clubs match your current filter.
              </div>
            ) : (
              <ClubTable
                clubs={clubs}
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
            <div className="lg:col-span-4">
              <ClubDetailPanel
                club={selectedClub}
                onClose={() => setSelectedClub(null)}
              />
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
