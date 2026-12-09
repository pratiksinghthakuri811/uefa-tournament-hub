/**
 * Centralized Express error handler returning structured JSON error responses.
 */
export function errorHandler(err, req, res, next) {
    if (res.headersSent) {
        return next(err);
    }

    const invalidJson = err.type === "entity.parse.failed";
    const duplicateKey = err.code === "23505";
    const status = invalidJson
        ? 400
        : duplicateKey
            ? 409
            : (err.statusCode || err.status || 500);

    if (status >= 500) {
        console.error(err);
    }

    return res.status(status).json({
        message: status >= 500
            ? "Internal server error"
            : invalidJson
                ? "Invalid JSON in request body"
                : duplicateKey
                    ? "Record already exists"
                    : err.message
    });
}
