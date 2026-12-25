import pool from "../config/db.js";

const PUBLIC_COLUMNS = "id, name, email, role, favorite_club, avatar_path, created_at";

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
            avatar_path TEXT,
            created_at TIMESTAMP NOT NULL DEFAULT NOW()
        )
    `);
    await pool.query(`
        ALTER TABLE users
        ADD COLUMN IF NOT EXISTS favorite_club VARCHAR(100)
    `);
    await pool.query(`
        ALTER TABLE users
        ADD COLUMN IF NOT EXISTS avatar_path TEXT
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
export async function createUser(name, email, passwordHash, favoriteClub = null, avatarPath = null) {
    const result = await pool.query(
        `INSERT INTO users (name, email, password_hash, favorite_club, avatar_path)
         VALUES ($1, $2, $3, $4, $5)
         RETURNING ${PUBLIC_COLUMNS}`,
        [name, email, passwordHash, favoriteClub, avatarPath]
    );
    return result.rows[0];
}

/**
 * Ensures the configured admin account exists and holds the 'admin' role.
 * Admin profile picture remains optional (avatar_path can stay NULL).
 */
export async function upsertAdmin(name, email, passwordHash) {
    const result = await pool.query(
        `INSERT INTO users (name, email, password_hash, role, favorite_club)
         VALUES ($1, $2, $3, 'admin', 'Real Madrid')
         ON CONFLICT (email) DO UPDATE SET role = 'admin'
         RETURNING ${PUBLIC_COLUMNS}`,
        [name, email, passwordHash]
    );
    return result.rows[0];
}

/**
 * Lists all registered users (public columns only) ordered by ID.
 */
export async function findAllUsers() {
    const result = await pool.query(
        `SELECT ${PUBLIC_COLUMNS} FROM users ORDER BY id ASC`
    );
    return result.rows;
}

/**
 * Updates a user's RBAC role and returns the updated public record.
 */
export async function updateRole(id, role) {
    const result = await pool.query(
        `UPDATE users
         SET role = $1
         WHERE id = $2
         RETURNING ${PUBLIC_COLUMNS}`,
        [role, id]
    );
    return result.rows[0] ?? null;
}

/**
 * Updates a user's profile details (display name and favorite club).
 */
export async function updateProfileDetails(id, name, favoriteClub) {
    const result = await pool.query(
        `UPDATE users
         SET name = $1,
             favorite_club = $2
         WHERE id = $3
         RETURNING ${PUBLIC_COLUMNS}`,
        [name, favoriteClub, id]
    );
    return result.rows[0] ?? null;
}

/**
 * Updates or clears a user's avatar file path and returns the updated public record.
 */
export async function setAvatar(id, avatarPath) {
    const result = await pool.query(
        `UPDATE users
         SET avatar_path = $1
         WHERE id = $2
         RETURNING ${PUBLIC_COLUMNS}`,
        [avatarPath, id]
    );
    return result.rows[0] ?? null;
}
