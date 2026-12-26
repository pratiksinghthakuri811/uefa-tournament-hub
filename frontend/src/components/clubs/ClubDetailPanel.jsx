import { useState } from "react";
import { Bookmark, BookmarkCheck, FileText, Users, X } from "lucide-react";
import Button from "../ui/Button";
import DossierUploader from "./DossierUploader";
import FollowersList from "./FollowersList";
import { clubDossierUrl } from "../../api/clubs";

export default function ClubDetailPanel({
  club,
  isAdmin,
  onToggleFollow,
  onClubUpdated,
  onClose,
}) {
  const [followBusy, setFollowBusy] = useState(false);
  const [showFollowers, setShowFollowers] = useState(false);

  if (!club) return null;

  const canOpenDossier = club.hasDossier && (isAdmin || club.isFollowing);

  async function handleFollowClick() {
    if (!onToggleFollow) return;
    setFollowBusy(true);
    try {
      await onToggleFollow(club);
    } finally {
      setFollowBusy(false);
    }
  }

  const details = [
    { label: "UCL titles", value: club.uclTitles, className: "font-semibold tabular-nums" },
    { label: "Stage", value: club.status },
    { label: "Home ground", value: club.stadium },
    { label: "Head coach", value: club.manager },
    { label: "Founded", value: club.foundedYear, className: "tabular-nums" },
    { label: "Followers", value: club.followerCount ?? 0, className: "tabular-nums" },
  ];

  return (
    <section
      aria-labelledby="club-detail-title"
      className="rounded-lg border border-ucl-border bg-ucl-surface p-5"
    >
      <header className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="font-mono text-xs text-ucl-muted">{club.shortCode}</p>
          <h2
            id="club-detail-title"
            className="mt-1 font-display text-2xl font-medium text-ucl-text"
          >
            {club.name}
          </h2>
          <p className="mt-0.5 text-sm text-ucl-muted">{club.country}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close club details"
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-ucl-muted hover:bg-ucl-surface-muted hover:text-ucl-text cursor-pointer"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </header>

      <dl className="mt-5 divide-y divide-ucl-border border-y border-ucl-border text-sm">
        {details.map((item) => (
          <div key={item.label} className="flex items-center justify-between gap-4 py-2.5">
            <dt className="text-ucl-muted">{item.label}</dt>
            <dd className={`text-right text-ucl-text ${item.className ?? ""}`}>
              {item.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-5 flex flex-col gap-2">
        {!isAdmin && (
          <Button
            type="button"
            variant={club.isFollowing ? "outline" : "primary"}
            disabled={followBusy}
            onClick={handleFollowClick}
            className="w-full"
          >
            {club.isFollowing ? (
              <BookmarkCheck className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Bookmark className="h-4 w-4" aria-hidden="true" />
            )}
            <span>
              {followBusy
                ? "Updating…"
                : club.isFollowing
                  ? "Following"
                  : "Follow club"}
            </span>
          </Button>
        )}

        {canOpenDossier && (
          <Button
            as="a"
            href={clubDossierUrl(club.id)}
            target="_blank"
            rel="noopener noreferrer"
            variant="secondary"
            className="w-full"
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            <span>Open dossier (PDF)</span>
          </Button>
        )}

        {!isAdmin && club.hasDossier && !club.isFollowing && (
          <p className="text-xs text-ucl-muted">
            Follow {club.name} to unlock its dossier.
          </p>
        )}
      </div>

      {isAdmin && (
        <div className="mt-5 space-y-3 border-t border-ucl-border pt-5">
          <DossierUploader
            club={club}
            onChange={(updated) => onClubUpdated?.(updated)}
          />

          <Button
            type="button"
            variant="ghost"
            onClick={() => setShowFollowers((prev) => !prev)}
            className="w-full justify-center"
          >
            <Users className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {showFollowers
                ? "Hide followers"
                : `View followers (${club.followerCount ?? 0})`}
            </span>
          </Button>

          {showFollowers && <FollowersList key={club.id} clubId={club.id} />}
        </div>
      )}
    </section>
  );
}