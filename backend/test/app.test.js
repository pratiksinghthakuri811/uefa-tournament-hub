import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { once } from "node:events";
import app from "../src/app.js";
import { getCurrentUser } from "../src/controllers/authController.js";
import { createClub, deleteClub, updateClub } from "../src/controllers/clubController.js";
import { updateUserRole } from "../src/controllers/userController.js";
import { authorize } from "../src/middleware/authMiddleware.js";
import { errorHandler } from "../src/middleware/errorHandler.js";
import { validateClub, validateRegistration } from "../src/utils/validator.js";

let server;
let baseUrl;

before(async () => {
    server = app.listen(0, "127.0.0.1");
    await once(server, "listening");
    baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
    if (server) {
        await new Promise((resolve) => server.close(resolve));
    }
});

function request(path, options) {
    return fetch(`${baseUrl}${path}`, options);
}

function jsonRequest(method, body) {
    return {
        method,
        headers: { "content-type": "application/json" },
        body: JSON.stringify(body)
    };
}

test("health and about endpoints return UEFA Tournament Hub metadata", async () => {
    const healthResponse = await request("/api/health");
    assert.equal(healthResponse.status, 200);
    assert.deepEqual(await healthResponse.json(), {
        status: "ok",
        message: "Server is healthy"
    });

    const aboutResponse = await request("/api/about");
    assert.equal(aboutResponse.status, 200);
    assert.deepEqual(await aboutResponse.json(), {
        project: "uefa-tournament-hub",
        version: "1.0.0"
    });
});

test("invalid auth inputs, unauthenticated requests, and unknown routes return JSON errors", async () => {
    const invalidRegistration = await request(
        "/api/auth/register",
        jsonRequest("POST", {})
    );
    assert.equal(invalidRegistration.status, 400);

    const shortPassword = await request(
        "/api/auth/register",
        jsonRequest("POST", {
            name: "Pratik",
            email: "pratik@example.com",
            password: "short"
        })
    );
    assert.equal(shortPassword.status, 400);

    const invalidLogin = await request(
        "/api/auth/login",
        jsonRequest("POST", { email: "pratik@example.com" })
    );
    assert.equal(invalidLogin.status, 400);

    const meUnauth = await request("/api/auth/me");
    assert.equal(meUnauth.status, 401);
    assert.deepEqual(await meUnauth.json(), {
        message: "Authentication required"
    });

    const logoutResponse = await request("/api/auth/logout", { method: "POST" });
    assert.equal(logoutResponse.status, 200);
    assert.deepEqual(await logoutResponse.json(), {
        message: "Logged out successfully"
    });

    const invalidJson = await request("/api/auth/login", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: "{invalid"
    });
    assert.equal(invalidJson.status, 400);
    assert.equal((await invalidJson.json()).message, "Invalid JSON in request body");

    const missingRoute = await request("/unknown-route");
    assert.equal(missingRoute.status, 404);
    assert.deepEqual(await missingRoute.json(), { message: "Route not found" });
});

test("backend middleware sets CORS headers, enforces role authorization, and formats DB conflicts", async () => {
    const corsResponse = await request("/api/health", {
        headers: { Origin: "http://localhost:5173" }
    });
    assert.equal(corsResponse.status, 200);
    assert.equal(corsResponse.headers.get("access-control-allow-origin"), "http://localhost:5173");
    assert.equal(corsResponse.headers.get("access-control-allow-credentials"), "true");

    const adminOnly = authorize("admin");
    assert.throws(
        () => adminOnly({}, {}, () => {}),
        { message: "Authentication required", statusCode: 401 }
    );
    assert.throws(
        () => adminOnly({ user: { role: "fan" } }, {}, () => {}),
        { message: "Insufficient permissions for this resource", statusCode: 403 }
    );

    let passed = false;
    adminOnly({ user: { role: "admin" } }, {}, () => {
        passed = true;
    });
    assert.equal(passed, true);

    let statusCode;
    let payload;
    const mockRes = {
        headersSent: false,
        status(code) {
            statusCode = code;
            return this;
        },
        json(body) {
            payload = body;
            return this;
        }
    };
    errorHandler({ code: "23505" }, {}, mockRes, () => {});
    assert.equal(statusCode, 409);
    assert.deepEqual(payload, { message: "Record already exists" });

    let currentUserPayload;
    const createdAt = new Date("2026-12-12T14:00:00.000Z");
    getCurrentUser(
        {
            user: {
                id: 1,
                name: "Pratik",
                email: "pratik@example.com",
                role: "fan",
                favorite_club: "Real Madrid",
                created_at: createdAt
            }
        },
        {
            json(body) {
                currentUserPayload = body;
                return this;
            }
        }
    );
    assert.deepEqual(currentUserPayload, {
        user: {
            id: 1,
            name: "Pratik",
            email: "pratik@example.com",
            role: "fan",
            favoriteClub: "Real Madrid",
            createdAt
        }
    });
});

test("clubs and users endpoints enforce authentication, validation, and admin RBAC", async () => {
    const clubsUnauth = await request("/api/clubs");
    assert.equal(clubsUnauth.status, 401);
    assert.deepEqual(await clubsUnauth.json(), {
        message: "Authentication required"
    });

    const usersUnauth = await request("/api/users");
    assert.equal(usersUnauth.status, 401);

    assert.equal(
        validateRegistration({
            name: "Pratik",
            email: "pratik@example.com",
            password: "passwordonly"
        }),
        "Password must include at least one number"
    );

    assert.equal(
        validateClub({
            name: "R",
            shortCode: "RMA",
            country: "Spain",
            stadium: "Bernabeu",
            uclTitles: 15,
            foundedYear: 1902,
            status: "Quarter-Final"
        }),
        "Club name must be between 2 and 100 characters"
    );

    assert.equal(
        validateClub({
            name: "Real Madrid",
            shortCode: "RMA",
            country: "Spain",
            stadium: "Santiago Bernabeu",
            manager: "Carlo Ancelotti",
            uclTitles: 15,
            foundedYear: 1902,
            status: "Quarter-Final"
        }),
        null
    );

    await assert.rejects(
        () => createClub({ body: {}, user: { id: 1 } }, {}),
        { statusCode: 400 }
    );
    await assert.rejects(
        () => updateClub({ params: { id: "abc" }, body: {} }, {}),
        { message: "Invalid club id", statusCode: 400 }
    );
    await assert.rejects(
        () => deleteClub({ params: { id: "0" } }, {}),
        { message: "Invalid club id", statusCode: 400 }
    );
    await assert.rejects(
        () => updateUserRole({ params: { id: "1" }, body: { role: "fan" }, user: { id: 1 } }, {}),
        { message: "You cannot demote your own active admin account", statusCode: 400 }
    );
});
