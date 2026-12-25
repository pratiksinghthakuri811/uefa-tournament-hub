import "dotenv/config";
import pool from "../config/db.js";
import { seedAdmin } from "../config/seedAdmin.js";

async function run() {
    await pool.query("TRUNCATE TABLE users RESTART IDENTITY CASCADE");
    await seedAdmin();
    console.log("Users table reset and admin re-seeded");
    await pool.end();
}

run().catch((err) => {
    console.error("Failed to reset users:", err.message);
    process.exitCode = 1;
});
