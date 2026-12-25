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

  return (
    <aside
      aria-label={`${club.name} dossier`}
      className="rounded-lg border border-ucl-border bg-ucl-surface p-5"
    >
      <div className="flex items-start justify-between gap-3 border-b border-ucl-border pb-4">
        <div>
          <span className="inline-block rounded border border-ucl-gold/40 bg-ucl-gold/10 px-2 py-0.5 text-[11px] font-bold tracking-wider text-ucl-gold uppercase">
            {club.shortCode}
          </span>
          <h2 className="mt-2 text-lg font-bold text-white">{club.name}</h2>
          <p className="text-xs text-slate-400">{club.country}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close club details"
          className="inline-flex h-8 w-8 items-center justify-center rounded border border-ucl-border text-slate-400 transition-colors hover:bg-white/5 hover:text-white cursor-pointer"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <dl className="mt-4 space-y-3 text-xs">
        <div className="flex items-center justify-between gap-2">
          <dt className="text-slate-400">UCL Titles</dt>
          <dd className="font-bold text-ucl-gold tabular-nums">
            {club.uclTitles}
          </dd>
        </div>
        <div className="flex items-center justify-between gap-2">
          <dt className="text-slate-400">Tournament Stage</dt>
          <dd className="font-semibold text-white">{club.status}</dd>
        </div>
        <div className="flex items-center justify-between gap-2">
          <dt className="text-slate-400">Home Ground</dt>
          <dd className="text-right font-medium text-slate-200">
            {club.stadium}
          </dd>
        </div>
        <div className="flex items-center justify-between gap-2">
          <dt className="text-slate-400">Head Coach</dt>
          <dd className="text-right font-medium text-slate-200">
            {club.manager}
          </dd>
        </div>
        <div className="flex items-center justify-between gap-2">
          <dt className="text-slate-400">Founded</dt>
          <dd className="font-medium text-slate-200 tabular-nums">
            {club.foundedYear}
          </dd>
        </div>
        <div className="flex items-center justify-between gap-2">
          <dt className="text-slate-400">Followers</dt>
          <dd className="font-semibold text-white tabular-nums">
            {club.followerCount ?? 0}
          </dd>
        </div>
      </dl>

      <div className="mt-4 flex flex-col gap-2 border-t border-ucl-border pt-4">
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
                ? "Updating..."
                : club.isFollowing
                  ? "Following Club"
                  : "Follow Club"}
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
            <span>Open Dossier PDF</span>
          </Button>
        )}

        {!isAdmin && club.hasDossier && !club.isFollowing && (
          <p className="text-[11px] text-slate-400">
            Follow {club.name} to unlock its scouting dossier PDF.
          </p>
        )}
      </div>

      {isAdmin && (
        <div className="mt-4 space-y-3">
          <DossierUploader
            club={club}
            onChange={(updated) => onClubUpdated?.(updated)}
          />

          <Button
            type="button"
            variant="ghost"
            onClick={() => setShowFollowers((prev) => !prev)}
            className="w-full justify-center text-xs"
          >
            <Users className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {showFollowers
                ? "Hide Followers"
                : `View Followers (${club.followerCount ?? 0})`}
            </span>
          </Button>

          {showFollowers && <FollowersList key={club.id} clubId={club.id} />}
        </div>
      )}
    </aside>
  );
}
