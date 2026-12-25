import "dotenv/config";
import path from "node:path";
import cookieParser from "cookie-parser";
import express from "express";
import { UPLOAD_ROOT } from "./config/paths.js";
import { corsMiddleware } from "./middleware/corsMiddleware.js";
import { errorHandler } from "./middleware/errorHandler.js";
import logger from "./middleware/logger.js";
import { notFound } from "./middleware/notFound.js";
import authRoutes from "./routes/authRoutes.js";
import clubRoutes from "./routes/clubRoutes.js";
import fixtureRoutes from "./routes/fixtureRoutes.js";
import predictionRoutes from "./routes/predictionRoutes.js";
import profileRoutes from "./routes/profileRoutes.js";
import userRoutes from "./routes/userRoutes.js";

const app = express();

app.use(corsMiddleware);
app.use(express.json());
app.use(cookieParser());
app.use(logger);
app.use(
    "/uploads/avatars",
    express.static(path.join(UPLOAD_ROOT, "avatars"), { maxAge: "7d" })
);

app.get("/", (req, res) => {
    res.send("UEFA Tournament Hub Backend is running");
});

app.get("/api/health", (req, res) => {
    res.json({
        status: "ok",
        message: "Server is healthy"
    });
});

app.get("/api/about", (req, res) => {
    res.json({
        project: "uefa-tournament-hub",
        version: "1.5.0"
    });
});

app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/clubs", clubRoutes);
app.use("/api/fixtures", fixtureRoutes);
app.use("/api/predictions", predictionRoutes);
app.use("/api/users", userRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
