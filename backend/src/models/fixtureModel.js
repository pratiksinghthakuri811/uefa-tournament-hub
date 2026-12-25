import pool from "../config/db.js";

export const FIXTURE_STAGES = [
    "Matchday 6",
    "Round of 16",
    "Quarter-Final",
    "Semi-Final",
    "Final"
];

export const FIXTURE_STATUSES = ["Upcoming", "Live", "Full Time"];

const INITIAL_FIXTURES = [
    {
        stage: "Matchday 6",
        matchDate: "Tue 10 Dec",
        kickoff: "21:00 CET",
        homeClub: "Real Madrid",
        homeCode: "RMA",
        awayClub: "AC Milan",
        awayCode: "ACM",
        homeScore: 3,
        awayScore: 1,
        status: "Full Time",
        venue: "Santiago Bernabeu",
        attendance: "76,412"
    },
    {
        stage: "Matchday 6",
        matchDate: "Tue 10 Dec",
        kickoff: "21:00 CET",
        homeClub: "Bayern Munich",
        homeCode: "BAY",
        awayClub: "FC Barcelona",
        awayCode: "FCB",
        homeScore: 2,
        awayScore: 2,
        status: "Full Time",
        venue: "Allianz Arena",
        attendance: "75,000"
    },
    {
        stage: "Matchday 6",
        matchDate: "Wed 11 Dec",
        kickoff: "21:00 CET",
        homeClub: "Liverpool FC",
        homeCode: "LIV",
        awayClub: "Inter Milan",
        awayCode: "INT",
        homeScore: 2,
        awayScore: 0,
        status: "Full Time",
        venue: "Anfield",
        attendance: "60,124"
    },
    {
        stage: "Matchday 6",
        matchDate: "Wed 11 Dec",
        kickoff: "18:45 CET",
        homeClub: "Arsenal",
        homeCode: "ARS",
        awayClub: "Ajax",
        awayCode: "AJA",
        homeScore: 4,
        awayScore: 1,
        status: "Full Time",
        venue: "Emirates Stadium",
        attendance: "59,880"
    },
    {
        stage: "Round of 16",
        matchDate: "Tue 04 Mar",
        kickoff: "21:00 CET",
        homeClub: "Manchester City",
        homeCode: "MCI",
        awayClub: "Real Madrid",
        awayCode: "RMA",
        homeScore: null,
        awayScore: null,
        status: "Upcoming",
        venue: "Etihad Stadium",
        attendance: "TBD"
    },
    {
        stage: "Round of 16",
        matchDate: "Tue 04 Mar",
        kickoff: "21:00 CET",
        homeClub: "FC Barcelona",
        homeCode: "FCB",
        awayClub: "Chelsea",
        awayCode: "CHE",
        homeScore: null,
        awayScore: null,
        status: "Upcoming",
        venue: "Spotify Camp Nou",
        attendance: "TBD"
    },
    {
        stage: "Round of 16",
        matchDate: "Wed 05 Mar",
        kickoff: "21:00 CET",
        homeClub: "Inter Milan",
        homeCode: "INT",
        awayClub: "Bayern Munich",
        awayCode: "BAY",
        homeScore: null,
        awayScore: null,
        status: "Upcoming",
        venue: "Giuseppe Meazza",
        attendance: "TBD"
    },
    {
        stage: "Quarter-Final",
        matchDate: "Tue 08 Apr",
        kickoff: "21:00 CET",
        homeClub: "Arsenal",
        homeCode: "ARS",
        awayClub: "Liverpool FC",
        awayCode: "LIV",
        homeScore: null,
        awayScore: null,
        status: "Upcoming",
        venue: "Emirates Stadium",
        attendance: "TBD"
    }
];

