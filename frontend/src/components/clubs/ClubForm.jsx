import { useState } from "react";
import Alert from "../ui/Alert";
import Button from "../ui/Button";
import Input from "../ui/Input";
import Select from "../ui/Select";
import { CLUB_STATUS_OPTIONS, validateClub } from "../../utils/validators";

const statusOptions = CLUB_STATUS_OPTIONS.map((status) => ({
  value: status,
  label: status,
}));

function buildInitialState(initial) {
  return {
    name: initial?.name ?? "",
    shortCode: initial?.shortCode ?? "",
    country: initial?.country ?? "",
    stadium: initial?.stadium ?? "",
    manager: initial?.manager ?? "",
    uclTitles: initial?.uclTitles ?? 0,
    foundedYear: initial?.foundedYear ?? 1900,
    status: initial?.status ?? "League Phase",
  };
}

export default function ClubForm({
  initial = null,
  title,
  submitLabel,
  onSubmit,
  onCancel,
}) {
  const [form, setForm] = useState(() => buildInitialState(initial));
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === "shortCode" ? value.toUpperCase() : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");

    const nextErrors = validateClub(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      await onSubmit({
        name: form.name.trim(),
        shortCode: form.shortCode.trim().toUpperCase(),
        country: form.country.trim(),
        stadium: form.stadium.trim(),
        manager: form.manager.trim() || "TBD",
        uclTitles: Number(form.uclTitles),
        foundedYear: Number(form.foundedYear),
        status: form.status,
      });
    } catch (error) {
      setServerError(error.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-lg border border-ucl-accent/35 bg-ucl-surface p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ucl-border pb-3">
        <div>
          <p className="text-[11px] font-bold tracking-wider text-ucl-accent uppercase">
            Admin CRUD Control
          </p>
          <h2 className="text-base font-bold text-ucl-text">{title}</h2>
        </div>
        <Button type="button" variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
      </div>

      <div className="mt-4 space-y-4">
        <Alert>{serverError}</Alert>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Input
            id="club-name"
            name="name"
            label="Club Name"
            placeholder="e.g. Borussia Dortmund"
            value={form.name}
            onChange={handleChange}
            error={errors.name}
          />
          <Input
            id="club-shortCode"
            name="shortCode"
            label="Broadcast Code"
            placeholder="e.g. BVB"
            maxLength={6}
            value={form.shortCode}
            onChange={handleChange}
            error={errors.shortCode}
          />
          <Input
            id="club-country"
            name="country"
            label="Country"
            placeholder="e.g. Germany"
            value={form.country}
            onChange={handleChange}
            error={errors.country}
          />
          <Select
            id="club-status"
            name="status"
            label="Tournament Stage"
            options={statusOptions}
            value={form.status}
            onChange={handleChange}
            error={errors.status}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Input
            id="club-stadium"
            name="stadium"
            label="Home Stadium"
            placeholder="e.g. Signal Iduna Park"
            value={form.stadium}
            onChange={handleChange}
            error={errors.stadium}
          />
          <Input
            id="club-manager"
            name="manager"
            label="Head Coach"
            placeholder="e.g. Niko Kovac"
            value={form.manager}
            onChange={handleChange}
            error={errors.manager}
          />
          <Input
            id="club-uclTitles"
            name="uclTitles"
            type="number"
            min={0}
            max={50}
            label="UCL Titles"
            value={form.uclTitles}
            onChange={handleChange}
            error={errors.uclTitles}
          />
          <Input
            id="club-foundedYear"
            name="foundedYear"
            type="number"
            min={1850}
            max={2026}
            label="Founded Year"
            value={form.foundedYear}
            onChange={handleChange}
            error={errors.foundedYear}
          />
        </div>
      </div>

      <div className="mt-5 flex flex-wrap justify-end gap-2.5 border-t border-ucl-border pt-4">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Discard
        </Button>
        <Button type="submit" disabled={submitting}>
          {submitting ? "Saving..." : submitLabel}
        </Button>
      </div>
    </form>
  );
}
