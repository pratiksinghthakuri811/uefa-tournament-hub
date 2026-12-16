import { findAllUsers, updateRole } from "../models/userModel.js";
import { AppError } from "../utils/AppError.js";
import { validateRoleUpdate } from "../utils/validator.js";

function parseId(value) {
    const id = Number(value);
    if (!Number.isInteger(id) || id < 1) {
        throw new AppError("Invalid user id", 400);
    }
    return id;
}

function publicUser(user) {
    return {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        favoriteClub: user.favorite_club ?? null,
        createdAt: user.created_at ?? null
    };
}

/**
 * Returns all registered accounts for admin role management.
 */
export async function getUsers(req, res) {
    const users = await findAllUsers();
    return res.json({
        users: users.map(publicUser)
    });
}

/**
 * Updates a target user's RBAC role (admin only).
 */
export async function updateUserRole(req, res) {
    const id = parseId(req.params.id);
    const error = validateRoleUpdate(req.body);
    if (error) {
        throw new AppError(error, 400);
    }

    if (req.user.id === id && req.body.role !== "admin") {
        throw new AppError("You cannot demote your own active admin account", 400);
    }

    const updated = await updateRole(id, req.body.role);
    if (!updated) {
        throw new AppError("User not found", 404);
    }

    return res.json({
        message: `Role updated to ${updated.role}`,
        user: publicUser(updated)
    });
}
