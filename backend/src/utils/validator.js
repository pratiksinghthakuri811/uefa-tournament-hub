import { CLUB_STATUSES } from "../models/clubModel.js";
import { FIXTURE_STAGES, FIXTURE_STATUSES } from "../models/fixtureModel.js";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const HAS_NUMBER_PATTERN = /\d/;
const SHORT_CODE_PATTERN = /^[A-Za-z0-9]{2,6}$/;
const VALID_ROLES = ["admin", "fan"];

/**
 * Validates registration input fields and returns an error message or null.
 */
export function validateRegistration(body) {
    const { name, email, password, favoriteClub } = body ?? {};

    if (
        typeof name !== "string" ||
        typeof email !== "string" ||
        typeof password !== "string"
    ) {
        return "Name, email, and password are required";
    }

    if (name.trim().length < 2 || name.trim().length > 100) {
        return "Name must be between 2 and 100 characters";
    }
    if (email.trim().length > 255 || !EMAIL_PATTERN.test(email.trim())) {
        return "A valid email address is required";
    }
    if (password.length < 8 || password.length > 72) {
        return "Password must be between 8 and 72 characters";
    }
    if (!HAS_NUMBER_PATTERN.test(password)) {
        return "Password must include at least one number";
    }
    if (
        favoriteClub !== undefined &&
        favoriteClub !== null &&
        (typeof favoriteClub !== "string" || favoriteClub.trim().length > 100)
    ) {
        return "Favorite club must be at most 100 characters";
    }

    return null;
}

/**
 * Validates login input fields and returns an error message or null.
 */
export function validateLogin(body) {
    const { email, password } = body ?? {};

    if (
        typeof email !== "string" ||
        typeof password !== "string" ||
        !email.trim() ||
        !password
    ) {
        return "Email and password are required";
    }

    return null;
}

/**
 * Validates profile update payload (display name and favorite club).
 */
export function validateProfileUpdate(body) {
    const { name, favoriteClub } = body ?? {};

    if (typeof name !== "string" || name.trim().length < 2 || name.trim().length > 100) {
        return "Display name must be between 2 and 100 characters";
    }

    if (
        favoriteClub !== undefined &&
        favoriteClub !== null &&
        (typeof favoriteClub !== "string" || favoriteClub.trim().length > 100)
    ) {
        return "Favorite club must be at most 100 characters";
    }

    return null;
}

/**
 * Validates create/update club payloads and returns an error message or null.
 */
export function validateClub(body) {
    const {
        name,
        shortCode,
        country,
        stadium,
        manager,
        uclTitles,
        foundedYear,
        status
    } = body ?? {};

    if (
        typeof name !== "string" ||
        typeof shortCode !== "string" ||
        typeof country !== "string" ||
        typeof stadium !== "string"
    ) {
        return "Club name, short code, country, and stadium are required";
    }

    if (name.trim().length < 2 || name.trim().length > 100) {
        return "Club name must be between 2 and 100 characters";
    }
    if (!SHORT_CODE_PATTERN.test(shortCode.trim())) {
        return "Short code must be 2 to 6 letters or numbers (e.g. RMA)";
    }
    if (country.trim().length < 2 || country.trim().length > 80) {
        return "Country must be between 2 and 80 characters";
    }
    if (stadium.trim().length < 2 || stadium.trim().length > 120) {
        return "Stadium must be between 2 and 120 characters";
    }

    if (
        manager !== undefined &&
        manager !== null &&
        (typeof manager !== "string" || manager.trim().length < 2 || manager.trim().length > 100)
    ) {
        return "Manager name must be between 2 and 100 characters";
    }

    const parsedTitles = Number(uclTitles);
    if (!Number.isInteger(parsedTitles) || parsedTitles < 0 || parsedTitles > 50) {
        return "UCL titles must be a whole number between 0 and 50";
    }

    const parsedYear = Number(foundedYear ?? 1900);
    if (!Number.isInteger(parsedYear) || parsedYear < 1850 || parsedYear > 2026) {
        return "Founded year must be between 1850 and 2026";
    }

    if (typeof status !== "string" || !CLUB_STATUSES.includes(status)) {
        return `Status must be one of: ${CLUB_STATUSES.join(", ")}`;
    }

    return null;
}

/**
 * Validates create/update fixture payloads (admin only).
 */
