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
  { value: "05", label: "Trivia Qs" },
];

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
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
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
    <section className="flex min-h-[calc(100vh-8.5rem)] items-center py-10 sm:py-12">
      <Container>
        <div className="mx-auto grid max-w-5xl items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="relative overflow-hidden rounded-lg border border-ucl-border bg-ucl-surface lg:col-span-6">
            <div className="relative min-h-[380px] sm:min-h-[460px]">
              <img
                src={loginHero}
                alt="Cristiano Ronaldo holding the UEFA Champions League trophy"
                className="absolute inset-0 h-full w-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ucl-bg via-ucl-bg/70 to-ucl-bg/15" />

              <div className="relative flex h-full min-h-[380px] flex-col justify-end p-6 sm:min-h-[460px] sm:p-7">
                <div className="border-l-4 border-ucl-gold pl-4">
                  <p className="text-[11px] font-bold tracking-widest text-ucl-gold uppercase">
                    Authenticated Session
                  </p>
                  <h2 className="mt-1 text-2xl font-extrabold leading-tight text-white">
                    European Glory, Tracked.
                  </h2>
                  <p className="mt-1.5 max-w-md text-xs leading-relaxed text-slate-300">
                    Sign in to access the PostgreSQL Clubs Directory, role-based
                    controls, and your supporter console.
                  </p>
                </div>

                <div className="mt-5 grid grid-cols-3 divide-x divide-ucl-border border border-ucl-border bg-ucl-bg/90 tabular-nums">
                  {promoStats.map((stat) => (
                    <div key={stat.label} className="px-3 py-2.5">
                      <p className="text-base font-extrabold text-ucl-gold">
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
              eyebrow="UEFA Broadcast Room"
              title="Sign In to UCL Hub"
              subtitle="Use your fan credentials or seeded admin account."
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
                          "Password recovery is handled by your hub administrator. Contact admin@uclhub.com for local resets.",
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
              </form>
            </AuthCard>
          </div>
        </div>
      </Container>
    </section>
  );
}
