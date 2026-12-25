import pool from "../config/db.js";

export const CLUB_STATUSES = [
    "League Phase",
    "Round of 16",
    "Quarter-Final",
    "Semi-Final",
    "Champion",
    "Eliminated"
];

const INITIAL_CLUBS = [
    {
        name: "Real Madrid",
        shortCode: "RMA",
        country: "Spain",
        stadium: "Santiago Bernabeu",
        manager: "Carlo Ancelotti",
        uclTitles: 15,
        foundedYear: 1902,
        status: "Quarter-Final"
    },
    {
        name: "AC Milan",
        shortCode: "ACM",
        country: "Italy",
        stadium: "San Siro",
        manager: "Sergio Conceicao",
        uclTitles: 7,
        foundedYear: 1899,
        status: "League Phase"
    },
    {
        name: "Bayern Munich",
        shortCode: "BAY",
        country: "Germany",
        stadium: "Allianz Arena",
        manager: "Vincent Kompany",
        uclTitles: 6,
        foundedYear: 1900,
        status: "Quarter-Final"
    },
    {
        name: "Liverpool FC",
        shortCode: "LIV",
        country: "England",
        stadium: "Anfield",
        manager: "Arne Slot",
        uclTitles: 6,
        foundedYear: 1892,
        status: "Round of 16"
    },
    {
        name: "FC Barcelona",
        shortCode: "FCB",
        country: "Spain",
        stadium: "Spotify Camp Nou",
        manager: "Hansi Flick",
        uclTitles: 5,
        foundedYear: 1899,
        status: "Semi-Final"
    },
    {
        name: "Ajax",
        shortCode: "AJA",
        country: "Netherlands",
        stadium: "Johan Cruyff Arena",
        manager: "Francesco Farioli",
        uclTitles: 4,
        foundedYear: 1900,
        status: "League Phase"
    },
    {
        name: "Inter Milan",
        shortCode: "INT",
        country: "Italy",
        stadium: "Giuseppe Meazza",
        manager: "Simone Inzaghi",
        uclTitles: 3,
        foundedYear: 1908,
        status: "Semi-Final"
    },
    {
        name: "Manchester United",
        shortCode: "MUN",
        country: "England",
        stadium: "Old Trafford",
        manager: "Ruben Amorim",
        uclTitles: 3,
        foundedYear: 1878,
        status: "Eliminated"
    },
    {
        name: "Juventus",
        shortCode: "JUV",
        country: "Italy",
        stadium: "Allianz Stadium",
        manager: "Thiago Motta",
        uclTitles: 2,
        foundedYear: 1897,
        status: "League Phase"
    },
    {
        name: "Chelsea",
        shortCode: "CHE",
        country: "England",
        stadium: "Stamford Bridge",
        manager: "Enzo Maresca",
        uclTitles: 2,
        foundedYear: 1905,
        status: "League Phase"
    },
    {
        name: "Manchester City",
        shortCode: "MCI",
        country: "England",
        stadium: "Etihad Stadium",
        manager: "Pep Guardiola",
        uclTitles: 1,
        foundedYear: 1880,
        status: "Round of 16"
    },
    {
        name: "Arsenal",
        shortCode: "ARS",
        country: "England",
        stadium: "Emirates Stadium",
        manager: "Mikel Arteta",
        uclTitles: 0,
        foundedYear: 1886,
        status: "Semi-Final"
    }
];

function mapClubRow(row) {
    if (!row) return null;
    return {
        id: row.id,
        name: row.name,
        shortCode: row.short_code,
        country: row.country,
        stadium: row.stadium,
        manager: row.manager,
        uclTitles: row.ucl_titles,
        foundedYear: row.founded_year,
        status: row.status,
        hasDossier: Boolean(row.has_dossier ?? row.dossier_path),
        followerCount: Number(row.follower_count ?? 0),
        isFollowing: Boolean(row.is_following ?? false),
        createdBy: row.created_by ?? null,
        createdAt: row.created_at,
        updatedAt: row.updated_at
    };
}

/**
 * Creates the clubs table, dossier column, unique name index, and club_follows join table.
 */
