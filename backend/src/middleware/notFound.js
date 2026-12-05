/**
 * Responds with 404 JSON when no route matches the request.
 */
export function notFound(req, res) {
    res.status(404).json({ message: "Route not found" });
}
