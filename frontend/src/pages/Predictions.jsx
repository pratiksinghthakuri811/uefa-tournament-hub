import { useEffect, useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import Container from "../components/layout/Container";
import Alert from "../components/ui/Alert";
import Avatar from "../components/ui/Avatar";
import Button from "../components/ui/Button";
import PredictionForm from "../components/predictions/PredictionForm";
import { getFixtures } from "../api/fixtures";
import {
  createPrediction,
  deletePrediction,
  getPredictions,
  updatePrediction,
} from "../api/predictions";
import { useAuth } from "../hooks/useAuth";

function getPredictionStatus(pred) {
  if (pred.fixtureStatus !== "Full Time") {
    return { label: "Pending", style: "border-ucl-border bg-ucl-bg text-ucl-muted" };
  }
  const exact =
    pred.predictedHomeScore === pred.actualHomeScore &&
    pred.predictedAwayScore === pred.actualAwayScore;
  if (exact) {
    return { label: "Exact Score", style: "border-ucl-accent/40 bg-ucl-accent/10 text-ucl-accent" };
  }
  const predDiff = Math.sign(pred.predictedHomeScore - pred.predictedAwayScore);
  const actualDiff = Math.sign(pred.actualHomeScore - pred.actualAwayScore);
  if (predDiff === actualDiff) {
    return { label: "Correct Result", style: "border-emerald-300 bg-emerald-50 text-emerald-800" };
  }
  return { label: "Missed", style: "border-red-200 bg-red-50 text-ucl-live" };
}

export default function Predictions() {
  const { isAdmin } = useAuth();
  const [predictions, setPredictions] = useState([]);
  const [fixtures, setFixtures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [editing, setEditing] = useState(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  useEffect(() => {
    Promise.all([getPredictions(), getFixtures()])
      .then(([predData, fxData]) => {
        setPredictions(predData.predictions);
        setFixtures(fxData.fixtures);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  function openForm(prediction = {}) {
    setNotice("");
    setError("");
    setEditing(prediction);
  }

  async function handleCreate(payload) {
    const data = await createPrediction(payload);
    setPredictions((prev) => [data.prediction, ...prev]);
    setEditing(null);
    setNotice("Match prediction saved.");
  }

  async function handleUpdate(payload) {
    const data = await updatePrediction(editing.id, payload);
    setPredictions((prev) =>
      prev.map((p) => (p.id === data.prediction.id ? data.prediction : p)),
    );
    setEditing(null);
    setNotice("Prediction updated.");
  }

  async function handleDelete(pred) {
    setError("");
    setNotice("");
    try {
      await deletePrediction(pred.id);
      setPredictions((prev) => prev.filter((p) => p.id !== pred.id));
      setConfirmDeleteId(null);
      setNotice("Prediction deleted.");
    } catch (err) {
      setError(err.message);
    }
  }

  const isEditingExisting = Boolean(editing && editing.id);
  const exactCount = predictions.filter(
    (p) =>
      p.fixtureStatus === "Full Time" &&
      p.predictedHomeScore === p.actualHomeScore &&
      p.predictedAwayScore === p.actualAwayScore,
  ).length;
  const correctOutcomeCount = predictions.filter(
    (p) =>
      p.fixtureStatus === "Full Time" &&
      Math.sign(p.predictedHomeScore - p.predictedAwayScore) ===
        Math.sign(p.actualHomeScore - p.actualAwayScore),
  ).length;

  return (
    <section className="py-10 sm:py-12">
      <Container>
        <div className="flex flex-col justify-between gap-4 border-b border-ucl-border pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.16em] text-ucl-accent uppercase">
              {isAdmin ? "Moderation Console // All Users" : "Supporter CRUD Desk"}
            </p>
            <h1 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-ucl-text sm:text-3xl">
              Matchday Score Predictions
            </h1>
            <p className="mt-1 text-xs text-ucl-muted sm:text-sm">
              {isAdmin
                ? "Review, edit, or moderate supporter score calls across all fixtures."
                : "Create, edit, and track your own Champions League score predictions in PostgreSQL."}
            </p>
          </div>

          <Button
            type="button"
            disabled={fixtures.length === 0}
            onClick={() => openForm()}
            className="w-full sm:w-auto"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>New Prediction</span>
          </Button>
        </div>

        <div className="mt-5 grid grid-cols-3 divide-x divide-ucl-border overflow-hidden rounded-lg border border-ucl-border bg-ucl-surface text-xs shadow-[0_1px_2px_rgba(21,23,28,0.04)] tabular-nums">
          <div className="px-4 py-3">
            <p className="text-[11px] font-semibold text-ucl-muted uppercase">
              {isAdmin ? "Total Calls" : "Your Calls"}
            </p>
            <p className="mt-1 text-lg font-extrabold text-ucl-text">
              {predictions.length}
            </p>
          </div>
          <div className="px-4 py-3">
            <p className="text-[11px] font-semibold text-ucl-muted uppercase">
              Exact Scores
            </p>
            <p className="mt-1 text-lg font-extrabold text-ucl-accent">
              {exactCount}
            </p>
          </div>
          <div className="px-4 py-3">
            <p className="text-[11px] font-semibold text-ucl-muted uppercase">
              Right Outcomes
            </p>
            <p className="mt-1 text-lg font-extrabold text-emerald-700">
              {correctOutcomeCount}
            </p>
          </div>
        </div>

        <div className="mt-5 space-y-4">
          <Alert type="success">{notice}</Alert>
          <Alert>{error}</Alert>

          {editing && (
            <PredictionForm
              key={editing.id ?? "new"}
              fixtures={fixtures}
              initial={isEditingExisting ? editing : null}
              title={
                isEditingExisting
                  ? `Update ${editing.homeCode} vs ${editing.awayCode}`
                  : "Log New Score Prediction"
              }
              submitLabel={isEditingExisting ? "Save Changes" : "Submit Prediction"}
              onSubmit={isEditingExisting ? handleUpdate : handleCreate}
              onCancel={() => setEditing(null)}
            />
          )}
        </div>

        <div className="mt-6">
          {loading ? (
            <div className="rounded-lg border border-ucl-border bg-ucl-surface p-8 text-center text-xs text-ucl-muted">
              Loading predictions...
            </div>
          ) : predictions.length === 0 ? (
            <div className="rounded-lg border border-ucl-border bg-ucl-surface p-10 text-center">
              <p className="text-sm font-semibold text-ucl-text">
                No match predictions logged yet.
              </p>
              <p className="mt-1 text-xs text-ucl-muted">
                Select a Champions League fixture and submit your score call above.
              </p>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {predictions.map((pred) => {
                const badge = getPredictionStatus(pred);
                const isConfirming = confirmDeleteId === pred.id;

                return (
                  <article
                    key={pred.id}
                    className="flex flex-col justify-between rounded-lg border border-ucl-border bg-ucl-surface p-5"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-[10px] font-bold tracking-wider text-ucl-accent uppercase">
                            {pred.stage} &bull; {pred.matchDate}
                          </p>
                          <h2 className="mt-1 text-sm font-bold text-ucl-text">
                            {pred.homeClub} vs {pred.awayClub}
                          </h2>
                        </div>
                        <span
                          className={`shrink-0 rounded border px-2 py-0.5 text-[10px] font-bold uppercase ${badge.style}`}
                        >
                          {badge.label}
                        </span>
                      </div>

                      <div className="mt-4 flex items-center justify-between rounded-md border border-ucl-border bg-ucl-bg px-4 py-3 tabular-nums">
                        <span className="text-xs font-bold text-ucl-muted">
                          {pred.homeCode}
                        </span>
                        <div className="text-center">
                          <p className="text-lg font-extrabold text-ucl-accent">
                            {pred.predictedHomeScore} - {pred.predictedAwayScore}
                          </p>
                          {pred.fixtureStatus === "Full Time" && (
                            <p className="text-[10px] text-ucl-muted">
                              Actual: {pred.actualHomeScore} - {pred.actualAwayScore}
                            </p>
                          )}
                        </div>
                        <span className="text-xs font-bold text-ucl-muted">
                          {pred.awayCode}
                        </span>
                      </div>

                      {pred.note && (
                        <p className="mt-3 text-xs leading-relaxed text-ucl-muted">
                          &ldquo;{pred.note}&rdquo;
                        </p>
                      )}
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-2 border-t border-ucl-border pt-3">
                      <div className="flex min-w-0 items-center gap-2">
                        <Avatar
                          user={{
                            name: pred.userName || "Supporter",
                            avatarPath: pred.userAvatarPath,
                          }}
                          size="xs"
                        />
                        <span className="truncate text-[11px] font-medium text-ucl-muted">
                          {pred.userName}
                        </span>
                      </div>

                      {isConfirming ? (
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleDelete(pred)}
                            className="rounded border border-red-300 bg-red-50 px-2 py-1 text-[10px] font-bold text-ucl-live hover:bg-red-100 cursor-pointer"
                          >
                            Confirm
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="rounded border border-ucl-border px-2 py-1 text-[10px] font-semibold text-ucl-muted hover:bg-ucl-surface-muted cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => openForm(pred)}
                            aria-label={`Edit prediction for ${pred.homeCode} vs ${pred.awayCode}`}
                            className="inline-flex items-center gap-1 rounded border border-ucl-border px-2 py-1 text-[11px] font-semibold text-ucl-text hover:border-ucl-accent/60 hover:text-ucl-accent cursor-pointer"
                          >
                            <Pencil className="h-3 w-3" aria-hidden="true" />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(pred.id)}
                            aria-label={`Delete prediction for ${pred.homeCode} vs ${pred.awayCode}`}
                            className="inline-flex items-center gap-1 rounded border border-red-200 px-2 py-1 text-[11px] font-semibold text-ucl-live hover:bg-red-50 cursor-pointer"
                          >
                            <Trash2 className="h-3 w-3" aria-hidden="true" />
                            <span>Delete</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
