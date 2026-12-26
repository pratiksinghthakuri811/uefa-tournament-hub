import { useEffect, useState } from "react";
import Avatar from "../ui/Avatar";
import Alert from "../ui/Alert";
import { getClubFollowers } from "../../api/clubs";

export default function FollowersList({ clubId }) {
  const [followers, setFollowers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;
    getClubFollowers(clubId)
      .then((data) => {
        if (!ignore) setFollowers(data.followers);
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, [clubId]);

  return (
    <div className="rounded-md border border-ucl-border bg-ucl-bg p-3">
      <p className="mb-2 text-[11px] font-bold tracking-wider text-ucl-muted uppercase">
        Club Followers ({followers.length})
      </p>
      {loading && <p className="text-xs text-ucl-muted">Loading followers...</p>}
      <Alert>{error}</Alert>
      {!loading && !error && followers.length === 0 && (
        <p className="text-xs text-ucl-muted">No supporters following yet.</p>
      )}
      <ul className="mt-2 space-y-2.5">
        {followers.map((supporter) => (
          <li key={supporter.id} className="flex items-center gap-2.5">
            <Avatar user={supporter} size="xs" />
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-ucl-text">
                {supporter.name}
              </p>
              <p className="truncate text-[11px] text-ucl-muted">
                {supporter.email}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