function mapFixtureRow(row) {
    if (!row) return null;
    return {
        id: row.id,
        stage: row.stage,
        matchDate: row.match_date,
        kickoff: row.kickoff,
        homeClub: row.home_club,
        homeCode: row.home_code,
        awayClub: row.away_club,
        awayCode: row.away_code,
        homeScore: row.home_score,
        awayScore: row.away_score,
        status: row.status,
        venue: row.venue,
        attendance: row.attendance,
        hasBrief: Boolean(row.has_brief ?? row.brief_path),
        predictionCount: Number(row.prediction_count ?? 0),
        createdBy: row.created_by ?? null,
        createdAt: row.created_at,
        updatedAt: row.updated_at
    };
}

/**
 * Creates the fixtures table with optional PDF match brief path.
 */
export async function createFixturesTable() {
    await pool.query(`
        CREATE TABLE IF NOT EXISTS fixtures (
            id SERIAL PRIMARY KEY,
            stage VARCHAR(40) NOT NULL
                CHECK (stage IN ('Matchday 6', 'Round of 16', 'Quarter-Final', 'Semi-Final', 'Final')),
            match_date VARCHAR(40) NOT NULL,
            kickoff VARCHAR(30) NOT NULL,
            home_club VARCHAR(100) NOT NULL,
            home_code VARCHAR(10) NOT NULL,
            away_club VARCHAR(100) NOT NULL,
            away_code VARCHAR(10) NOT NULL,
            home_score INTEGER CHECK (home_score IS NULL OR (home_score >= 0 AND home_score <= 30)),
            away_score INTEGER CHECK (away_score IS NULL OR (away_score >= 0 AND away_score <= 30)),
            status VARCHAR(20) NOT NULL DEFAULT 'Upcoming'
                CHECK (status IN ('Upcoming', 'Live', 'Full Time')),
            venue VARCHAR(120) NOT NULL,
            attendance VARCHAR(40) NOT NULL DEFAULT 'TBD',
            brief_path TEXT,
            created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
            created_at TIMESTAMP NOT NULL DEFAULT NOW(),
            updated_at TIMESTAMP NOT NULL DEFAULT NOW()
        )
    `);
}

/**
 * Seeds baseline Champions League fixtures if the table is empty.
 */
export async function seedFixtures() {
    const countResult = await pool.query("SELECT COUNT(*)::int AS count FROM fixtures");
    if (countResult.rows[0].count > 0) {
        return;
    }

    for (const fx of INITIAL_FIXTURES) {
        await pool.query(
            `INSERT INTO fixtures (
                stage, match_date, kickoff, home_club, home_code,
                away_club, away_code, home_score, away_score, status, venue, attendance
             )
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)`,
            [
                fx.stage,
                fx.matchDate,
                fx.kickoff,
                fx.homeClub,
                fx.homeCode,
                fx.awayClub,
                fx.awayCode,
                fx.homeScore,
                fx.awayScore,
                fx.status,
                fx.venue,
                fx.attendance
            ]
        );
    }
    console.log(`Seeded ${INITIAL_FIXTURES.length} UEFA fixtures`);
}

/**
 * Retrieves fixtures filtered by optional stage, status, and search term.
 */
