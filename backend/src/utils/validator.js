const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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
