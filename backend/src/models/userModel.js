import pool from "../config/db.js";

const PUBLIC_COLUMNS = "id, name, email, role, favorite_club, created_at";

/**
 * Creates the users authentication table for UEFA Tournament Hub if it does not exist.
 */
export async function createUsersTable() {
    await pool.query(`
        CREATE TABLE IF NOT EXISTS users (
            id SERIAL PRIMARY KEY,
            name VARCHAR(100) NOT NULL,
            email VARCHAR(255) UNIQUE NOT NULL,
            password_hash TEXT NOT NULL,
            role VARCHAR(20) NOT NULL DEFAULT 'fan'
                CHECK (role IN ('admin', 'fan')),
            favorite_club VARCHAR(100),
            created_at TIMESTAMP NOT NULL DEFAULT NOW()
        )
    `);
    await pool.query(`
        ALTER TABLE users
        ADD COLUMN IF NOT EXISTS favorite_club VARCHAR(100)
    `);
}

/**
 * Finds a user record (including password_hash) by normalized email address.
 */
export async function findByEmail(email) {
    const result = await pool.query(
        `SELECT ${PUBLIC_COLUMNS}, password_hash FROM users WHERE email = $1`,
        [email]
    );
    return result.rows[0] ?? null;
}

/**
 * Finds a public user profile by numeric user ID.
 */
export async function findById(id) {
    const result = await pool.query(
        `SELECT ${PUBLIC_COLUMNS} FROM users WHERE id = $1`,
        [id]
    );
    return result.rows[0] ?? null;
}

/**
 * Inserts a new user account with the default 'fan' role and returns public columns.
 */
export async function createUser(name, email, passwordHash, favoriteClub = null) {
    const result = await pool.query(
        `INSERT INTO users (name, email, password_hash, favorite_club)
         VALUES ($1, $2, $3, $4)
         RETURNING ${PUBLIC_COLUMNS}`,
        [name, email, passwordHash, favoriteClub]
    );
    return result.rows[0];
}
