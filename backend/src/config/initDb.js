import { ensureDatabase, testConnection } from "./db.js";
import { createClubsTable, seedClubs } from "../models/clubModel.js";
import { createUsersTable } from "../models/userModel.js";
import { seedAdmin } from "./seedAdmin.js";

/**
 * Ensures the database exists, verifies connectivity, creates tables, and seeds baseline data.
 */
export async function initDb() {
    await ensureDatabase();
    await testConnection();
    await createUsersTable();
    await createClubsTable();
    await seedClubs();
    await seedAdmin();
}
