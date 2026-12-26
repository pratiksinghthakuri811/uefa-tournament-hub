import { useEffect, useState } from "react";
import { Upload, Trash2 } from "lucide-react";
import Avatar from "../ui/Avatar";
import Alert from "../ui/Alert";
import Button from "../ui/Button";
import { useAuth } from "../../hooks/useAuth";
import { removeAvatar, uploadAvatar } from "../../api/profile";
import { validateAvatarFile } from "../../utils/validators";

export default function AvatarUploader() {
  const { user, isAdmin, updateUser } = useAuth();
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [inputKey, setInputKey] = useState(0);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  function clearFile() {
    setFile(null);
    setPreview("");
  }

  function handleChoose(e) {
    const chosen = e.target.files?.[0];
    setError("");
    setNotice("");
    if (!chosen) {
      clearFile();
      return;
    }

    const validationError = validateAvatarFile(chosen);
    if (validationError) {
      clearFile();
      setError(validationError);
      return;
    }

    setFile(chosen);
    setPreview(URL.createObjectURL(chosen));
  }

  async function handleUpload() {
    if (!file) return;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const formData = new FormData();
      formData.append("avatar", file);
      const data = await uploadAvatar(formData);
      updateUser(data.user);
      clearFile();
      setInputKey((prev) => prev + 1);
      setNotice("Profile picture updated.");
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
      const data = await removeAvatar();
      updateUser(data.user);
      setNotice("Profile picture removed.");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  const hasAvatar = Boolean(user?.avatarPath);

  return (
    <div className="flex flex-col gap-4">
      <Alert type="success">{notice}</Alert>
      <Alert>{error}</Alert>

      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
        {preview ? (
          <img
            src={preview}
            alt="Preview of selected profile picture"
            className="h-24 w-24 shrink-0 rounded-full object-cover ring-2 ring-ucl-accent"
          />
        ) : (
          <Avatar user={user} size="lg" />
        )}

        <div className="w-full min-w-0 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center rounded border px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase ${
                isAdmin
                  ? "border-ucl-border bg-ucl-bg text-ucl-muted"
                  : "border-ucl-accent/35 bg-ucl-accent/10 text-ucl-accent"
              }`}
            >
              {isAdmin ? "Optional for Admin" : "Required for Fans"}
            </span>
            <span className="text-[11px] text-ucl-muted">
              JPG, PNG, or WebP &bull; Max 2 MB
            </span>
          </div>

          <input
            key={inputKey}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleChoose}
            aria-label="Choose a profile picture"
            className="block w-full text-xs text-ucl-muted file:mr-3 file:cursor-pointer file:rounded-md file:border file:border-ucl-border file:bg-ucl-surface file:px-3.5 file:py-2 file:text-xs file:font-semibold file:text-ucl-text hover:file:border-ucl-accent/70 hover:file:text-ucl-accent"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <Button type="button" onClick={handleUpload} disabled={!file || busy}>
          <Upload className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{busy ? "Uploading..." : hasAvatar ? "Replace Picture" : "Upload Picture"}</span>
        </Button>

        {isAdmin && hasAvatar && (
          <Button
            type="button"
            variant="outline"
            onClick={handleRemove}
            disabled={busy}
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Remove Picture</span>
          </Button>
        )}

        {!isAdmin && (
          <p className="text-[11px] text-ucl-muted">
            Fans must keep a profile picture active. Upload a new image to replace it.
          </p>
        )}
      </div>
    </div>
  );
}
