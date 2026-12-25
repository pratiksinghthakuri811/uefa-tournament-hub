const UPLOADS_URL =
  import.meta.env.VITE_UPLOADS_URL || "http://localhost:8000/uploads";

export function uploadUrl(relativePath) {
  if (!relativePath) return "";
  return `${UPLOADS_URL}/${relativePath}`;
}
