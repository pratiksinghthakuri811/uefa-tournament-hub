import "dotenv/config";
import pool from "../config/db.js";
import { findAllUsers } from "../models/userModel.js";

async function run() {
    const users = await findAllUsers();
    console.table(users);
    await pool.end();
}

run().catch((err) => {
    console.error("Failed to list users:", err.message);
    process.exitCode = 1;
});
