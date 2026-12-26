import { useState } from "react";
import { uploadUrl } from "../../utils/urls";

const SIZES = {
  xs: "h-7 w-7 text-[10px]",
  sm: "h-9 w-9 text-xs",
  md: "h-12 w-12 text-sm",
  lg: "h-24 w-24 text-2xl",
};

export default function Avatar({ user, size = "md", className = "" }) {
  const [failedPath, setFailedPath] = useState(null);
  const avatarPath = user?.avatarPath ?? user?.avatar_path ?? null;
  const showImage = Boolean(avatarPath) && failedPath !== avatarPath;
  const name = user?.name || "Supporter";
  const initials = name
    .trim()
    .split(/\s+/)
    .map((word) => word[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  if (showImage) {
    return (
      <img
        src={uploadUrl(avatarPath)}
        alt={`${name} profile picture`}
        loading="lazy"
        decoding="async"
        onError={() => setFailedPath(avatarPath)}
        className={`shrink-0 rounded-full border border-ucl-border object-cover ${SIZES[size]} ${className}`}
      />
    );
  }

  return (
    <div
      aria-label={`${name} profile initials`}
      className={`flex shrink-0 items-center justify-center rounded-full border border-ucl-accent/30 bg-ucl-accent/10 font-bold text-ucl-accent ${SIZES[size]} ${className}`}
    >
      {initials || "UH"}
    </div>
  );
}
