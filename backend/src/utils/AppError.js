/**
 * Custom operational error carrying an HTTP status code.
 */
export class AppError extends Error {
    constructor(message, statusCode) {
        super(message);
        this.name = "AppError";
        this.statusCode = statusCode;
    }
}
