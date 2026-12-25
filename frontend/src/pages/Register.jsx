import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Camera, Mail } from "lucide-react";
import Container from "../components/layout/Container";
import AuthCard from "../components/auth/AuthCard";
import Alert from "../components/ui/Alert";
import Input from "../components/ui/Input";
import PasswordInput from "../components/ui/PasswordInput";
import Select from "../components/ui/Select";
import Button from "../components/ui/Button";
import { useAuth } from "../hooks/useAuth";
import { validateAvatarFile, validateRegister } from "../utils/validators";
import registerTrophy from "../assets/register-trophy.jpg";

const uclClubs = [
  { value: "Real Madrid", label: "Real Madrid (15 Trophies)" },
  { value: "AC Milan", label: "AC Milan (7 Trophies)" },
  { value: "Bayern Munich", label: "Bayern Munich (6 Trophies)" },
  { value: "Liverpool FC", label: "Liverpool FC (6 Trophies)" },
  { value: "FC Barcelona", label: "FC Barcelona (5 Trophies)" },
  { value: "Ajax", label: "Ajax (4 Trophies)" },
  { value: "Inter Milan", label: "Inter Milan (3 Trophies)" },
  { value: "Manchester United", label: "Manchester United (3 Trophies)" },
  { value: "Juventus", label: "Juventus (2 Trophies)" },
  { value: "Chelsea", label: "Chelsea (2 Trophies)" },
  { value: "Manchester City", label: "Manchester City (1 Trophy)" },
  { value: "Arsenal", label: "Arsenal (Contender)" },
  { value: "Other Club", label: "Other European Club" },
];

