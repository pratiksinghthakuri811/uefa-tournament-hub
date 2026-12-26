import bcrypt from "bcryptjs";
import { createUser, findByEmail } from "../models/userModel.js";
import { AppError } from "../utils/AppError.js";
import { removeUpload } from "../utils/files.js";
import {
    baseCookieOptions,
    COOKIE_NAME,
    cookieOptions,
    signToken
} from "../utils/token.js";
import { validateLogin, validateRegistration } from "../utils/validator.js";

export function publicUser(user) {
    return {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        favoriteClub: user.favorite_club ?? null,
        avatarPath: user.avatar_path ?? null,
        createdAt: user.created_at ?? null
    };
}

/**
 * Registers a new UEFA Tournament Hub fan account.
 * Profile picture upload is mandatory for user (fan) registration.
 */
export async function register(req, res) {
    const uploadedAvatarPath = req.file ? `avatars/${req.file.filename}` : null;

    try {
        const validationError = validateRegistration(req.body);
        if (validationError) {
            throw new AppError(validationError, 400);
        }

        if (!uploadedAvatarPath) {
            throw new AppError("Profile picture is required for fan accounts", 400);
        }

        const name = req.body.name.trim();
        const email = req.body.email.trim().toLowerCase();
        const favoriteClub = req.body.favoriteClub?.trim() || null;
        const existingUser = await findByEmail(email);
        if (existingUser) {
            throw new AppError("Email already registered", 409);
        }

        const passwordHash = await bcrypt.hash(req.body.password, 10);
        const user = await createUser(name, email, passwordHash, favoriteClub, uploadedAvatarPath);

        return res.status(201).json({
            message: "Registered successfully",
            user: publicUser(user)
        });
    } catch (error) {
        if (uploadedAvatarPath) {
            await removeUpload(uploadedAvatarPath);
        }
        if (error.code === "23505") {
            throw new AppError("Email already registered", 409);
        }
        throw error;
    }
}

/**
 * Authenticates a user and sets an HTTP-only JWT cookie.
 */
export async function login(req, res) {
    const validationError = validateLogin(req.body);
    if (validationError) {
        throw new AppError(validationError, 400);
    }

    const email = req.body.email.trim().toLowerCase();
    const user = await findByEmail(email);
    if (!user || !(await bcrypt.compare(req.body.password, user.password_hash))) {
        throw new AppError("Invalid email or password", 401);
    }

    const token = signToken(user.id);
    res.cookie(COOKIE_NAME, token, cookieOptions);
    return res.json({
        message: "Logged in successfully",
        token,
        user: publicUser(user)
    });
}

/**
 * Clears the authentication cookie to log the current user out.
 */
export function logout(req, res) {
    res.clearCookie(COOKIE_NAME, baseCookieOptions);
    return res.json({
        message: "Logged out successfully"
    });
}

/**
 * Returns the authenticated user's profile attached by authenticate middleware.
 */
export function getCurrentUser(req, res) {
    return res.json({
        user: publicUser(req.user)
    });
}