export async function createClubsTable() {
    await pool.query(`
        CREATE TABLE IF NOT EXISTS clubs (
            id SERIAL PRIMARY KEY,
            name VARCHAR(100) NOT NULL,
            short_code VARCHAR(10) NOT NULL,
            country VARCHAR(80) NOT NULL,
            stadium VARCHAR(120) NOT NULL,
            manager VARCHAR(100) NOT NULL DEFAULT 'TBD',
            ucl_titles INTEGER NOT NULL DEFAULT 0
                CHECK (ucl_titles >= 0 AND ucl_titles <= 50),
            founded_year INTEGER NOT NULL DEFAULT 1900
                CHECK (founded_year >= 1850 AND founded_year <= 2026),
            status VARCHAR(30) NOT NULL DEFAULT 'League Phase'
                CHECK (status IN ('League Phase', 'Round of 16', 'Quarter-Final', 'Semi-Final', 'Champion', 'Eliminated')),
            dossier_path TEXT,
            created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
            created_at TIMESTAMP NOT NULL DEFAULT NOW(),
            updated_at TIMESTAMP NOT NULL DEFAULT NOW()
        )
    `);
    await pool.query(`
        ALTER TABLE clubs
        ADD COLUMN IF NOT EXISTS dossier_path TEXT
    `);
    await pool.query(`
        CREATE UNIQUE INDEX IF NOT EXISTS clubs_name_unique_idx
        ON clubs (LOWER(name))
    `);
    await pool.query(`
        CREATE TABLE IF NOT EXISTS club_follows (
            id SERIAL PRIMARY KEY,
            user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
            club_id INTEGER NOT NULL REFERENCES clubs(id) ON DELETE CASCADE,
            created_at TIMESTAMP NOT NULL DEFAULT NOW(),
            UNIQUE (user_id, club_id)
        )
    `);
}

/**
 * Seeds iconic UEFA Champions League clubs when the clubs table is empty.
 */
