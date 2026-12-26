import { useState } from "react";
import Alert from "../ui/Alert";
import Button from "../ui/Button";
import Input from "../ui/Input";
import Select from "../ui/Select";
import { validatePrediction } from "../../utils/validators";

export default function PredictionForm({
  fixtures,
  initial,
  title,
  submitLabel,
  onSubmit,
  onCancel,
}) {
  const isEditing = Boolean(initial?.id);
  const [form, setForm] = useState({
    fixtureId: initial?.fixtureId ? String(initial.fixtureId) : fixtures[0]?.id ? String(fixtures[0].id) : "",
    predictedHomeScore:
      initial?.predictedHomeScore !== undefined
        ? String(initial.predictedHomeScore)
        : "2",
    predictedAwayScore:
      initial?.predictedAwayScore !== undefined
        ? String(initial.predictedAwayScore)
        : "1",
    note: initial?.note ?? "",
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const fixtureOptions = fixtures.map((fx) => ({
    value: String(fx.id),
    label: `${fx.stage} — ${fx.homeClub} vs ${fx.awayClub} (${fx.matchDate})`,
  }));

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");
    const nextErrors = validatePrediction(form, { requireFixtureId: !isEditing });
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      await onSubmit({
        fixtureId: isEditing ? initial.fixtureId : Number(form.fixtureId),
        predictedHomeScore: Number(form.predictedHomeScore),
        predictedAwayScore: Number(form.predictedAwayScore),
        note: form.note.trim(),
      });
    } catch (err) {
      setServerError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  const selectedFixture = fixtures.find(
    (fx) => String(fx.id) === String(form.fixtureId),
  );

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-lg border border-ucl-accent/30 bg-ucl-surface p-5 sm:p-6"
    >
      <div className="mb-4 flex items-center justify-between border-b border-ucl-border pb-3">
        <div>
          <p className="text-[11px] font-bold tracking-wider text-ucl-accent uppercase">
            Matchday Call Sheet
          </p>
          <h2 className="text-lg font-bold text-ucl-text">{title}</h2>
        </div>
        <button
          type="button"
          onClick={onCancel}
          className="text-xs font-semibold text-ucl-muted hover:text-ucl-text cursor-pointer"
        >
          Cancel
        </button>
      </div>

      <Alert>{serverError}</Alert>

      <div className="mt-4 grid gap-4 lg:grid-cols-12">
        <div className="lg:col-span-6">
          {isEditing ? (
            <div>
              <span className="mb-1.5 block text-xs font-semibold text-ucl-text">
                Fixture
              </span>
              <div className="rounded-md border border-ucl-border bg-ucl-bg px-3 py-2.5 text-sm font-semibold text-ucl-text">
                {initial.homeClub} vs {initial.awayClub}
                <span className="ml-2 text-xs font-normal text-ucl-muted">
                  {initial.stage} &bull; {initial.matchDate}
                </span>
              </div>
            </div>
          ) : (
            <Select
              id="pred-fixture"
              name="fixtureId"
              label="Select Fixture"
              options={fixtureOptions}
              value={form.fixtureId}
              onChange={handleChange}
              error={errors.fixtureId}
            />
          )}
        </div>

        <div className="lg:col-span-3">
          <Input
            id="pred-home-score"
            name="predictedHomeScore"
            type="number"
            min="0"
            max="25"
            label={`${selectedFixture?.homeCode || initial?.homeCode || "HOME"} Goals`}
            value={form.predictedHomeScore}
            onChange={handleChange}
            error={errors.predictedHomeScore}
          />
        </div>

        <div className="lg:col-span-3">
          <Input
            id="pred-away-score"
            name="predictedAwayScore"
            type="number"
            min="0"
            max="25"
            label={`${selectedFixture?.awayCode || initial?.awayCode || "AWAY"} Goals`}
            value={form.predictedAwayScore}
            onChange={handleChange}
            error={errors.predictedAwayScore}
          />
        </div>

        <div className="lg:col-span-12">
          <Input
            id="pred-note"
            name="note"
            label="Tactical Note (optional)"
            placeholder="e.g. High press decides midfield battle; late winner on the break"
            maxLength={280}
            value={form.note}
            onChange={handleChange}
            error={errors.note}
          />
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2.5">
        <Button type="submit" disabled={submitting}>
          {submitting ? "Saving..." : submitLabel}
        </Button>
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
