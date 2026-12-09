import { findById } from "../models/userModel.js";
import { AppError } from "../utils/AppError.js";
import { COOKIE_NAME, verifyToken } from "../utils/token.js";

/**
 * Verifies the JWT cookie (or Bearer header) and attaches the authenticated user to req.user.
 */
export async function authenticate(req, res, next) {
    const authHeader = req.headers.authorization;
    const bearerToken = authHeader?.startsWith("Bearer ")
        ? authHeader.slice(7).trim()
        : null;
    const token = req.cookies?.[COOKIE_NAME] || bearerToken;

    if (!token) {
        throw new AppError("Authentication required", 401);
    }

    let decoded;
    try {
        decoded = verifyToken(token);
    } catch {
        throw new AppError("Invalid or expired authentication token", 401);
    }

    const user = await findById(decoded.id);
    if (!user) {
        throw new AppError("User account no longer exists", 401);
    }

    req.user = user;
    next();
}

/**
 * Restricts route access to users carrying one of the permitted roles.
 */
export function authorize(...allowedRoles) {
    return (req, res, next) => {
        if (!req.user) {
            throw new AppError("Authentication required", 401);
        }

        if (!allowedRoles.includes(req.user.role)) {
            throw new AppError("Insufficient permissions for this resource", 403);
        }

        next();
    };
}
