import * as Club from "../models/clubModel.js";
import { AppError } from "../utils/AppError.js";
import { removeUpload, uploadPath } from "../utils/files.js";
import { validateClub } from "../utils/validator.js";

function parseId(value) {
    const id = Number(value);
    if (!Number.isInteger(id) || id < 1) {
        throw new AppError("Invalid club id", 400);
    }
    return id;
}

function normalizeClubPayload(body) {
    return {
        name: body.name.trim(),
        shortCode: body.shortCode.trim().toUpperCase(),
        country: body.country.trim(),
        stadium: body.stadium.trim(),
        manager: body.manager?.trim() || "TBD",
        uclTitles: Number(body.uclTitles),
        foundedYear: Number(body.foundedYear ?? 1900),
        status: body.status
    };
}

/**
 * Lists UEFA clubs with optional search and tournament status filters.
 */
export async function getClubs(req, res) {
    const { search, status } = req.query;
    const clubs = await Club.findAll({
        search,
        status,
        userId: req.user?.id ?? null
    });
    return res.json({ clubs });
}

/**
 * Fetches a single UEFA club by ID.
 */
export async function getClubById(req, res) {
    const club = await Club.findById(parseId(req.params.id), req.user?.id ?? null);
    if (!club) {
        throw new AppError("Club not found", 404);
    }
    return res.json({ club });
}

/**
 * Creates a new UEFA club (admin only).
 */
export async function createClub(req, res) {
    const error = validateClub(req.body);
    if (error) {
        throw new AppError(error, 400);
    }

    const club = await Club.create({
        ...normalizeClubPayload(req.body),
        createdBy: req.user?.id ?? null
    });

    return res.status(201).json({
        message: "Club added to directory",
        club
    });
}

/**
 * Updates an existing UEFA club (admin only).
 */
export async function updateClub(req, res) {
    const id = parseId(req.params.id);
    const error = validateClub(req.body);
    if (error) {
        throw new AppError(error, 400);
    }

    const club = await Club.update(id, normalizeClubPayload(req.body));
    if (!club) {
        throw new AppError("Club not found", 404);
    }

    return res.json({
        message: "Club updated",
        club
    });
}

/**
 * Removes a UEFA club from the directory and deletes any attached dossier PDF (admin only).
 */
export async function deleteClub(req, res) {
    const removed = await Club.remove(parseId(req.params.id));
    if (!removed) {
        throw new AppError("Club not found", 404);
    }

    await removeUpload(removed.dossier_path);
    return res.json({
        message: "Club removed from directory",
        club: {
            id: removed.id,
            name: removed.name,
            shortCode: removed.short_code
        }
    });
}

/**
 * Uploads or replaces a club's scouting dossier PDF (admin only).
 */
export async function uploadClubDossier(req, res) {
    if (!req.file) {
        throw new AppError("Choose a PDF dossier to upload", 400);
    }

    const newPath = `documents/${req.file.filename}`;
    try {
        const club = await Club.findRawById(parseId(req.params.id));
        if (!club) {
            throw new AppError("Club not found", 404);
        }
        await Club.setDossier(club.id, newPath);
        await removeUpload(club.dossier_path);
        const enriched = await Club.findById(club.id, req.user?.id ?? null);
        return res.json({
            message: "Club dossier PDF uploaded",
            club: enriched
        });
    } catch (error) {
        await removeUpload(newPath);
        throw error;
    }
}

/**
 * Removes a club's scouting dossier PDF (admin only).
 */
export async function deleteClubDossier(req, res) {
    const club = await Club.findRawById(parseId(req.params.id));
    if (!club) {
        throw new AppError("Club not found", 404);
    }
    await Club.setDossier(club.id, null);
    await removeUpload(club.dossier_path);
    const enriched = await Club.findById(club.id, req.user?.id ?? null);
    return res.json({
        message: "Club dossier PDF removed",
        club: enriched
    });
}

/**
 * Streams a club's PDF dossier to admins or fans following that club.
 */
export async function downloadClubDossier(req, res, next) {
    const club = await Club.findRawById(parseId(req.params.id));
    if (!club) {
        throw new AppError("Club not found", 404);
    }
    if (!club.dossier_path) {
        throw new AppError("No PDF dossier has been uploaded for this club", 404);
    }

    const allowed =
        req.user.role === "admin" ||
        (await Club.isFollowing(req.user.id, club.id));
    if (!allowed) {
        throw new AppError("Follow this club to open its scouting dossier PDF", 403);
    }

    res.sendFile(
        uploadPath(club.dossier_path),
        {
            headers: {
                "Content-Disposition": `inline; filename="${club.short_code}-dossier.pdf"`
            }
        },
        (err) => {
            if (err && !res.headersSent) {
                next(new AppError("Dossier file not found", 404));
            }
        }
    );
}

/**
 * Follows a UEFA club as the current supporter.
 */
export async function followClub(req, res) {
    const club = await Club.findRawById(parseId(req.params.id));
    if (!club) {
        throw new AppError("Club not found", 404);
    }

    try {
        await Club.follow(req.user.id, club.id);
        const enriched = await Club.findById(club.id, req.user.id);
        return res.status(201).json({
            message: `Now following ${club.name}`,
            club: enriched
        });
    } catch (error) {
        if (error.code === "23505") {
            throw new AppError("You are already following this club", 409);
        }
        throw error;
    }
}

/**
 * Unfollows a UEFA club for the current supporter.
 */
export async function unfollowClub(req, res) {
    const club = await Club.findRawById(parseId(req.params.id));
    if (!club) {
        throw new AppError("Club not found", 404);
    }

    const removed = await Club.unfollow(req.user.id, club.id);
    if (!removed) {
        throw new AppError("You are not following this club", 404);
    }

    const enriched = await Club.findById(club.id, req.user.id);
    return res.json({
        message: `Unfollowed ${club.name}`,
        club: enriched
    });
}

/**
 * Lists supporters currently following a club (admin only).
 */
export async function getClubFollowers(req, res) {
    const club = await Club.findRawById(parseId(req.params.id));
    if (!club) {
        throw new AppError("Club not found", 404);
    }
    const followers = await Club.listFollowers(club.id);
    return res.json({ followers });
}
