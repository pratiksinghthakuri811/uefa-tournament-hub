import * as Fixture from "../models/fixtureModel.js";
import * as Prediction from "../models/predictionModel.js";
import { AppError } from "../utils/AppError.js";
import { validatePrediction } from "../utils/validator.js";

function parseId(value, label = "prediction") {
    const id = Number(value);
    if (!Number.isInteger(id) || id < 1) {
        throw new AppError(`Invalid ${label} id`, 400);
    }
    return id;
}

/**
 * Lists predictions: fans receive their own predictions; admins receive all predictions.
 */
export async function getPredictions(req, res) {
    const predictions = await Prediction.findAll({
        userId: req.user.id,
        isAdmin: req.user.role === "admin"
    });
    return res.json({ predictions });
}

/**
 * Fetches a single prediction if owned by the caller or if the caller is an admin.
 */
export async function getPredictionById(req, res) {
    const prediction = await Prediction.findById(parseId(req.params.id));
    if (!prediction) {
        throw new AppError("Prediction not found", 404);
    }
    if (req.user.role !== "admin" && prediction.userId !== req.user.id) {
        throw new AppError("You can only view your own predictions", 403);
    }
    return res.json({ prediction });
}

/**
 * Creates a fan's match score prediction for a fixture.
 */
export async function createPrediction(req, res) {
    const error = validatePrediction(req.body, { requireFixtureId: true });
    if (error) {
        throw new AppError(error, 400);
    }

    const fixtureId = Number(req.body.fixtureId);
    const fixture = await Fixture.findRawById(fixtureId);
    if (!fixture) {
        throw new AppError("Selected fixture does not exist", 404);
    }

    try {
        const prediction = await Prediction.create({
            userId: req.user.id,
            fixtureId,
            predictedHomeScore: Number(req.body.predictedHomeScore),
            predictedAwayScore: Number(req.body.predictedAwayScore),
            note: req.body.note?.trim() || ""
        });
        return res.status(201).json({
            message: "Match prediction saved",
            prediction
        });
    } catch (err) {
        if (err.code === "23505") {
            throw new AppError(
                "You already predicted this fixture. Edit your existing prediction instead.",
                409
            );
        }
        throw err;
    }
}

/**
 * Updates a prediction owned by the caller (or any prediction by an admin).
 */
export async function updatePrediction(req, res) {
    const id = parseId(req.params.id);
    const error = validatePrediction(req.body, { requireFixtureId: false });
    if (error) {
        throw new AppError(error, 400);
    }

    const existing = await Prediction.findById(id);
    if (!existing) {
        throw new AppError("Prediction not found", 404);
    }
    if (req.user.role !== "admin" && existing.userId !== req.user.id) {
        throw new AppError("You can only edit your own predictions", 403);
    }

    const prediction = await Prediction.update(id, {
        predictedHomeScore: Number(req.body.predictedHomeScore),
        predictedAwayScore: Number(req.body.predictedAwayScore),
        note: req.body.note?.trim() || ""
    });

    return res.json({
        message: "Prediction updated",
        prediction
    });
}

/**
 * Deletes a prediction owned by the caller (or any prediction by an admin).
 */
export async function deletePrediction(req, res) {
    const id = parseId(req.params.id);
    const existing = await Prediction.findById(id);
    if (!existing) {
        throw new AppError("Prediction not found", 404);
    }
    if (req.user.role !== "admin" && existing.userId !== req.user.id) {
        throw new AppError("You can only delete your own predictions", 403);
    }

    await Prediction.remove(id);
    return res.json({
        message: "Prediction deleted"
    });
}
