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
        createdBy: row.created_by ?? null,
        createdAt: row.created_at,
        updatedAt: row.updated_at
    };
}

/**
 * Creates the clubs table and unique case-insensitive name index if missing.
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
            created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
            created_at TIMESTAMP NOT NULL DEFAULT NOW(),
            updated_at TIMESTAMP NOT NULL DEFAULT NOW()
        )
    `);
    await pool.query(`
        CREATE UNIQUE INDEX IF NOT EXISTS clubs_name_unique_idx
        ON clubs (LOWER(name))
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
 * Retrieves clubs filtered by optional search query and tournament status.
 */
export async function findAll({ search, status } = {}) {
    const conditions = [];
    const values = [];

    if (typeof status === "string" && status.trim() && status.trim() !== "All") {
        values.push(status.trim());
        conditions.push(`status = $${values.length}`);
    }

    if (typeof search === "string" && search.trim()) {
        values.push(`%${search.trim().toLowerCase()}%`);
        const idx = values.length;
        conditions.push(
            `(LOWER(name) LIKE $${idx} OR LOWER(country) LIKE $${idx} OR LOWER(short_code) LIKE $${idx} OR LOWER(stadium) LIKE $${idx})`
        );
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";
    const result = await pool.query(
        `SELECT * FROM clubs ${whereClause} ORDER BY ucl_titles DESC, name ASC`,
        values
    );
    return result.rows.map(mapClubRow);
}

/**
 * Retrieves a single club by numeric ID.
 */
export async function findById(id) {
    const result = await pool.query("SELECT * FROM clubs WHERE id = $1", [id]);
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
 * Deletes a club record by ID and returns the removed club or null.
 */
export async function remove(id) {
    const result = await pool.query(
        "DELETE FROM clubs WHERE id = $1 RETURNING *",
        [id]
    );
    return mapClubRow(result.rows[0]);
}
