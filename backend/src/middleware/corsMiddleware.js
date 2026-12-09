import cors from "cors";

const DEFAULT_ORIGINS = ["http://localhost:5173", "http://127.0.0.1:5173"];

function getAllowedOrigins() {
    if (!process.env.CLIENT_URL) {
        return DEFAULT_ORIGINS;
    }

    return process.env.CLIENT_URL.split(",")
        .map((origin) => origin.trim())
        .filter(Boolean);
}

/**
 * Configures CORS so the React frontend can send credentialed requests (HTTP-only cookies).
 */
export const corsMiddleware = cors({
    origin(origin, callback) {
        const allowedOrigins = getAllowedOrigins();
        if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true);
        }
        return callback(new Error("Origin not allowed by CORS"));
    },
    credentials: true
});
