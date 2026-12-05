import { ensureDatabase, testConnection } from "./db.js";
import { createUsersTable } from "../models/userModel.js";

/**
 * Ensures the database exists, verifies connectivity, and creates required authentication tables.
 */
export async function initDb() {
    await ensureDatabase();
    await testConnection();
    await createUsersTable();
}
