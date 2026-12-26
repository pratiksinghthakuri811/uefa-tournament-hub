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

const navLinkBase =
  "rounded-md px-3 py-1.5 text-sm font-medium transition-colors";
const navLinkActive = "text-ucl-accent bg-ucl-accent/[0.08] font-semibold";
const navLinkIdle = "text-ucl-muted hover:text-ucl-text hover:bg-ucl-surface-muted";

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
    <header className="sticky top-0 z-30 border-b border-ucl-border bg-ucl-surface/95 backdrop-blur-sm">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link to="/" className="shrink-0" onClick={() => setOpen(false)}>
          <BrandLogo />
        </Link>

        {isAuthPage ? (
          <p className="text-sm text-ucl-muted">
            {isLoginPage ? "No account? " : "Already have one? "}
            <Link
              to={isLoginPage ? "/register" : "/login"}
              className="font-medium text-ucl-accent hover:underline underline-offset-4"
            >
              {isLoginPage ? "Create one" : "Sign in"}
            </Link>
          </p>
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
                    `${navLinkBase} ${isActive ? navLinkActive : navLinkIdle}`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            <div className="hidden items-center gap-2 lg:flex">
              {user ? (
                <>
                  <Link
                    to="/profile"
                    className="flex items-center gap-2 rounded-md px-2 py-1 text-sm text-ucl-muted transition-colors hover:text-ucl-text"
                  >
                    <Avatar user={user} size="xs" />
                    <span>{user.name ?? user.role}</span>
                  </Link>
                  <Button
                    type="button"
                    variant="outline"
                    className="min-h-9 px-3 text-sm"
                    onClick={handleLogout}
                  >
                    Sign out
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    as={Link}
                    to="/login"
                    variant="ghost"
                    className="min-h-9 px-3 text-sm"
                  >
                    Sign in
                  </Button>
                  <Button
                    as={Link}
                    to="/register"
                    className="min-h-9 px-3.5 text-sm"
                  >
                    Create account
                  </Button>
                </>
              )}
            </div>

            <button
              type="button"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-ucl-border text-ucl-text transition-colors hover:bg-ucl-surface-muted lg:hidden cursor-pointer"
              onClick={() => setOpen((prev) => !prev)}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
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
                className="mb-2 flex items-center gap-2.5 rounded-md border border-ucl-border px-3 py-2"
              >
                <Avatar user={user} size="sm" />
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-ucl-text">
                    {user.name}
                  </p>
                  <p className="text-xs text-ucl-muted">{user.role}</p>
                </div>
              </Link>
            )}

            {navItems.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `${navLinkBase} py-2 ${isActive ? navLinkActive : navLinkIdle}`
                }
              >
                {link.label}
              </NavLink>
            ))}

            <div className="mt-2 flex flex-col gap-2 border-t border-ucl-border pt-3">
              {user ? (
                <Button type="button" variant="outline" onClick={handleLogout}>
                  Sign out
                </Button>
              ) : (
                <>
                  <Button
                    as={Link}
                    to="/login"
                    variant="secondary"
                    onClick={() => setOpen(false)}
                  >
                    Sign in
                  </Button>
                  <Button
                    as={Link}
                    to="/register"
                    onClick={() => setOpen(false)}
                  >
                    Create account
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