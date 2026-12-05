import jwt from "jsonwebtoken";

export const COOKIE_NAME = "token";
const COOKIE_AGE_MS = 24 * 60 * 60 * 1000;

export const baseCookieOptions = {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production"
};

export const cookieOptions = {
    ...baseCookieOptions,
    maxAge: COOKIE_AGE_MS
};

function getSecret() {
    const secret = process.env.JWT_SECRET;
    if (!secret || secret.length < 32) {
        throw new Error("JWT_SECRET must be set to a secret of at least 32 characters");
    }
    return secret;
}

/**
 * Signs a JWT containing the authenticated user's ID.
 */
export function signToken(userId) {
    const expiresIn = process.env.JWT_EXPIRES_IN ?? "1d";
    return jwt.sign({ id: userId }, getSecret(), { expiresIn });
}

/**
 * Verifies a JWT and returns its decoded payload.
 */
export function verifyToken(token) {
    return jwt.verify(token, getSecret());
}