export function validateFixture(body) {
    const {
        stage,
        matchDate,
        kickoff,
        homeClub,
        homeCode,
        awayClub,
        awayCode,
        homeScore,
        awayScore,
        status,
        venue,
        attendance
    } = body ?? {};

    if (typeof stage !== "string" || !FIXTURE_STAGES.includes(stage)) {
        return `Stage must be one of: ${FIXTURE_STAGES.join(", ")}`;
    }
    if (typeof matchDate !== "string" || matchDate.trim().length < 3 || matchDate.trim().length > 40) {
        return "Match date must be between 3 and 40 characters";
    }
    if (typeof kickoff !== "string" || kickoff.trim().length < 3 || kickoff.trim().length > 30) {
        return "Kickoff time must be between 3 and 30 characters";
    }
    if (typeof homeClub !== "string" || homeClub.trim().length < 2 || homeClub.trim().length > 100) {
        return "Home club must be between 2 and 100 characters";
    }
    if (typeof awayClub !== "string" || awayClub.trim().length < 2 || awayClub.trim().length > 100) {
        return "Away club must be between 2 and 100 characters";
    }
    if (homeClub.trim().toLowerCase() === awayClub.trim().toLowerCase()) {
        return "Home club and away club must be different";
    }
    if (typeof homeCode !== "string" || !SHORT_CODE_PATTERN.test(homeCode.trim())) {
        return "Home code must be 2 to 6 letters or numbers";
    }
    if (typeof awayCode !== "string" || !SHORT_CODE_PATTERN.test(awayCode.trim())) {
        return "Away code must be 2 to 6 letters or numbers";
    }
    if (typeof venue !== "string" || venue.trim().length < 2 || venue.trim().length > 120) {
        return "Venue must be between 2 and 120 characters";
    }
    if (
        attendance !== undefined &&
        attendance !== null &&
        (typeof attendance !== "string" || attendance.trim().length > 40)
    ) {
        return "Attendance must be at most 40 characters";
    }
    if (typeof status !== "string" || !FIXTURE_STATUSES.includes(status)) {
        return `Status must be one of: ${FIXTURE_STATUSES.join(", ")}`;
    }

    const hasHomeScore = homeScore !== null && homeScore !== undefined && homeScore !== "";
    const hasAwayScore = awayScore !== null && awayScore !== undefined && awayScore !== "";

    if (status === "Full Time" || status === "Live") {
        if (!hasHomeScore || !hasAwayScore) {
            return "Scores are required for Live or Full Time fixtures";
        }
    }

    if (hasHomeScore) {
        const parsed = Number(homeScore);
        if (!Number.isInteger(parsed) || parsed < 0 || parsed > 30) {
            return "Home score must be a whole number between 0 and 30";
        }
    }
    if (hasAwayScore) {
        const parsed = Number(awayScore);
        if (!Number.isInteger(parsed) || parsed < 0 || parsed > 30) {
            return "Away score must be a whole number between 0 and 30";
        }
    }

    return null;
}

/**
 * Validates create/update prediction payloads for fan match predictions CRUD.
 */
export function validatePrediction(body, { requireFixtureId = true } = {}) {
    const { fixtureId, predictedHomeScore, predictedAwayScore, note } = body ?? {};

    if (requireFixtureId) {
        const parsedFixtureId = Number(fixtureId);
        if (!Number.isInteger(parsedFixtureId) || parsedFixtureId < 1) {
            return "A valid fixture ID is required";
        }
    }

    const parsedHome = Number(predictedHomeScore);
    const parsedAway = Number(predictedAwayScore);

    if (
        predictedHomeScore === "" ||
        predictedHomeScore === null ||
        predictedHomeScore === undefined ||
        !Number.isInteger(parsedHome) ||
        parsedHome < 0 ||
        parsedHome > 25
    ) {
        return "Predicted home score must be a whole number between 0 and 25";
    }
    if (
        predictedAwayScore === "" ||
        predictedAwayScore === null ||
        predictedAwayScore === undefined ||
        !Number.isInteger(parsedAway) ||
        parsedAway < 0 ||
        parsedAway > 25
    ) {
        return "Predicted away score must be a whole number between 0 and 25";
    }
    if (note !== undefined && note !== null && (typeof note !== "string" || note.trim().length > 280)) {
        return "Tactical note must be at most 280 characters";
    }

    return null;
}

/**
 * Validates user role updates for admin RBAC management.
 */
export function validateRoleUpdate(body) {
    const { role } = body ?? {};
    if (typeof role !== "string" || !VALID_ROLES.includes(role)) {
        return "Role must be either 'admin' or 'fan'";
    }
    return null;
}