export async function findAll({ stage, status, search } = {}) {
    const conditions = [];
    const values = [];

    if (typeof stage === "string" && stage.trim() && stage.trim() !== "All") {
        values.push(stage.trim());
        conditions.push(`f.stage = $${values.length}`);
    }

    if (typeof status === "string" && status.trim() && status.trim() !== "All") {
        values.push(status.trim());
        conditions.push(`f.status = $${values.length}`);
    }

    if (typeof search === "string" && search.trim()) {
        values.push(`%${search.trim().toLowerCase()}%`);
        const idx = values.length;
        conditions.push(
            `(LOWER(f.home_club) LIKE $${idx} OR LOWER(f.away_club) LIKE $${idx} OR LOWER(f.venue) LIKE $${idx} OR LOWER(f.home_code) LIKE $${idx} OR LOWER(f.away_code) LIKE $${idx})`
        );
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";
    const result = await pool.query(
        `SELECT f.id, f.stage, f.match_date, f.kickoff, f.home_club, f.home_code,
                f.away_club, f.away_code, f.home_score, f.away_score, f.status,
                f.venue, f.attendance, f.created_by, f.created_at, f.updated_at,
                (f.brief_path IS NOT NULL) AS has_brief,
                COUNT(p.id)::int AS prediction_count
         FROM fixtures f
         LEFT JOIN predictions p ON p.fixture_id = f.id
         ${whereClause}
         GROUP BY f.id
         ORDER BY f.id ASC`,
        values
    );
    return result.rows.map(mapFixtureRow);
}

/**
 * Retrieves a raw fixture row including brief_path.
 */
export async function findRawById(id) {
    const result = await pool.query("SELECT * FROM fixtures WHERE id = $1", [id]);
    return result.rows[0] ?? null;
}

/**
 * Retrieves a single public fixture record by ID.
 */
export async function findById(id) {
    const result = await pool.query(
        `SELECT f.id, f.stage, f.match_date, f.kickoff, f.home_club, f.home_code,
                f.away_club, f.away_code, f.home_score, f.away_score, f.status,
                f.venue, f.attendance, f.created_by, f.created_at, f.updated_at,
                (f.brief_path IS NOT NULL) AS has_brief,
                COUNT(p.id)::int AS prediction_count
         FROM fixtures f
         LEFT JOIN predictions p ON p.fixture_id = f.id
         WHERE f.id = $1
         GROUP BY f.id`,
        [id]
    );
    return mapFixtureRow(result.rows[0]);
}

/**
 * Inserts a new fixture record (admin only).
 */
export async function create({
    stage,
    matchDate,
    kickoff,
    homeClub,
    homeCode,
    awayClub,
    awayCode,
    homeScore,
    awayScore,
    status,
    venue,
    attendance,
    createdBy = null
}) {
    const result = await pool.query(
        `INSERT INTO fixtures (
            stage, match_date, kickoff, home_club, home_code,
            away_club, away_code, home_score, away_score, status,
            venue, attendance, created_by
         )
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
         RETURNING *`,
        [
            stage,
            matchDate,
            kickoff,
            homeClub,
            homeCode,
            awayClub,
            awayCode,
            homeScore,
            awayScore,
            status,
            venue,
            attendance,
            createdBy
        ]
    );
    return mapFixtureRow(result.rows[0]);
}

/**
 * Updates an existing fixture record (admin only).
 */
export async function update(
    id,
    {
        stage,
        matchDate,
        kickoff,
        homeClub,
        homeCode,
        awayClub,
        awayCode,
        homeScore,
        awayScore,
        status,
        venue,
        attendance
    }
) {
    const result = await pool.query(
        `UPDATE fixtures
         SET stage = $1,
             match_date = $2,
             kickoff = $3,
             home_club = $4,
             home_code = $5,
             away_club = $6,
             away_code = $7,
             home_score = $8,
             away_score = $9,
             status = $10,
             venue = $11,
             attendance = $12,
             updated_at = NOW()
         WHERE id = $13
         RETURNING *`,
        [
            stage,
            matchDate,
            kickoff,
            homeClub,
            homeCode,
            awayClub,
            awayCode,
            homeScore,
            awayScore,
            status,
            venue,
            attendance,
            id
        ]
    );
    return mapFixtureRow(result.rows[0]);
}

/**
 * Deletes a fixture record and returns the raw removed row (for PDF cleanup).
 */
export async function remove(id) {
    const result = await pool.query(
        "DELETE FROM fixtures WHERE id = $1 RETURNING *",
        [id]
    );
    return result.rows[0] ?? null;
}

/**
 * Sets or clears a fixture's PDF match brief path.
 */
export async function setBrief(id, briefPath) {
    const result = await pool.query(
        `UPDATE fixtures
         SET brief_path = $1,
             updated_at = NOW()
         WHERE id = $2
         RETURNING *`,
        [briefPath, id]
    );
    return mapFixtureRow(result.rows[0]);
}
