import { useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import Container from "./Container";
import Avatar from "../ui/Avatar";
import BrandLogo from "../ui/BrandLogo";
import Button from "../ui/Button";
import { useAuth } from "../../hooks/useAuth";

const publicLinks = [
  { label: "Fixtures", to: "/fixtures" },
  { label: "Scorers", to: "/scorers" },
  { label: "Trivia", to: "/trivia" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { user, isAdmin, logout } = useAuth();

  const isLoginPage = pathname === "/login";
  const isRegisterPage = pathname === "/register";
  const isAuthPage = isLoginPage || isRegisterPage;

  const navItems = [
    ...publicLinks,
    ...(user
      ? [
          { label: "Clubs", to: "/clubs" },
          { label: "Predictions", to: "/predictions" },
          { label: "Dashboard", to: "/dashboard" },
          { label: "Profile", to: "/profile" },
        ]
      : []),
    ...(isAdmin ? [{ label: "Users", to: "/admin/users" }] : []),
  ];

  async function handleLogout() {
    await logout();
    setOpen(false);
    navigate("/");
  }

  return (
    <header className="sticky top-0 z-30 border-b border-ucl-border bg-ucl-bg/95 backdrop-blur-sm">
      <Container className="flex h-14 items-center justify-between gap-4">
        <Link to="/" className="shrink-0" onClick={() => setOpen(false)}>
          <BrandLogo />
        </Link>

        {isAuthPage ? (
          <div className="flex items-center gap-2 text-xs sm:text-sm">
            <span className="text-slate-400">
              {isLoginPage ? "New to the hub?" : "Already registered?"}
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
            <nav
              aria-label="Main navigation"
              className="hidden items-center gap-1 lg:flex"
            >
              {navItems.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `rounded-md px-2.5 py-1.5 text-xs font-semibold tracking-wide uppercase transition-colors ${
                      isActive
                        ? "bg-ucl-surface-elevated text-ucl-gold"
                        : "text-slate-300 hover:bg-white/5 hover:text-white"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            <div className="hidden items-center gap-2.5 lg:flex">
              {user ? (
                <>
                  <Link
                    to="/profile"
                    className="flex items-center gap-2 rounded-md border border-ucl-border bg-ucl-surface px-2 py-1 transition-colors hover:border-ucl-gold/50"
                  >
                    <Avatar user={user} size="xs" />
                    <span
                      className={`text-[10px] font-bold tracking-wider uppercase ${
                        isAdmin ? "text-ucl-gold" : "text-slate-300"
                      }`}
                    >
                      {user.role}
                    </span>
                  </Link>
                  <Button
                    type="button"
                    variant="outline"
                    className="min-h-9 px-3 text-xs"
                    onClick={handleLogout}
                  >
                    Sign Out
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    as={Link}
                    to="/login"
                    variant="ghost"
                    className="min-h-9 px-3 text-xs"
                  >
                    Sign In
                  </Button>
                  <Button
                    as={Link}
                    to="/register"
                    className="min-h-9 px-3.5 text-xs"
                  >
                    Create Account
                  </Button>
                </>
              )}
            </div>

            <button
              type="button"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-ucl-border text-slate-200 transition-colors hover:bg-white/5 lg:hidden cursor-pointer"
              onClick={() => setOpen((prev) => !prev)}
              aria-expanded={open}
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </>
        )}
      </Container>

      {!isAuthPage && open && (
        <div className="border-t border-ucl-border bg-ucl-surface lg:hidden">
          <Container className="flex flex-col gap-1 py-3">
            {user && (
              <Link
                to="/profile"
                onClick={() => setOpen(false)}
                className="mb-2 flex items-center gap-2.5 rounded-md border border-ucl-border bg-ucl-bg px-3 py-2"
              >
                <Avatar user={user} size="sm" />
                <div className="min-w-0">
                  <p className="truncate text-xs font-bold text-white">
                    {user.name}
                  </p>
                  <p className="text-[10px] font-bold tracking-wider text-ucl-gold uppercase">
                    {user.role}
                  </p>
                </div>
              </Link>
            )}
            {navItems.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-md px-3 py-2 text-xs font-semibold tracking-wide uppercase ${
                    isActive
                      ? "bg-ucl-surface-elevated text-ucl-gold"
                      : "text-slate-200 hover:bg-white/5"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-ucl-border pt-3">
              {user ? (
                <Button type="button" variant="outline" onClick={handleLogout}>
                  Sign Out ({user.role})
                </Button>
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
