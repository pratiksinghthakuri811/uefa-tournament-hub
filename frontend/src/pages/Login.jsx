import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Mail } from "lucide-react";
import Container from "../components/layout/Container";
import AuthCard from "../components/auth/AuthCard";
import Alert from "../components/ui/Alert";
import Input from "../components/ui/Input";
import PasswordInput from "../components/ui/PasswordInput";
import Button from "../components/ui/Button";
import { useAuth } from "../hooks/useAuth";
import { validateLogin } from "../utils/validators";
import loginHero from "../assets/login-hero.jpg";

const promoStats = [
  { value: "140", label: "Top Goals" },
  { value: "15", label: "Club Record" },
  { value: "5 Qs", label: "UCL Quiz" },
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

export default function Login() {
  const { login } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
    rememberDevice: false,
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

    const nextErrors = validateLogin(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      await login({ email: form.email.trim(), password: form.password });
      const destination = location.state?.from?.pathname || "/dashboard";
      navigate(destination, { replace: true });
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
            <div className="relative min-h-[380px] sm:min-h-[470px]">
              <img
                src={loginHero}
                alt="Cristiano Ronaldo holding the UEFA Champions League trophy"
                className="absolute inset-0 h-full w-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ucl-bg via-ucl-bg/65 to-ucl-bg/15" />

              <div className="relative flex h-full min-h-[380px] flex-col justify-end p-6 sm:min-h-[470px] sm:p-8">
                <div className="border-l-4 border-ucl-gold pl-4">
                  <h2 className="text-2xl font-extrabold leading-tight text-white sm:text-3xl">
                    European Glory, Tracked.
                  </h2>
                  <p className="mt-2 max-w-md text-xs leading-relaxed text-slate-300 sm:text-sm">
                    Follow all-time top scorers, club trophy counts, Golden Boot
                    projections, and matchday trivia.
                  </p>
                </div>

                <div className="mt-6 grid grid-cols-3 gap-3">
                  {promoStats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-xl border border-white/10 bg-black/55 px-3 py-2.5 backdrop-blur-md"
                    >
                      <p className="text-base font-extrabold text-ucl-gold sm:text-lg">
                        {stat.value}
                      </p>
                      <p className="text-[11px] text-slate-300">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <AuthCard
              eyebrow="UEFA Champions Trivia & Stats"
              title="Sign In to UCL Hub"
              subtitle="Access your saved Golden Boot picks and quiz scores."
              footer={
                <>
                  Don&apos;t have an account?{" "}
                  <Link
                    to="/register"
                    className="font-semibold text-ucl-gold hover:text-ucl-gold-hover"
                  >
                    Sign up free
                  </Link>
                </>
              }
            >
              <form
                onSubmit={handleSubmit}
                noValidate
                className="flex flex-col gap-4"
              >
                {location.state?.registered && (
                  <Alert type="success">
                    Fan account created! Sign in with your email and password.
                  </Alert>
                )}
                <Alert>{serverError}</Alert>
                <Alert type="info">{infoMessage}</Alert>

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

                <PasswordInput
                  id="password"
                  name="password"
                  label="Password"
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  value={form.password}
                  onChange={handleChange}
                  error={errors.password}
                  rightLabel={
                    <button
                      type="button"
                      onClick={() =>
                        setInfoMessage(
                          "Password recovery is coming in a future sprint. Please contact the hub administrator if you need a reset.",
                        )
                      }
                      className="text-xs font-medium text-ucl-gold hover:text-ucl-gold-hover cursor-pointer"
                    >
                      Forgot password?
                    </button>
                  }
                />

                <label className="flex items-center gap-2.5 text-xs text-slate-400 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    name="rememberDevice"
                    checked={form.rememberDevice}
                    onChange={handleChange}
                    className="h-4 w-4 rounded border-ucl-border bg-ucl-input accent-ucl-gold"
                  />
                  <span>Keep me signed in on this device</span>
                </label>

                <Button
                  type="submit"
                  className="mt-1 w-full"
                  disabled={submitting}
                >
                  {submitting ? "Signing in..." : "Sign In to UCL Hub"}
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
                      "Google OAuth is not configured for this local academic build. Please sign in with your email and password.",
                    )
                  }
                >
                  <GoogleMark />
                  <span>Continue with Google</span>
                </Button>
              </form>
            </AuthCard>
          </div>
        </div>
      </Container>
    </section>
  );
}
