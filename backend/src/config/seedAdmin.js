import bcrypt from "bcryptjs";
import { upsertAdmin } from "../models/userModel.js";

/**
 * Seeds or promotes the configured administrator account from environment variables.
 */
export async function seedAdmin() {
    const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
    const password = process.env.ADMIN_PASSWORD;

    if (!email || !password) {
        console.log("ADMIN_EMAIL or ADMIN_PASSWORD not set, skipping admin seed");
        return;
    }

    if (password.length < 8) {
        throw new Error("ADMIN_PASSWORD must be at least 8 characters");
    }

    const passwordHash = await bcrypt.hash(password, 10);
    await upsertAdmin("Hub Admin", email, passwordHash);
    console.log(`Admin account ready for ${email}`);
}
