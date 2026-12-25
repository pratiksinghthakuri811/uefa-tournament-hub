import * as Fixture from "../models/fixtureModel.js";
import { AppError } from "../utils/AppError.js";
import { removeUpload, uploadPath } from "../utils/files.js";
import { validateFixture } from "../utils/validator.js";

function parseId(value) {
    const id = Number(value);
    if (!Number.isInteger(id) || id < 1) {
        throw new AppError("Invalid fixture id", 400);
    }
    return id;
}

function normalizeFixturePayload(body) {
    const hasHomeScore = body.homeScore !== null && body.homeScore !== undefined && body.homeScore !== "";
    const hasAwayScore = body.awayScore !== null && body.awayScore !== undefined && body.awayScore !== "";

    return {
        stage: body.stage,
        matchDate: body.matchDate.trim(),
        kickoff: body.kickoff.trim(),
        homeClub: body.homeClub.trim(),
        homeCode: body.homeCode.trim().toUpperCase(),
        awayClub: body.awayClub.trim(),
        awayCode: body.awayCode.trim().toUpperCase(),
        homeScore: hasHomeScore ? Number(body.homeScore) : null,
        awayScore: hasAwayScore ? Number(body.awayScore) : null,
        status: body.status,
        venue: body.venue.trim(),
        attendance: body.attendance?.trim() || "TBD"
    };
}

/**
 * Lists UEFA fixtures with optional stage, status, and search filters.
 */
export async function getFixtures(req, res) {
    const { stage, status, search } = req.query;
    const fixtures = await Fixture.findAll({ stage, status, search });
    return res.json({ fixtures });
}

/**
 * Retrieves a single fixture by ID.
 */
export async function getFixtureById(req, res) {
    const fixture = await Fixture.findById(parseId(req.params.id));
    if (!fixture) {
        throw new AppError("Fixture not found", 404);
    }
    return res.json({ fixture });
}

/**
 * Creates a new fixture (admin only).
 */
export async function createFixture(req, res) {
    const error = validateFixture(req.body);
    if (error) {
        throw new AppError(error, 400);
    }

    const fixture = await Fixture.create({
        ...normalizeFixturePayload(req.body),
        createdBy: req.user?.id ?? null
    });

    return res.status(201).json({
        message: "Fixture scheduled",
        fixture
    });
}

/**
 * Updates an existing fixture (admin only).
 */
export async function updateFixture(req, res) {
    const id = parseId(req.params.id);
    const error = validateFixture(req.body);
    if (error) {
        throw new AppError(error, 400);
    }

    const updated = await Fixture.update(id, normalizeFixturePayload(req.body));
    if (!updated) {
        throw new AppError("Fixture not found", 404);
    }

    const enriched = await Fixture.findById(updated.id);
    return res.json({
        message: "Fixture updated",
        fixture: enriched
    });
}

/**
 * Deletes a fixture and cleans up any attached match brief PDF (admin only).
 */
export async function deleteFixture(req, res) {
    const removed = await Fixture.remove(parseId(req.params.id));
    if (!removed) {
        throw new AppError("Fixture not found", 404);
    }

    await removeUpload(removed.brief_path);
    return res.json({
        message: "Fixture deleted",
        fixture: {
            id: removed.id,
            homeCode: removed.home_code,
            awayCode: removed.away_code
        }
    });
}

/**
 * Uploads or replaces a PDF match brief for a fixture (admin only).
 */
export async function uploadFixtureBrief(req, res) {
    if (!req.file) {
        throw new AppError("Choose a PDF match brief to upload", 400);
    }

    const newPath = `documents/${req.file.filename}`;
    try {
        const fixture = await Fixture.findRawById(parseId(req.params.id));
        if (!fixture) {
            throw new AppError("Fixture not found", 404);
        }
        await Fixture.setBrief(fixture.id, newPath);
        await removeUpload(fixture.brief_path);
        const enriched = await Fixture.findById(fixture.id);
        return res.json({
            message: "Match brief PDF uploaded",
            fixture: enriched
        });
    } catch (error) {
        await removeUpload(newPath);
        throw error;
    }
}

/**
 * Deletes a fixture's PDF match brief (admin only).
 */
export async function deleteFixtureBrief(req, res) {
    const fixture = await Fixture.findRawById(parseId(req.params.id));
    if (!fixture) {
        throw new AppError("Fixture not found", 404);
    }
    await Fixture.setBrief(fixture.id, null);
    await removeUpload(fixture.brief_path);
    const enriched = await Fixture.findById(fixture.id);
    return res.json({
        message: "Match brief PDF removed",
        fixture: enriched
    });
}

/**
 * Streams a fixture's PDF match brief inline for public matchday reading.
 */
export async function downloadFixtureBrief(req, res, next) {
    const fixture = await Fixture.findRawById(parseId(req.params.id));
    if (!fixture) {
        throw new AppError("Fixture not found", 404);
    }
    if (!fixture.brief_path) {
        throw new AppError("No match brief PDF attached to this fixture", 404);
    }

    res.sendFile(
        uploadPath(fixture.brief_path),
        {
            headers: {
                "Content-Disposition": `inline; filename="${fixture.home_code}-vs-${fixture.away_code}-brief.pdf"`
            }
        },
        (err) => {
            if (err && !res.headersSent) {
                next(new AppError("Match brief file not found", 404));
            }
        }
    );
}
