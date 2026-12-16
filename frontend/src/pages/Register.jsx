import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail } from "lucide-react";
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
  { value: "Manchester City", label: "Manchester City (1 Trophy)" },
  { value: "Arsenal", label: "Arsenal (Contender)" },
  { value: "Other Club", label: "Other European Club" },
];

const promoHighlights = [
  "Browse and filter the PostgreSQL UEFA Clubs Directory",
  "Lock in Golden Boot projections & follow scoring per 90",
  "Save matchday trivia scores & supporter dashboard state",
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
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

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

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");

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
    <section className="flex min-h-[calc(100vh-8.5rem)] items-center py-10 sm:py-12">
      <Container>
        <div className="mx-auto grid max-w-5xl items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="relative overflow-hidden rounded-lg border border-ucl-border bg-ucl-surface lg:col-span-5">
            <div className="relative min-h-[440px] sm:min-h-[540px]">
              <img
                src={registerTrophy}
                alt="Most UEFA Champions League Titles club ranking and silver trophy"
                className="absolute inset-0 h-full w-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ucl-bg via-ucl-bg/80 to-transparent" />

              <div className="relative flex h-full min-h-[440px] flex-col justify-end p-6 sm:min-h-[540px]">
                <div className="border-l-4 border-ucl-gold pl-4">
                  <p className="text-[11px] font-bold tracking-widest text-ucl-gold uppercase">
                    Supporter Onboarding
                  </p>
                  <h2 className="mt-1 text-2xl font-extrabold leading-tight text-white">
                    Join the Broadcast Hub.
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    New accounts start with the <strong className="text-white">fan</strong> role.
                    Administrators can manage club records and user roles.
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
              subtitle="All fields are validated before creating your PostgreSQL profile."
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