export async function seedClubs() {
    const countResult = await pool.query("SELECT COUNT(*)::int AS count FROM clubs");
    if (countResult.rows[0].count > 0) {
        return;
    }

    for (const club of INITIAL_CLUBS) {
        await pool.query(
            `INSERT INTO clubs (
                name, short_code, country, stadium, manager, ucl_titles, founded_year, status
             )
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
            [
                club.name,
                club.shortCode,
                club.country,
                club.stadium,
                club.manager,
                club.uclTitles,
                club.foundedYear,
                club.status
            ]
        );
    }
    console.log(`Seeded ${INITIAL_CLUBS.length} UEFA clubs`);
}

/**
 * Retrieves clubs filtered by optional search query and tournament status,
 * enriched with follower counts and the current user's follow state.
 */
export async function findAll({ search, status, userId = null } = {}) {
    const conditions = [];
    const values = [userId];

    if (typeof status === "string" && status.trim() && status.trim() !== "All") {
        values.push(status.trim());
        conditions.push(`c.status = $${values.length}`);
    }

    if (typeof search === "string" && search.trim()) {
        values.push(`%${search.trim().toLowerCase()}%`);
        const idx = values.length;
        conditions.push(
            `(LOWER(c.name) LIKE $${idx} OR LOWER(c.country) LIKE $${idx} OR LOWER(c.short_code) LIKE $${idx} OR LOWER(c.stadium) LIKE $${idx})`
        );
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";
    const result = await pool.query(
        `SELECT c.id, c.name, c.short_code, c.country, c.stadium, c.manager,
                c.ucl_titles, c.founded_year, c.status, c.created_by,
                c.created_at, c.updated_at,
                (c.dossier_path IS NOT NULL) AS has_dossier,
                COUNT(cf.id)::int AS follower_count,
                COALESCE(BOOL_OR(cf.user_id = $1), false) AS is_following
         FROM clubs c
         LEFT JOIN club_follows cf ON cf.club_id = c.id
         ${whereClause}
         GROUP BY c.id
         ORDER BY c.ucl_titles DESC, c.name ASC`,
        values
    );
    return result.rows.map(mapClubRow);
}

/**
 * Retrieves the raw club database row by numeric ID (includes dossier_path for internal ops).
 */
export async function findRawById(id) {
    const result = await pool.query("SELECT * FROM clubs WHERE id = $1", [id]);
    return result.rows[0] ?? null;
}

/**
 * Retrieves a single club by numeric ID with public fields.
 */
export async function findById(id, userId = null) {
    const result = await pool.query(
        `SELECT c.id, c.name, c.short_code, c.country, c.stadium, c.manager,
                c.ucl_titles, c.founded_year, c.status, c.created_by,
                c.created_at, c.updated_at,
                (c.dossier_path IS NOT NULL) AS has_dossier,
                COUNT(cf.id)::int AS follower_count,
                COALESCE(BOOL_OR(cf.user_id = $2), false) AS is_following
         FROM clubs c
         LEFT JOIN club_follows cf ON cf.club_id = c.id
         WHERE c.id = $1
         GROUP BY c.id`,
        [id, userId]
    );
    return mapClubRow(result.rows[0]);
}

/**
 * Inserts a new club record and returns the mapped club object.
 */
export async function create({
    name,
    shortCode,
    country,
    stadium,
    manager,
    uclTitles,
    foundedYear,
    status,
    createdBy = null
}) {
    const result = await pool.query(
        `INSERT INTO clubs (
            name, short_code, country, stadium, manager, ucl_titles, founded_year, status, created_by
         )
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
         RETURNING *`,
        [name, shortCode, country, stadium, manager, uclTitles, foundedYear, status, createdBy]
    );
    return mapClubRow(result.rows[0]);
}

/**
 * Updates an existing club record and returns the mapped club object or null.
 */
export async function update(
    id,
    { name, shortCode, country, stadium, manager, uclTitles, foundedYear, status }
) {
    const result = await pool.query(
        `UPDATE clubs
         SET name = $1,
             short_code = $2,
             country = $3,
             stadium = $4,
             manager = $5,
             ucl_titles = $6,
             founded_year = $7,
             status = $8,
             updated_at = NOW()
         WHERE id = $9
         RETURNING *`,
        [name, shortCode, country, stadium, manager, uclTitles, foundedYear, status, id]
    );
    return mapClubRow(result.rows[0]);
}

/**
 * Deletes a club record by ID and returns the raw removed row (so dossier PDF can be cleaned up).
 */
export async function remove(id) {
    const result = await pool.query(
        "DELETE FROM clubs WHERE id = $1 RETURNING *",
        [id]
    );
    return result.rows[0] ?? null;
}

/**
 * Updates or clears the club's PDF dossier path.
 */
export async function setDossier(id, dossierPath) {
    const result = await pool.query(
        `UPDATE clubs
         SET dossier_path = $1,
             updated_at = NOW()
         WHERE id = $2
         RETURNING *`,
        [dossierPath, id]
    );
    return mapClubRow(result.rows[0]);
}

/**
 * Follows a club for a supporter user.
 */
export async function follow(userId, clubId) {
    const result = await pool.query(
        `INSERT INTO club_follows (user_id, club_id)
         VALUES ($1, $2)
         RETURNING *`,
        [userId, clubId]
    );
    return result.rows[0];
}

/**
 * Removes a club follow record for a supporter user.
 */
export async function unfollow(userId, clubId) {
    const result = await pool.query(
        `DELETE FROM club_follows
         WHERE user_id = $1 AND club_id = $2
         RETURNING *`,
        [userId, clubId]
    );
    return result.rows[0] ?? null;
}

/**
 * Checks whether a user follows a given club.
 */
export async function isFollowing(userId, clubId) {
    const result = await pool.query(
        "SELECT 1 FROM club_follows WHERE user_id = $1 AND club_id = $2",
        [userId, clubId]
    );
    return result.rowCount > 0;
}

/**
 * Lists users following a specific club (for admin view).
 */
export async function listFollowers(clubId) {
    const result = await pool.query(
        `SELECT u.id, u.name, u.email, u.role, u.avatar_path, cf.created_at AS followed_at
         FROM club_follows cf
         JOIN users u ON u.id = cf.user_id
         WHERE cf.club_id = $1
         ORDER BY cf.created_at DESC`,
        [clubId]
    );
    return result.rows.map((row) => ({
        id: row.id,
        name: row.name,
        email: row.email,
        role: row.role,
        avatarPath: row.avatar_path ?? null,
        followedAt: row.followed_at
    }));
}
