import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import Container from "../components/layout/Container";
import Alert from "../components/ui/Alert";
import Avatar from "../components/ui/Avatar";
import Input from "../components/ui/Input";
import { getUsers, updateUserRole } from "../api/users";
import { useAuth } from "../hooks/useAuth";

export default function AdminUsers() {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    getUsers()
      .then((data) => {
        setUsers(data.users);
        setError("");
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  async function handleRoleChange(targetUser, nextRole) {
    setError("");
    setNotice("");
    setUpdatingId(targetUser.id);
    try {
      const data = await updateUserRole(targetUser.id, nextRole);
      setUsers((prev) =>
        prev.map((u) => (u.id === data.user.id ? data.user : u))
      );
      setNotice(`${data.user.name} is now assigned the '${data.user.role}' role.`);
    } catch (err) {
      setError(err.message);
    } finally {
      setUpdatingId(null);
    }
  }

  const filteredUsers = users.filter((u) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      u.name.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      u.role.toLowerCase().includes(q)
    );
  });

  const adminCount = users.filter((u) => u.role === "admin").length;
  const fanCount = users.filter((u) => u.role === "fan").length;

  return (
    <section className="py-10 sm:py-12">
      <Container>
        <div className="flex flex-col justify-between gap-4 border-b border-ucl-border pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.16em] text-ucl-accent uppercase">
              RBAC Control Plane // Admin Only
            </p>
            <h1 className="mt-1.5 text-2xl font-extrabold tracking-tight text-ucl-text sm:text-3xl">
              User &amp; Role Management
            </h1>
            <p className="mt-1 text-xs text-ucl-muted sm:text-sm">
              Inspect registered accounts, verify avatar uploads, and promote or
              demote clearance between <span className="text-ucl-text">fan</span>{" "}
              and <span className="text-ucl-accent">admin</span>.
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-3 divide-x divide-ucl-border rounded-lg border border-ucl-border bg-ucl-surface text-xs tabular-nums">
          <div className="px-4 py-3">
            <p className="text-[11px] font-semibold text-ucl-muted uppercase">
              Total Accounts
            </p>
            <p className="mt-1 text-lg font-extrabold text-ucl-text">
              {users.length}
            </p>
          </div>
          <div className="px-4 py-3">
            <p className="text-[11px] font-semibold text-ucl-muted uppercase">
              Administrators
            </p>
            <p className="mt-1 text-lg font-extrabold text-ucl-accent">
              {adminCount}
            </p>
          </div>
          <div className="px-4 py-3">
            <p className="text-[11px] font-semibold text-ucl-muted uppercase">
              Supporters (Fan)
            </p>
            <p className="mt-1 text-lg font-extrabold text-ucl-text">
              {fanCount}
            </p>
          </div>
        </div>

        <div className="mt-5 space-y-4">
          <Alert type="success">{notice}</Alert>
          <Alert>{error}</Alert>

          <div className="max-w-sm">
            <Input
              id="admin-user-search"
              type="search"
              label="Filter accounts"
              placeholder="Search by name, email, or role"
              icon={Search}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="mt-5 overflow-hidden rounded-lg border border-ucl-border bg-ucl-surface">
          {loading ? (
            <div className="p-8 text-center text-xs text-ucl-muted">
              Loading accounts...
            </div>
          ) : filteredUsers.length === 0 ? (
            <div className="p-8 text-center text-xs text-ucl-muted">
              No matching accounts found.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-ucl-border bg-ucl-bg text-[11px] font-bold tracking-wider text-ucl-muted uppercase">
                  <tr>
                    <th className="px-4 py-3">ID</th>
                    <th className="px-4 py-3">User</th>
                    <th className="hidden px-4 py-3 sm:table-cell">
                      Favorite Club
                    </th>
                    <th className="hidden px-4 py-3 md:table-cell">Avatar</th>
                    <th className="px-4 py-3">Role</th>
                    <th className="px-4 py-3 text-right">Update Clearance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ucl-border tabular-nums">
                  {filteredUsers.map((account) => {
                    const isSelf = account.id === currentUser.id;
                    const nextRole = account.role === "admin" ? "fan" : "admin";

                    return (
                      <tr
                        key={account.id}
                        className="transition-colors hover:bg-ucl-surface-muted"
                      >
                        <td className="px-4 py-3 font-bold text-ucl-muted">
                          #{account.id}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <Avatar user={account} size="sm" />
                            <div>
                              <p className="text-sm font-semibold text-ucl-text">
                                {account.name}{" "}
                                {isSelf && (
                                  <span className="ml-1 text-[10px] font-bold text-ucl-accent uppercase">
                                    (You)
                                  </span>
                                )}
                              </p>
                              <p className="text-[11px] text-ucl-muted">
                                {account.email}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="hidden px-4 py-3 text-ucl-muted sm:table-cell">
                          {account.favoriteClub || "—"}
                        </td>
                        <td className="hidden px-4 py-3 md:table-cell">
                          <span
                            className={`text-[10px] font-bold uppercase ${
                              account.avatarPath
                                ? "text-emerald-700"
                                : account.role === "admin"
                                  ? "text-ucl-muted"
                                  : "text-ucl-live"
                            }`}
                          >
                            {account.avatarPath
                              ? "Uploaded"
                              : account.role === "admin"
                                ? "Optional"
                                : "Missing"}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 text-[11px] font-bold uppercase ${
                              account.role === "admin"
                                ? "border-ucl-accent/35 bg-ucl-accent/10 text-ucl-accent"
                                : "border-ucl-border bg-ucl-bg text-ucl-muted"
                            }`}
                          >
                            {account.role}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <button
                            type="button"
                            disabled={isSelf || updatingId === account.id}
                            onClick={() => handleRoleChange(account, nextRole)}
                            className="rounded border border-ucl-border bg-ucl-surface px-3 py-1.5 text-[11px] font-semibold text-ucl-text transition-colors hover:border-ucl-accent/60 hover:text-ucl-accent disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
                          >
                            {isSelf
                              ? "Active Admin"
                              : updatingId === account.id
                                ? "Updating..."
                                : account.role === "admin"
                                  ? "Demote to Fan"
                                  : "Promote to Admin"}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
