import pool from "../config/db.js";

function mapPredictionRow(row) {
    if (!row) return null;
    return {
        id: row.id,
        userId: row.user_id,
        fixtureId: row.fixture_id,
        predictedHomeScore: row.predicted_home_score,
        predictedAwayScore: row.predicted_away_score,
        note: row.note || "",
        createdAt: row.created_at,
        updatedAt: row.updated_at,
        userName: row.user_name ?? null,
        userAvatarPath: row.user_avatar_path ?? null,
        stage: row.stage ?? null,
        matchDate: row.match_date ?? null,
        kickoff: row.kickoff ?? null,
        homeClub: row.home_club ?? null,
        homeCode: row.home_code ?? null,
        awayClub: row.away_club ?? null,
        awayCode: row.away_code ?? null,
        fixtureStatus: row.fixture_status ?? null,
        actualHomeScore: row.actual_home_score ?? null,
        actualAwayScore: row.actual_away_score ?? null
    };
}

/**
 * Creates the fan match predictions table linked to users and fixtures.
 */
export async function createPredictionsTable() {
    await pool.query(`
        CREATE TABLE IF NOT EXISTS predictions (
            id SERIAL PRIMARY KEY,
            user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
            fixture_id INTEGER NOT NULL REFERENCES fixtures(id) ON DELETE CASCADE,
            predicted_home_score INTEGER NOT NULL CHECK (predicted_home_score BETWEEN 0 AND 25),
            predicted_away_score INTEGER NOT NULL CHECK (predicted_away_score BETWEEN 0 AND 25),
            note VARCHAR(280) NOT NULL DEFAULT '',
            created_at TIMESTAMP NOT NULL DEFAULT NOW(),
            updated_at TIMESTAMP NOT NULL DEFAULT NOW(),
            UNIQUE (user_id, fixture_id)
        )
    `);
}

const SELECT_WITH_JOINS = `
    SELECT p.id, p.user_id, p.fixture_id,
           p.predicted_home_score, p.predicted_away_score, p.note,
           p.created_at, p.updated_at,
           u.name AS user_name,
           u.avatar_path AS user_avatar_path,
           f.stage, f.match_date, f.kickoff,
           f.home_club, f.home_code, f.away_club, f.away_code,
           f.status AS fixture_status,
           f.home_score AS actual_home_score,
           f.away_score AS actual_away_score
    FROM predictions p
    JOIN users u ON u.id = p.user_id
    JOIN fixtures f ON f.id = p.fixture_id
`;

/**
 * Lists predictions. Fans see only their own; admins see all predictions.
 */
export async function findAll({ userId, isAdmin = false } = {}) {
    if (isAdmin) {
        const result = await pool.query(
            `${SELECT_WITH_JOINS} ORDER BY p.updated_at DESC, p.id DESC`
        );
        return result.rows.map(mapPredictionRow);
    }

    const result = await pool.query(
        `${SELECT_WITH_JOINS} WHERE p.user_id = $1 ORDER BY p.updated_at DESC, p.id DESC`,
        [userId]
    );
    return result.rows.map(mapPredictionRow);
}

/**
 * Retrieves a single prediction with joined user and fixture details.
 */
export async function findById(id) {
    const result = await pool.query(
        `${SELECT_WITH_JOINS} WHERE p.id = $1`,
        [id]
    );
    return mapPredictionRow(result.rows[0]);
}

/**
 * Creates a new prediction record for a user and fixture.
 */
export async function create({
    userId,
    fixtureId,
    predictedHomeScore,
    predictedAwayScore,
    note
}) {
    const inserted = await pool.query(
        `INSERT INTO predictions (
            user_id, fixture_id, predicted_home_score, predicted_away_score, note
         )
         VALUES ($1, $2, $3, $4, $5)
         RETURNING id`,
        [userId, fixtureId, predictedHomeScore, predictedAwayScore, note]
    );
    return findById(inserted.rows[0].id);
}

/**
 * Updates an existing prediction's scoreline and tactical note.
 */
export async function update(id, { predictedHomeScore, predictedAwayScore, note }) {
    const result = await pool.query(
        `UPDATE predictions
         SET predicted_home_score = $1,
             predicted_away_score = $2,
             note = $3,
             updated_at = NOW()
         WHERE id = $4
         RETURNING id`,
        [predictedHomeScore, predictedAwayScore, note, id]
    );
    if (!result.rows[0]) return null;
    return findById(result.rows[0].id);
}

/**
 * Deletes a prediction record by ID.
 */
export async function remove(id) {
    const result = await pool.query(
        "DELETE FROM predictions WHERE id = $1 RETURNING id",
        [id]
    );
    return result.rows[0] ?? null;
}
