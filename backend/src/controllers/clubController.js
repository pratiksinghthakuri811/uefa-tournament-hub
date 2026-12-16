import * as Club from "../models/clubModel.js";
import { AppError } from "../utils/AppError.js";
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
    const clubs = await Club.findAll({ search, status });
    return res.json({ clubs });
}

/**
 * Fetches a single UEFA club by ID.
 */
export async function getClubById(req, res) {
    const club = await Club.findById(parseId(req.params.id));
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
 * Removes a UEFA club from the directory (admin only).
 */
export async function deleteClub(req, res) {
    const club = await Club.remove(parseId(req.params.id));
    if (!club) {
        throw new AppError("Club not found", 404);
    }

    return res.json({
        message: "Club removed from directory",
        club
    });
}
