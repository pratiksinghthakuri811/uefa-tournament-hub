import { ensureDatabase, testConnection } from "./db.js";
import { createClubsTable, seedClubs } from "../models/clubModel.js";
import { createFixturesTable, seedFixtures } from "../models/fixtureModel.js";
import { createPredictionsTable } from "../models/predictionModel.js";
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
    await createFixturesTable();
    await createPredictionsTable();
    await seedClubs();
    await seedFixtures();
    await seedAdmin();
}
