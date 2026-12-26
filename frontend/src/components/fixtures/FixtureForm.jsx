import { useState } from "react";
import Alert from "../ui/Alert";
import Button from "../ui/Button";
import Input from "../ui/Input";
import Select from "../ui/Select";
import {
  FIXTURE_STAGE_OPTIONS,
  FIXTURE_STATUS_OPTIONS,
  validateFixture,
} from "../../utils/validators";

const stageOptions = FIXTURE_STAGE_OPTIONS.map((v) => ({ value: v, label: v }));
const statusOptions = FIXTURE_STATUS_OPTIONS.map((v) => ({ value: v, label: v }));

export default function FixtureForm({
  initial,
  title,
  submitLabel,
  onSubmit,
  onCancel,
}) {
  const [form, setForm] = useState({
    stage: initial?.stage ?? "Round of 16",
    matchDate: initial?.matchDate ?? "Tue 18 Mar",
    kickoff: initial?.kickoff ?? "21:00 CET",
    homeClub: initial?.homeClub ?? "",
    homeCode: initial?.homeCode ?? "",
    awayClub: initial?.awayClub ?? "",
    awayCode: initial?.awayCode ?? "",
    homeScore:
      initial?.homeScore === null || initial?.homeScore === undefined
        ? ""
        : String(initial.homeScore),
    awayScore:
      initial?.awayScore === null || initial?.awayScore === undefined
        ? ""
        : String(initial.awayScore),
    status: initial?.status ?? "Upcoming",
    venue: initial?.venue ?? "",
    attendance: initial?.attendance ?? "TBD",
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]:
        name === "homeCode" || name === "awayCode" ? value.toUpperCase() : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");
    const nextErrors = validateFixture(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      await onSubmit({
        ...form,
        homeScore: form.homeScore === "" ? null : Number(form.homeScore),
        awayScore: form.awayScore === "" ? null : Number(form.awayScore),
      });
    } catch (err) {
      setServerError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-lg border border-ucl-accent/30 bg-ucl-surface p-5 sm:p-6"
    >
      <div className="mb-4 flex items-center justify-between border-b border-ucl-border pb-3">
        <div>
          <p className="text-[11px] font-bold tracking-wider text-ucl-accent uppercase">
            Admin Fixture Manager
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

      <div className="mt-4 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        <Select
          id="fx-stage"
          name="stage"
          label="Stage"
          options={stageOptions}
          value={form.stage}
          onChange={handleChange}
          error={errors.stage}
        />
        <Input
          id="fx-date"
          name="matchDate"
          label="Match Date"
          placeholder="e.g. Tue 18 Mar"
          value={form.matchDate}
          onChange={handleChange}
          error={errors.matchDate}
        />
        <Input
          id="fx-kickoff"
          name="kickoff"
          label="Kickoff Time"
          placeholder="21:00 CET"
          value={form.kickoff}
          onChange={handleChange}
          error={errors.kickoff}
        />
        <Select
          id="fx-status"
          name="status"
          label="Status"
          options={statusOptions}
          value={form.status}
          onChange={handleChange}
          error={errors.status}
        />

        <Input
          id="fx-home-club"
          name="homeClub"
          label="Home Club"
          placeholder="Real Madrid"
          value={form.homeClub}
          onChange={handleChange}
          error={errors.homeClub}
        />
        <Input
          id="fx-home-code"
          name="homeCode"
          label="Home Code"
          placeholder="RMA"
          maxLength={6}
          value={form.homeCode}
          onChange={handleChange}
          error={errors.homeCode}
        />
        <Input
          id="fx-away-club"
          name="awayClub"
          label="Away Club"
          placeholder="Bayern Munich"
          value={form.awayClub}
          onChange={handleChange}
          error={errors.awayClub}
        />
        <Input
          id="fx-away-code"
          name="awayCode"
          label="Away Code"
          placeholder="BAY"
          maxLength={6}
          value={form.awayCode}
          onChange={handleChange}
          error={errors.awayCode}
        />

        <Input
          id="fx-venue"
          name="venue"
          label="Venue / Stadium"
          placeholder="Santiago Bernabeu"
          value={form.venue}
          onChange={handleChange}
          error={errors.venue}
        />
        <Input
          id="fx-attendance"
          name="attendance"
          label="Attendance"
          placeholder="TBD"
          value={form.attendance}
          onChange={handleChange}
          error={errors.attendance}
        />
        <Input
          id="fx-home-score"
          name="homeScore"
          type="number"
          min="0"
          max="30"
          label="Home Score (optional)"
          placeholder="—"
          value={form.homeScore}
          onChange={handleChange}
          error={errors.homeScore}
        />
        <Input
          id="fx-away-score"
          name="awayScore"
          type="number"
          min="0"
          max="30"
          label="Away Score (optional)"
          placeholder="—"
          value={form.awayScore}
          onChange={handleChange}
          error={errors.awayScore}
        />
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2.5">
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
