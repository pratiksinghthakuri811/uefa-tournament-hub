import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import Container from "./Container";
import BrandLogo from "../ui/BrandLogo";
import Button from "../ui/Button";
import { useAuth } from "../../hooks/useAuth";

const landingLinks = [
  { label: "Features", href: "/#features" },
  { label: "Trophy Leaders", href: "/#honors" },
  { label: "How It Works", href: "/#how" },
  { label: "Terms", to: "/terms" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const isLoginPage = pathname === "/login";
  const isRegisterPage = pathname === "/register";
  const isAuthPage = isLoginPage || isRegisterPage;

  async function handleLogout() {
    await logout();
    setOpen(false);
    navigate("/");
  }

  return (
    <header className="sticky top-0 z-30 border-b border-ucl-border/80 bg-ucl-bg/90 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link to="/" className="shrink-0" onClick={() => setOpen(false)}>
          <BrandLogo />
        </Link>

        {isAuthPage ? (
          <div className="flex items-center gap-2 text-xs sm:text-sm">
            <span className="text-slate-400">
              {isLoginPage ? "New to the hub?" : "Already a member?"}
            </span>
            <Link
              to={isLoginPage ? "/register" : "/login"}
              className="font-semibold text-ucl-gold transition-colors hover:text-ucl-gold-hover"
            >
              {isLoginPage ? "Create Account" : "Sign In"}
            </Link>
          </div>
        ) : (
          <>
            <nav className="hidden items-center gap-7 md:flex">
              {landingLinks.map((link) =>
                link.to ? (
                  <Link
                    key={link.label}
                    to={link.to}
                    className={`text-sm font-medium transition-colors ${
                      pathname === link.to
                        ? "text-ucl-gold"
                        : "text-slate-300 hover:text-ucl-gold"
                    }`}
                  >
                    {link.label}
                  </Link>
                ) : (
                  <a
                    key={link.label}
                    href={link.href}
                    className="text-sm font-medium text-slate-300 transition-colors hover:text-ucl-gold"
                  >
                    {link.label}
                  </a>
                ),
              )}
            </nav>

            <div className="hidden items-center gap-3 md:flex">
              {user ? (
                <>
                  <Button as={Link} to="/dashboard" variant="ghost">
                    Dashboard
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleLogout}
                  >
                    Sign Out
                  </Button>
                </>
              ) : (
                <>
                  <Button as={Link} to="/login" variant="ghost">
                    Sign In
                  </Button>
                  <Button as={Link} to="/register">
                    Create Account
                  </Button>
                </>
              )}
            </div>

            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-ucl-border text-slate-200 transition-colors hover:bg-white/5 md:hidden cursor-pointer"
              onClick={() => setOpen((prev) => !prev)}
              aria-expanded={open}
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </>
        )}
      </Container>

      {!isAuthPage && open && (
        <div className="border-t border-ucl-border bg-ucl-surface md:hidden">
          <Container className="flex flex-col gap-1 py-3">
            {landingLinks.map((link) =>
              link.to ? (
                <Link
                  key={link.label}
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/5"
                >
                  {link.label}
                </Link>
              ) : (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/5"
                >
                  {link.label}
                </a>
              ),
            )}
            <div className="mt-2 flex flex-col gap-2 border-t border-ucl-border pt-3">
              {user ? (
                <>
                  <Button
                    as={Link}
                    to="/dashboard"
                    variant="secondary"
                    onClick={() => setOpen(false)}
                  >
                    Dashboard
                  </Button>
                  <Button type="button" variant="outline" onClick={handleLogout}>
                    Sign Out
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    as={Link}
                    to="/login"
                    variant="secondary"
                    onClick={() => setOpen(false)}
                  >
                    Sign In
                  </Button>
                  <Button
                    as={Link}
                    to="/register"
                    onClick={() => setOpen(false)}
                  >
                    Create Account
                  </Button>
                </>
              )}
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
