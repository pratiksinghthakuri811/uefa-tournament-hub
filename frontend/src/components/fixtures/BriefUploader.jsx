import { useState } from "react";
import { FileUp, Trash2 } from "lucide-react";
import Alert from "../ui/Alert";
import { removeFixtureBrief, uploadFixtureBrief } from "../../api/fixtures";
import { MAX_PDF_SIZE } from "../../utils/validators";

export default function BriefUploader({ fixture, onChange }) {
  const [file, setFile] = useState(null);
  const [inputKey, setInputKey] = useState(0);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  function handleChoose(e) {
    const chosen = e.target.files?.[0];
    setError("");
    if (!chosen) {
      setFile(null);
      return;
    }
    if (chosen.type !== "application/pdf") {
      setFile(null);
      setError("PDF only");
      return;
    }
    if (chosen.size > MAX_PDF_SIZE) {
      setFile(null);
      setError("Max 5 MB");
      return;
    }
    setFile(chosen);
  }

  async function handleUpload() {
    if (!file) return;
    setBusy(true);
    setError("");
    try {
      const formData = new FormData();
      formData.append("file", file);
      const data = await uploadFixtureBrief(fixture.id, formData);
      onChange(data.fixture);
      setFile(null);
      setInputKey((prev) => prev + 1);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function handleRemove() {
    setBusy(true);
    setError("");
    try {
      const data = await removeFixtureBrief(fixture.id);
      onChange(data.fixture);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-col gap-1.5">
      <Alert>{error}</Alert>
      <div className="flex flex-wrap items-center gap-2">
        <input
          key={inputKey}
          type="file"
          accept="application/pdf"
          onChange={handleChoose}
          aria-label={`Upload match brief PDF for ${fixture.homeCode} vs ${fixture.awayCode}`}
          className="max-w-[210px] text-[11px] text-ucl-muted file:mr-2 file:cursor-pointer file:rounded file:border file:border-ucl-border file:bg-ucl-surface file:px-2.5 file:py-1 file:text-[10px] file:font-semibold file:text-ucl-text hover:file:border-ucl-accent/60"
        />
        <button
          type="button"
          disabled={!file || busy}
          onClick={handleUpload}
          className="inline-flex items-center gap-1 rounded border border-ucl-accent/35 bg-ucl-accent/10 px-2.5 py-1 text-[10px] font-bold text-ucl-accent hover:bg-ucl-accent/15 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
        >
          <FileUp className="h-3 w-3" aria-hidden="true" />
          <span>{busy ? "..." : "Upload Brief"}</span>
        </button>
        {fixture.hasBrief && (
          <button
            type="button"
            disabled={busy}
            onClick={handleRemove}
            className="inline-flex items-center gap-1 rounded border border-red-200 px-2 py-1 text-[10px] font-semibold text-ucl-live hover:bg-red-50 disabled:opacity-40 cursor-pointer"
          >
            <Trash2 className="h-3 w-3" aria-hidden="true" />
            <span>Remove PDF</span>
          </button>
        )}
      </div>
    </div>
  );
}
