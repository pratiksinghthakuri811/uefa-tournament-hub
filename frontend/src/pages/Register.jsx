import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Flame, Mail, Sparkles, Trophy } from "lucide-react";
import Container from "../components/layout/Container";
import AuthCard from "../components/auth/AuthCard";
import Alert from "../components/ui/Alert";
import Input from "../components/ui/Input";
import PasswordInput from "../components/ui/PasswordInput";
import Select from "../components/ui/Select";
import Button from "../components/ui/Button";
import { useAuth } from "../hooks/useAuth";
import { validateRegister } from "../utils/validators";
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
  { value: "Porto", label: "Porto (2 Trophies)" },
  { value: "Other Club", label: "Other European Club" },
];

const promoHighlights = [
  {
    icon: Trophy,
    text: "Track club trophy rankings from Real Madrid to Porto",
  },
  {
    icon: Flame,
    text: "Live Golden Boot probability & goal-per-90 projections",
  },
  {
    icon: Sparkles,
    text: "Unlock matchday trivia badges & supporter streaks",
  },
];

function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
      <path
        fill="currentColor"
        d="M21.35 11.1H12v2.92h5.35c-.23 1.44-1.67 4.22-5.35 4.22-3.22 0-5.85-2.66-5.85-5.94s2.63-5.94 5.85-5.94c1.83 0 3.06.78 3.76 1.45l2.56-2.48C16.68 3.82 14.55 2.9 12 2.9 6.98 2.9 2.9 6.98 2.9 12s4.08 9.1 9.1 9.1c5.25 0 8.73-3.69 8.73-8.89 0-.6-.06-1.05-.14-1.11Z"
      />
    </svg>
  );
}

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    favoriteClub: "Real Madrid",
    password: "",
    acceptedTerms: true,
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [infoMessage, setInfoMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function handleChange(e) {
    const { name, type, value, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");
    setInfoMessage("");

    const nextErrors = validateRegister(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      await register({
        name: form.name.trim(),
        email: form.email.trim(),
        favoriteClub: form.favoriteClub,
        password: form.password,
      });
      navigate("/login", { state: { registered: true } });
    } catch (error) {
      setServerError(error.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="flex min-h-[calc(100vh-8.5rem)] items-center py-10 sm:py-14">
      <Container>
        <div className="mx-auto grid max-w-5xl items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="relative overflow-hidden rounded-2xl border border-ucl-border bg-ucl-surface shadow-2xl shadow-black/50 lg:col-span-6">
            <div className="relative min-h-[470px] sm:min-h-[560px]">
              <img
                src={registerTrophy}
                alt="Most UEFA Champions League Titles club ranking and silver trophy"
                className="absolute inset-0 h-full w-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ucl-bg via-ucl-bg/75 to-transparent" />

              <div className="relative flex h-full min-h-[470px] flex-col justify-end p-6 sm:min-h-[560px] sm:p-8">
                <div className="mt-6">
                  <div className="border-l-4 border-ucl-gold pl-4">
                    <h2 className="text-2xl font-extrabold leading-tight text-white sm:text-3xl">
                      Join the Tournament Hub.
                    </h2>
                    <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                      Save your Champions League quiz streaks, pick your Golden
                      Boot favorite, and follow Europe&apos;s most decorated
                      clubs.
                    </p>
                  </div>

                  <ul className="mt-5 space-y-2.5">
                    {promoHighlights.map(({ icon: Icon, text }) => (
                      <li
                        key={text}
                        className="flex items-center gap-2.5 text-xs text-slate-200"
                      >
                        <Icon
                          className="h-3.5 w-3.5 shrink-0 text-ucl-gold"
                          aria-hidden="true"
                        />
                        <span>{text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <AuthCard
              eyebrow="Fan Registration"
              title="Create Fan Account"
              subtitle="Set up your profile in under a minute."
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
                className="flex flex-col gap-4"
              >
                <Alert>{serverError}</Alert>
                <Alert type="info">{infoMessage}</Alert>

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

                <Select
                  id="favoriteClub"
                  name="favoriteClub"
                  label="Favorite UCL club"
                  options={uclClubs}
                  value={form.favoriteClub}
                  onChange={handleChange}
                  error={errors.favoriteClub}
                />

                <PasswordInput
                  id="password"
                  name="password"
                  label="Password"
                  placeholder="Create a password"
                  autoComplete="new-password"
                  hint="Minimum 8 characters with at least one number"
                  value={form.password}
                  onChange={handleChange}
                  error={errors.password}
                />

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

                <div className="relative my-1 flex items-center justify-center">
                  <div className="h-px w-full bg-ucl-border" />
                  <span className="bg-ucl-surface px-3 text-[11px] font-medium text-slate-500 uppercase">
                    OR
                  </span>
                  <div className="h-px w-full bg-ucl-border" />
                </div>

                <Button
                  type="button"
                  variant="secondary"
                  className="w-full"
                  onClick={() =>
                    setInfoMessage(
                      "Google Sign-Up is not configured for this local academic build. Please register using the form above.",
                    )
                  }
                >
                  <GoogleMark />
                  <span>Sign Up with Google</span>
                </Button>
              </form>
            </AuthCard>
          </div>
        </div>
      </Container>
    </section>
  );
}
