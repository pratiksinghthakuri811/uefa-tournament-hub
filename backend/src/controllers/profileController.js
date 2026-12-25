import { setAvatar, updateProfileDetails } from "../models/userModel.js";
import { AppError } from "../utils/AppError.js";
import { removeUpload } from "../utils/files.js";
import { validateProfileUpdate } from "../utils/validator.js";
import { publicUser } from "./authController.js";

/**
 * Updates the signed-in user's display name and favorite club.
 */
export async function updateProfile(req, res) {
    const error = validateProfileUpdate(req.body);
    if (error) {
        throw new AppError(error, 400);
    }

    const name = req.body.name.trim();
    const favoriteClub = req.body.favoriteClub?.trim() || null;
    const updated = await updateProfileDetails(req.user.id, name, favoriteClub);
    if (!updated) {
        throw new AppError("User account not found", 404);
    }

    return res.json({
        message: "Profile details updated",
        user: publicUser(updated)
    });
}

/**
 * Uploads or replaces the signed-in user's profile picture.
 */
export async function updateAvatar(req, res) {
    if (!req.file) {
        throw new AppError("Choose a JPG, PNG, or WebP image to upload", 400);
    }

    const newPath = `avatars/${req.file.filename}`;
    const oldPath = req.user.avatar_path;

    try {
        const user = await setAvatar(req.user.id, newPath);
        await removeUpload(oldPath);
        return res.json({
            message: "Profile picture updated",
            user: publicUser(user)
        });
    } catch (error) {
        await removeUpload(newPath);
        throw error;
    }
}

/**
 * Removes the signed-in user's profile picture.
 * Allowed only for admins; fans must keep a profile picture on their account.
 */
export async function deleteAvatar(req, res) {
    if (req.user.role !== "admin") {
        throw new AppError(
            "Profile picture is mandatory for fan accounts. Upload a new image to replace it.",
            400
        );
    }

    const oldPath = req.user.avatar_path;
    const user = await setAvatar(req.user.id, null);
    await removeUpload(oldPath);

    return res.json({
        message: "Profile picture removed",
        user: publicUser(user)
    });
}
