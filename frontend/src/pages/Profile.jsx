import { useState } from "react";
import Container from "../components/layout/Container";
import Alert from "../components/ui/Alert";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import Select from "../components/ui/Select";
import AvatarUploader from "../components/profile/AvatarUploader";
import { updateProfile } from "../api/profile";
import { useAuth } from "../hooks/useAuth";
import { validateProfile } from "../utils/validators";

const clubOptions = [
  "Real Madrid",
  "AC Milan",
  "Bayern Munich",
  "Liverpool FC",
  "FC Barcelona",
  "Ajax",
  "Inter Milan",
  "Manchester United",
  "Juventus",
  "Chelsea",
  "Manchester City",
  "Arsenal",
  "Other Club",
].map((club) => ({ value: club, label: club }));

function formatMemberSince(value) {
  if (!value) return "Unavailable";
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return String(value);
  return parsed.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function Profile() {
  const { user, isAdmin, updateUser } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || "",
    favoriteClub: user?.favoriteClub || "Real Madrid",
  });
  const [errors, setErrors] = useState({});
  const [notice, setNotice] = useState("");
  const [serverError, setServerError] = useState("");
  const [saving, setSaving] = useState(false);

  const missingRequiredAvatar = !isAdmin && !user?.avatarPath;

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  }

  async function handleSaveDetails(e) {
    e.preventDefault();
    setNotice("");
    setServerError("");
    const nextErrors = validateProfile(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSaving(true);
    try {
      const data = await updateProfile({
        name: form.name.trim(),
        favoriteClub: form.favoriteClub,
      });
      updateUser(data.user);
      setNotice("Profile details updated.");
    } catch (err) {
      setServerError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="py-10 sm:py-12">
      <Container>
        <div className="overflow-hidden rounded-lg border border-ucl-border bg-ucl-surface">
          <div className="relative h-32 w-full sm:h-40">
            <img
              src="/gallery/tunnel-walkout.jpg"
              alt="Players tunnel leading onto a floodlit pitch"
              className="h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ucl-surface via-ucl-surface/65 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex flex-col justify-between gap-2 px-6 pb-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-[11px] font-bold tracking-[0.16em] text-ucl-gold uppercase">
                  Supporter Identity
                </p>
                <h1 className="mt-0.5 text-2xl font-extrabold text-white sm:text-3xl">
                  Your Profile
                </h1>
              </div>
              <span
                className={`inline-flex w-fit items-center rounded border px-2.5 py-1 text-[11px] font-bold uppercase ${
                  isAdmin
                    ? "border-ucl-gold/40 bg-ucl-gold/10 text-ucl-gold"
                    : "border-ucl-border bg-ucl-bg/90 text-slate-200"
                }`}
              >
                {user.role} &bull; #{user.id}
              </span>
            </div>
          </div>
        </div>

        {missingRequiredAvatar && (
          <div className="mt-5">
            <Alert type="info">
              Your fan account does not have a profile picture yet. Please upload a
              JPG, PNG, or WebP image below to complete your profile.
            </Alert>
          </div>
        )}

        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className="rounded-lg border border-ucl-border bg-ucl-surface p-6 lg:col-span-5">
            <h2 className="text-lg font-bold text-white">Profile Picture</h2>
            <p className="mt-1 text-xs text-slate-400">
              {isAdmin
                ? "Administrators may optionally keep or remove a profile photo."
                : "Mandatory for fan accounts. Upload a new image to replace your current photo."}
            </p>
            <div className="mt-5">
              <AvatarUploader />
            </div>

            <dl className="mt-6 space-y-2.5 border-t border-ucl-border pt-5 text-xs">
              <div className="flex items-center justify-between gap-2">
                <dt className="text-slate-400">Email</dt>
                <dd className="break-all font-medium text-white">{user.email}</dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-slate-400">Account Role</dt>
                <dd className="font-bold uppercase text-ucl-gold">{user.role}</dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-slate-400">Member Since</dt>
                <dd className="font-medium text-slate-200 tabular-nums">
                  {formatMemberSince(user.createdAt)}
                </dd>
              </div>
            </dl>
          </div>

          <div className="rounded-lg border border-ucl-border bg-ucl-surface p-6 lg:col-span-7">
            <h2 className="text-lg font-bold text-white">Account Details</h2>
            <p className="mt-1 text-xs text-slate-400">
              Update your broadcast display name and highlighted club preference.
            </p>

            <form
              onSubmit={handleSaveDetails}
              noValidate
              className="mt-5 space-y-4"
            >
              <Alert type="success">{notice}</Alert>
              <Alert>{serverError}</Alert>

              <Input
                id="profile-name"
                name="name"
                label="Display Name"
                value={form.name}
                onChange={handleChange}
                error={errors.name}
              />

              <Select
                id="profile-club"
                name="favoriteClub"
                label="Favorite UCL Club"
                options={clubOptions}
                value={form.favoriteClub}
                onChange={handleChange}
                error={errors.favoriteClub}
              />

              <div className="pt-1">
                <Button type="submit" disabled={saving}>
                  {saving ? "Saving..." : "Save Profile Details"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </Container>
    </section>
  );
}
