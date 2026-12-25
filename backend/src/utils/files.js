import fs from "node:fs/promises";
import path from "node:path";
import { UPLOAD_ROOT } from "../config/paths.js";

/**
 * Resolves a stored relative upload path inside UPLOAD_ROOT.
 */
export function uploadPath(relativePath) {
    return path.join(UPLOAD_ROOT, relativePath);
}

/**
 * Safely deletes a previously uploaded file if it resides inside UPLOAD_ROOT.
 */
export async function removeUpload(relativePath) {
    if (!relativePath) return;
    const fullPath = uploadPath(relativePath);
    if (!fullPath.startsWith(UPLOAD_ROOT + path.sep)) return;
    await fs.unlink(fullPath).catch(() => {});
}
