import "dotenv/config";
import cookieParser from "cookie-parser";
import express from "express";
import { corsMiddleware } from "./middleware/corsMiddleware.js";
import { errorHandler } from "./middleware/errorHandler.js";
import logger from "./middleware/logger.js";
import { notFound } from "./middleware/notFound.js";
import authRoutes from "./routes/authRoutes.js";
import clubRoutes from "./routes/clubRoutes.js";
import userRoutes from "./routes/userRoutes.js";

const app = express();

app.use(corsMiddleware);
app.use(express.json());
app.use(cookieParser());
app.use(logger);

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
        version: "1.0.0"
    });
});

app.use("/api/auth", authRoutes);
app.use("/api/clubs", clubRoutes);
app.use("/api/users", userRoutes);
app.use(notFound);
app.use(errorHandler);

export default app;