const promoHighlights = [
  "Follow UEFA clubs and unlock scouting dossier PDFs",
  "Create, edit, and track matchday score predictions",
  "Save Golden Boot projections & trivia high scores",
];

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    favoriteClub: "Real Madrid",
    password: "",
    confirmPassword: "",
    acceptedTerms: false,
  });
  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState("");
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    return () => {
      if (avatarPreview) URL.revokeObjectURL(avatarPreview);
    };
  }, [avatarPreview]);

  function handleChange(e) {
    const { name, type, value, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  }

  function handleAvatarChange(e) {
    const chosen = e.target.files?.[0];
    if (!chosen) {
      setAvatarFile(null);
      setAvatarPreview("");
      return;
    }

    const fileError = validateAvatarFile(chosen);
    if (fileError) {
      setAvatarFile(null);
      setAvatarPreview("");
      setErrors((prev) => ({ ...prev, avatar: fileError }));
      return;
    }

    setAvatarFile(chosen);
    setAvatarPreview(URL.createObjectURL(chosen));
    setErrors((prev) => ({ ...prev, avatar: "" }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");

    const nextErrors = validateRegister(form, avatarFile);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const payload = new FormData();
      payload.append("name", form.name.trim());
      payload.append("email", form.email.trim());
      payload.append("favoriteClub", form.favoriteClub);
      payload.append("password", form.password);
      payload.append("avatar", avatarFile);

      await register(payload);
      navigate("/login", { state: { registered: true } });
    } catch (error) {
      setServerError(error.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="flex min-h-[calc(100vh-8.5rem)] items-center py-10 sm:py-12">
      <Container>
        <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="relative overflow-hidden rounded-lg border border-ucl-border bg-ucl-surface lg:col-span-5">
            <div className="relative min-h-[440px] sm:min-h-[580px]">
              <img
                src={registerTrophy}
                alt="Most UEFA Champions League Titles club ranking and silver trophy"
                className="absolute inset-0 h-full w-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ucl-bg via-ucl-bg/80 to-transparent" />

              <div className="relative flex h-full min-h-[440px] flex-col justify-end p-6 sm:min-h-[580px]">
                <div className="border-l-4 border-ucl-gold pl-4">
                  <p className="text-[11px] font-bold tracking-widest text-ucl-gold uppercase">
                    Supporter Onboarding
                  </p>
                  <h2 className="mt-1 text-2xl font-extrabold leading-tight text-white">
                    Join the Broadcast Hub.
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    Fan accounts require a profile picture during registration.
                    Admin profile pictures remain optional.
                  </p>
                </div>

                <ul className="mt-5 space-y-2 border-t border-ucl-border/80 pt-4">
                  {promoHighlights.map((text) => (
                    <li
                      key={text}
                      className="flex items-start gap-2 text-xs text-slate-200"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ucl-gold" />
                      <span>{text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <AuthCard
              eyebrow="Fan Registration"
              title="Create Fan Account"
              subtitle="Upload your supporter photo and complete your PostgreSQL profile."
              footer={
                <>
                  Already have an account?{" "}
                  <Link
                    to="/login"
                    className="font-semibold text-ucl-gold hover:text-ucl-gold-hover"
                  >
                    Sign in
                  </Link>
                </>
              }
            >
              <form
                onSubmit={handleSubmit}
                noValidate
                className="flex flex-col gap-3.5"
              >
                <Alert>{serverError}</Alert>

                <div className="rounded-md border border-ucl-border bg-ucl-bg p-3.5">
                  <div className="flex flex-col items-start gap-3.5 sm:flex-row sm:items-center">
                    {avatarPreview ? (
                      <img
                        src={avatarPreview}
                        alt="Selected supporter profile preview"
                        className="h-16 w-16 shrink-0 rounded-full object-cover ring-2 ring-ucl-gold"
                      />
                    ) : (
                      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-dashed border-ucl-gold/50 bg-ucl-surface text-ucl-gold">
                        <Camera className="h-6 w-6" aria-hidden="true" />
                      </div>
                    )}

                    <div className="min-w-0 flex-1 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <label
                          htmlFor="register-avatar"
                          className="text-xs font-semibold text-slate-200"
                        >
                          Profile Picture *
                        </label>
                        <span className="rounded border border-ucl-gold/40 bg-ucl-gold/10 px-1.5 py-0.5 text-[10px] font-bold tracking-wider text-ucl-gold uppercase">
                          Mandatory
                        </span>
                      </div>
                      <input
                        id="register-avatar"
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={handleAvatarChange}
                        className="block w-full text-xs text-slate-300 file:mr-3 file:cursor-pointer file:rounded file:border file:border-ucl-border file:bg-ucl-input file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white hover:file:border-ucl-gold/60 hover:file:text-ucl-gold"
                      />
                      <p className="text-[11px] text-slate-400">
                        JPG, PNG, or WebP up to 2 MB.
                      </p>
                    </div>
                  </div>
                  {errors.avatar && (
                    <p className="mt-2 text-xs text-red-400">{errors.avatar}</p>
                  )}
                </div>

                <div className="grid gap-3.5 sm:grid-cols-2">
                  <Input
                    id="name"
                    name="name"
                    label="Display name"
                    placeholder="e.g. Jude Bellingham"
                    autoComplete="name"
                    value={form.name}
                    onChange={handleChange}
                    error={errors.name}
                  />

                  <Input
                    id="email"
                    name="email"
                    type="email"
                    label="Email address"
                    placeholder="supporter@uclhub.com"
                    autoComplete="email"
                    icon={Mail}
                    value={form.email}
                    onChange={handleChange}
                    error={errors.email}
                  />
                </div>

                <Select
                  id="favoriteClub"
                  name="favoriteClub"
                  label="Favorite UCL club"
                  options={uclClubs}
                  value={form.favoriteClub}
                  onChange={handleChange}
                  error={errors.favoriteClub}
                />

                <div className="grid gap-3.5 sm:grid-cols-2">
                  <PasswordInput
                    id="password"
                    name="password"
                    label="Password"
                    placeholder="Create a password"
                    autoComplete="new-password"
                    hint="Min 8 chars & at least 1 number"
                    value={form.password}
                    onChange={handleChange}
                    error={errors.password}
                  />

                  <PasswordInput
                    id="confirmPassword"
                    name="confirmPassword"
                    label="Confirm password"
                    placeholder="Repeat password"
                    autoComplete="new-password"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    error={errors.confirmPassword}
                  />
                </div>

                <div>
                  <label className="flex items-start gap-2.5 text-xs text-slate-400 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      name="acceptedTerms"
                      checked={form.acceptedTerms}
                      onChange={handleChange}
                      className="mt-0.5 h-4 w-4 rounded border-ucl-border bg-ucl-input accent-ucl-gold"
                    />
                    <span>
                      I agree to the{" "}
                      <Link
                        to="/terms"
                        className="font-semibold text-ucl-gold underline-offset-2 hover:underline"
                      >
                        Terms &amp; Conditions
                      </Link>{" "}
                      and{" "}
                      <Link
                        to="/terms#privacy"
                        className="font-semibold text-ucl-gold underline-offset-2 hover:underline"
                      >
                        Privacy Notice
                      </Link>
                      .
                    </span>
                  </label>
                  {errors.acceptedTerms && (
                    <p className="mt-1 text-xs text-red-400">
                      {errors.acceptedTerms}
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  className="mt-1 w-full"
                  disabled={submitting}
                >
                  {submitting ? "Creating Fan Account..." : "Create Fan Account"}
                </Button>
              </form>
            </AuthCard>
          </div>
        </div>
      </Container>
    </section>
  );
}
