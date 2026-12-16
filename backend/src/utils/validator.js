import { CLUB_STATUSES } from "../models/clubModel.js";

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
 * Validates user role updates for admin RBAC management.
 */
export function validateRoleUpdate(body) {
    const { role } = body ?? {};
    if (typeof role !== "string" || !VALID_ROLES.includes(role)) {
        return "Role must be either 'admin' or 'fan'";
    }
    return null;
}
