/**
 * Logs incoming HTTP requests along with response status code and latency.
 */
export default function logger(req, res, next) {
    const startTime = Date.now();
    res.on("finish", () => {
        const durationMs = Date.now() - startTime;
        console.log(`${req.method} ${req.originalUrl} ${res.statusCode} (${durationMs}ms)`);
    });
    next();
}
