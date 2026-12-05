import "dotenv/config";
import app from "./src/app.js";
import { initDb } from "./src/config/initDb.js";

const PORT = Number(process.env.PORT) || 8000;

async function start() {
    try {
        await initDb();
        app.listen(PORT, "0.0.0.0", () => {
            console.log(`Server is running on http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error("Could not start the server:", error.message);
        process.exitCode = 1;
    }
}

start();
