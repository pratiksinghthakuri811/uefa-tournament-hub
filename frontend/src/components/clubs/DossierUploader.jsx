import { useState } from "react";
import { FileUp, Trash2 } from "lucide-react";
import Alert from "../ui/Alert";
import Button from "../ui/Button";
import { removeClubDossier, uploadClubDossier } from "../../api/clubs";
import { MAX_PDF_SIZE } from "../../utils/validators";

export default function DossierUploader({ club, onChange }) {
  const [file, setFile] = useState(null);
  const [inputKey, setInputKey] = useState(0);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  function handleChoose(e) {
    const chosen = e.target.files?.[0];
    setError("");
    setNotice("");
    if (!chosen) {
      setFile(null);
      return;
    }
    if (chosen.type !== "application/pdf") {
      setFile(null);
      setError("Choose a valid PDF document.");
      return;
    }
    if (chosen.size > MAX_PDF_SIZE) {
      setFile(null);
      setError("PDF dossier must be smaller than 5 MB.");
      return;
    }
    setFile(chosen);
  }

  async function handleUpload() {
    if (!file) return;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const formData = new FormData();
      formData.append("file", file);
      const data = await uploadClubDossier(club.id, formData);
      onChange(data.club);
      setFile(null);
      setInputKey((prev) => prev + 1);
      setNotice("Scouting dossier uploaded.");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function handleRemove() {
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const data = await removeClubDossier(club.id);
      onChange(data.club);
      setNotice("Scouting dossier removed.");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-2.5 border-t border-ucl-border pt-4">
      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold text-ucl-text">Scouting Dossier PDF</span>
        <span
          className={`text-[10px] font-bold uppercase ${
            club.hasDossier ? "text-emerald-700" : "text-ucl-muted"
          }`}
        >
          {club.hasDossier ? "Uploaded" : "None"}
        </span>
      </div>

      <Alert type="success">{notice}</Alert>
      <Alert>{error}</Alert>

      <input
        key={inputKey}
        type="file"
        accept="application/pdf"
        onChange={handleChoose}
        aria-label={`Upload scouting dossier PDF for ${club.name}`}
        className="block w-full text-[11px] text-ucl-muted file:mr-3 file:cursor-pointer file:rounded file:border file:border-ucl-border file:bg-ucl-surface file:px-3 file:py-1.5 file:text-[11px] file:font-semibold file:text-ucl-text hover:file:border-ucl-accent/60 hover:file:text-ucl-accent"
      />

      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          className="min-h-8 px-3 text-[11px]"
          disabled={!file || busy}
          onClick={handleUpload}
        >
          <FileUp className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{busy ? "Working..." : "Upload PDF"}</span>
        </Button>

        {club.hasDossier && (
          <Button
            type="button"
            variant="outline"
            className="min-h-8 px-3 text-[11px]"
            disabled={busy}
            onClick={handleRemove}
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Remove</span>
          </Button>
        )}
      </div>
    </div>
  );
}
