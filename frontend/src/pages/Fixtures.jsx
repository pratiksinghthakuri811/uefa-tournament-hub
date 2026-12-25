import { useEffect, useState } from "react";
import { FileText, Pencil, Plus, Search, Trash2 } from "lucide-react";
import Container from "../components/layout/Container";
import Alert from "../components/ui/Alert";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import BriefUploader from "../components/fixtures/BriefUploader";
import FixtureForm from "../components/fixtures/FixtureForm";
import {
  createFixture,
  deleteFixture,
  fixtureBriefUrl,
  getFixtures,
  updateFixture,
} from "../api/fixtures";
import { useAuth } from "../hooks/useAuth";
import { useDebounce } from "../hooks/useDebounce";
import { FIXTURE_STAGE_OPTIONS } from "../utils/validators";

const STAGES = ["All", ...FIXTURE_STAGE_OPTIONS];
const STATUS_FILTERS = ["All", "Upcoming", "Live", "Full Time"];

export default function Fixtures() {
  const { user, isAdmin } = useAuth();
  const [fixtures, setFixtures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [stage, setStage] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  const debouncedSearch = useDebounce(search, 250);

  useEffect(() => {
    let ignore = false;
    getFixtures({ stage, status: statusFilter, search: debouncedSearch })
      .then((data) => {
        if (ignore) return;
        setFixtures(data.fixtures);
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
  }, [stage, statusFilter, debouncedSearch]);

  function openForm(fixture = {}) {
    setNotice("");
    setError("");
    setEditing(fixture);
  }

  function replaceFixture(updated) {
    setFixtures((prev) => prev.map((fx) => (fx.id === updated.id ? updated : fx)));
  }

  async function handleCreate(payload) {
    const data = await createFixture(payload);
    setFixtures((prev) => [...prev, data.fixture]);
    setEditing(null);
    setNotice(`${data.fixture.homeCode} vs ${data.fixture.awayCode} scheduled.`);
  }

  async function handleUpdate(payload) {
    const data = await updateFixture(editing.id, payload);
    replaceFixture(data.fixture);
    setEditing(null);
    setNotice(`${data.fixture.homeCode} vs ${data.fixture.awayCode} updated.`);
  }

  async function handleDelete(fixture) {
    setError("");
    setNotice("");
    try {
      await deleteFixture(fixture.id);
      setFixtures((prev) => prev.filter((fx) => fx.id !== fixture.id));
      setConfirmDeleteId(null);
      setNotice(`${fixture.homeCode} vs ${fixture.awayCode} deleted.`);
    } catch (err) {
      setError(err.message);
    }
  }

  const isEditingExisting = Boolean(editing && editing.id);

  return (
    <section className="py-10 sm:py-12">
      <Container>
        <div className="relative overflow-hidden rounded-lg border border-ucl-border bg-ucl-surface">
          <img
            src="/gallery/matchnight-pitch.jpg"
            alt="Match ball resting on wet emerald football turf at night"
            className="h-36 w-full object-cover object-center sm:h-44"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ucl-bg/95 via-ucl-bg/75 to-ucl-bg/30" />
          <div className="absolute inset-0 flex flex-col justify-end p-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold tracking-[0.16em] text-ucl-gold uppercase">
                2025–26 Matchweek Feed // PostgreSQL
              </p>
              <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                Fixtures &amp; Results
              </h1>
              <p className="mt-1 text-xs text-slate-300 sm:text-sm">
                League Phase results, knockout ties, and downloadable matchday PDF briefs.
              </p>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2 sm:mt-0">
              {user?.favoriteClub && (
                <div className="rounded border border-ucl-gold/30 bg-ucl-bg/85 px-3 py-1.5 text-xs font-semibold text-ucl-gold">
                  Highlighting {user.favoriteClub}
                </div>
              )}
              {isAdmin && (
                <Button type="button" onClick={() => openForm()}>
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>Add Fixture</span>
                </Button>
              )}
            </div>
          </div>
        </div>

        <div className="mt-5 space-y-4">
          <Alert type="success">{notice}</Alert>
          <Alert>{error}</Alert>

          {isAdmin && editing && (
            <FixtureForm
              key={editing.id ?? "new"}
              initial={isEditingExisting ? editing : null}
              title={
                isEditingExisting
                  ? `Edit ${editing.homeCode} vs ${editing.awayCode}`
                  : "Schedule New Fixture"
              }
              submitLabel={isEditingExisting ? "Save Fixture" : "Create Fixture"}
              onSubmit={isEditingExisting ? handleUpdate : handleCreate}
              onCancel={() => setEditing(null)}
            />
          )}

          <div className="flex flex-col gap-3 xl:flex-row xl:items-end xl:justify-between">
            <div className="w-full xl:max-w-xs">
              <Input
                id="fixture-search"
                type="search"
                label="Search club or stadium"
                placeholder="e.g. Real Madrid, Anfield"
                icon={Search}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
              <div
                role="group"
                aria-label="Filter fixtures by stage"
                className="flex flex-wrap gap-1.5"
              >
                {STAGES.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setStage(item)}
                    className={`rounded-md border px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      stage === item
                        ? "border-ucl-gold bg-ucl-gold text-ucl-bg"
                        : "border-ucl-border bg-ucl-surface text-slate-300 hover:border-slate-500 hover:text-white"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>

              <div
                role="group"
                aria-label="Filter fixtures by match status"
                className="flex flex-wrap gap-1.5"
              >
                {STATUS_FILTERS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setStatusFilter(item)}
                    className={`rounded-md border px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      statusFilter === item
                        ? "border-slate-400 bg-ucl-surface-elevated text-white"
                        : "border-ucl-border bg-ucl-surface text-slate-400 hover:text-white"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 divide-y divide-ucl-border overflow-hidden rounded-lg border border-ucl-border bg-ucl-surface">
          {loading ? (
            <p className="p-8 text-center text-xs text-slate-400">
              Loading fixtures from PostgreSQL...
            </p>
          ) : fixtures.length === 0 ? (
            <p className="p-8 text-center text-xs text-slate-400">
              No fixtures match the selected filters.
            </p>
          ) : (
            fixtures.map((fx) => {
              const isFavoriteTie =
                user?.favoriteClub &&
                (fx.homeClub === user.favoriteClub || fx.awayClub === user.favoriteClub);
              const isConfirming = confirmDeleteId === fx.id;

              return (
                <div
                  key={fx.id}
                  className={`px-5 py-4 transition-colors hover:bg-white/[0.02] ${
                    isFavoriteTie ? "border-l-2 border-l-ucl-gold" : ""
                  }`}
                >
                  <div className="grid items-center gap-4 md:grid-cols-12">
                    <div className="flex items-center justify-between gap-2 text-xs md:col-span-3 md:flex-col md:items-start">
                      <span className="font-bold tracking-wider text-ucl-gold uppercase">
                        {fx.stage}
                      </span>
                      <span className="text-slate-400 tabular-nums">
                        {fx.matchDate} &bull; {fx.kickoff}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3 tabular-nums md:col-span-5">
                      <div className="flex flex-1 items-center justify-end gap-2 text-right">
                        <span className="text-sm font-semibold text-white">
                          {fx.homeClub}
                        </span>
                        <span className="inline-flex w-10 justify-center rounded border border-ucl-border bg-ucl-bg py-0.5 text-[10px] font-bold text-slate-300">
                          {fx.homeCode}
                        </span>
                      </div>

                      <div className="min-w-20 rounded border border-ucl-border bg-ucl-bg px-3 py-1.5 text-center text-sm font-extrabold text-ucl-gold">
                        {fx.status === "Upcoming"
                          ? "vs"
                          : `${fx.homeScore} - ${fx.awayScore}`}
                      </div>

                      <div className="flex flex-1 items-center gap-2 text-left">
                        <span className="inline-flex w-10 justify-center rounded border border-ucl-border bg-ucl-bg py-0.5 text-[10px] font-bold text-slate-300">
                          {fx.awayCode}
                        </span>
                        <span className="text-sm font-semibold text-white">
                          {fx.awayClub}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400 md:col-span-4 md:justify-end">
                      <span>{fx.venue}</span>
                      {fx.hasBrief && (
                        <a
                          href={fixtureBriefUrl(fx.id)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded border border-ucl-gold/40 bg-ucl-gold/10 px-2 py-0.5 text-[10px] font-bold text-ucl-gold hover:bg-ucl-gold/20"
                        >
                          <FileText className="h-3 w-3" aria-hidden="true" />
                          <span>Brief PDF</span>
                        </a>
                      )}
                      <span
                        className={`rounded border px-2 py-0.5 text-[10px] font-bold uppercase ${
                          fx.status === "Full Time"
                            ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                            : fx.status === "Live"
                              ? "border-red-500/40 bg-red-500/10 text-red-300"
                              : "border-ucl-border bg-ucl-bg text-slate-300"
                        }`}
                      >
                        {fx.status === "Full Time"
                          ? "FT"
                          : fx.status === "Live"
                            ? "LIVE"
                            : "SCHED"}
                      </span>
                    </div>
                  </div>

                  {isAdmin && (
                    <div className="mt-3 flex flex-col justify-between gap-3 border-t border-ucl-border/70 pt-3 sm:flex-row sm:items-center">
                      <BriefUploader fixture={fx} onChange={replaceFixture} />

                      <div className="flex items-center gap-1.5">
                        {isConfirming ? (
                          <>
                            <button
                              type="button"
                              onClick={() => handleDelete(fx)}
                              className="rounded border border-red-500/50 bg-red-500/20 px-2.5 py-1 text-[11px] font-bold text-red-200 hover:bg-red-500/30 cursor-pointer"
                            >
                              Confirm Delete
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="rounded border border-ucl-border px-2.5 py-1 text-[11px] font-semibold text-slate-300 hover:bg-white/5 cursor-pointer"
                            >
                              Cancel
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              type="button"
                              onClick={() => openForm(fx)}
                              className="inline-flex items-center gap-1 rounded border border-ucl-border px-2.5 py-1 text-[11px] font-semibold text-slate-200 hover:border-ucl-gold/50 hover:text-ucl-gold cursor-pointer"
                            >
                              <Pencil className="h-3 w-3" aria-hidden="true" />
                              <span>Edit</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(fx.id)}
                              className="inline-flex items-center gap-1 rounded border border-red-500/30 px-2.5 py-1 text-[11px] font-semibold text-red-300 hover:bg-red-500/15 cursor-pointer"
                            >
                              <Trash2 className="h-3 w-3" aria-hidden="true" />
                              <span>Delete</span>
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </Container>
    </section>
  );
}
