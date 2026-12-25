import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { once } from "node:events";
import app from "../src/app.js";
import { getCurrentUser, register } from "../src/controllers/authController.js";
import { createClub, deleteClub, updateClub } from "../src/controllers/clubController.js";
import { createFixture, deleteFixture, updateFixture } from "../src/controllers/fixtureController.js";
import { createPrediction, deletePrediction, updatePrediction } from "../src/controllers/predictionController.js";
import { deleteAvatar, updateAvatar } from "../src/controllers/profileController.js";
import { updateUserRole } from "../src/controllers/userController.js";
import { authorize } from "../src/middleware/authMiddleware.js";
import { errorHandler } from "../src/middleware/errorHandler.js";
import {
    validateClub,
    validateFixture,
    validatePrediction,
    validateProfileUpdate,
    validateRegistration
} from "../src/utils/validator.js";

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

test("health and about endpoints return Sprint 5 UEFA Tournament Hub metadata", async () => {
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
        version: "1.5.0"
    });
});

test("auth, profile, fixtures, predictions, and users enforce auth & JSON errors", async () => {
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

    assert.equal((await request("/api/auth/me")).status, 401);
    assert.equal((await request("/api/profile/avatar", { method: "PUT" })).status, 401);
    assert.equal((await request("/api/clubs")).status, 401);
    assert.equal((await request("/api/predictions")).status, 401);
    assert.equal((await request("/api/users")).status, 401);
    assert.equal((await request("/api/fixtures", jsonRequest("POST", {}))).status, 401);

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

test("middleware handles CORS, RBAC, duplicate keys, and multer upload errors", async () => {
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

    const makeMockRes = () => {
        const res = {
            headersSent: false,
            statusCode: 200,
            payload: null,
            status(code) {
                this.statusCode = code;
                return this;
            },
            json(body) {
                this.payload = body;
                return this;
            }
        };
        return res;
    };

    const conflictRes = makeMockRes();
    errorHandler({ code: "23505" }, {}, conflictRes, () => {});
    assert.equal(conflictRes.statusCode, 409);

    const tooLargeRes = makeMockRes();
    errorHandler({ code: "LIMIT_FILE_SIZE" }, {}, tooLargeRes, () => {});
    assert.equal(tooLargeRes.statusCode, 413);
    assert.deepEqual(tooLargeRes.payload, { message: "Uploaded file is too large" });

    const unexpectedRes = makeMockRes();
    errorHandler({ code: "LIMIT_UNEXPECTED_FILE" }, {}, unexpectedRes, () => {});
    assert.equal(unexpectedRes.statusCode, 400);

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
                avatar_path: "avatars/sample.png",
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
            avatarPath: "avatars/sample.png",
            createdAt
        }
    });
});

test("mandatory fan avatar on registration and admin-only avatar deletion are enforced", async () => {
    await assert.rejects(
        () =>
            register(
                {
                    body: {
                        name: "Pratik Fan",
                        email: "pratik.fan@example.com",
                        favoriteClub: "Real Madrid",
                        password: "Password1"
                    },
                    file: null
                },
                {}
            ),
        {
            message: "Profile picture is required for fan accounts",
            statusCode: 400
        }
    );

    await assert.rejects(
        () => updateAvatar({ user: { id: 1, role: "fan" }, file: null }, {}),
        { statusCode: 400 }
    );

    await assert.rejects(
        () => deleteAvatar({ user: { id: 2, role: "fan", avatar_path: "avatars/x.jpg" } }, {}),
        {
            message: "Profile picture is mandatory for fan accounts. Upload a new image to replace it.",
            statusCode: 400
        }
    );
});

test("validators and controllers enforce Sprint 5 rules for clubs, fixtures, predictions, and profiles", async () => {
    assert.equal(
        validateRegistration({
            name: "Pratik",
            email: "pratik@example.com",
            password: "passwordonly"
        }),
        "Password must include at least one number"
    );

    assert.equal(validateProfileUpdate({ name: "A" }), "Display name must be between 2 and 100 characters");
    assert.equal(validateProfileUpdate({ name: "Pratik", favoriteClub: "Real Madrid" }), null);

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

    assert.equal(
        validateFixture({
            stage: "Semi-Final",
            matchDate: "Tue 29 Apr",
            kickoff: "21:00 CET",
            homeClub: "Real Madrid",
            homeCode: "RMA",
            awayClub: "Real Madrid",
            awayCode: "RMA",
            status: "Upcoming",
            venue: "Santiago Bernabeu"
        }),
        "Home club and away club must be different"
    );

    assert.equal(
        validateFixture({
            stage: "Semi-Final",
            matchDate: "Tue 29 Apr",
            kickoff: "21:00 CET",
            homeClub: "Real Madrid",
            homeCode: "RMA",
            awayClub: "Bayern Munich",
            awayCode: "BAY",
            homeScore: 2,
            awayScore: 1,
            status: "Full Time",
            venue: "Santiago Bernabeu"
        }),
        null
    );

    assert.equal(
        validatePrediction({
            fixtureId: 5,
            predictedHomeScore: 2,
            predictedAwayScore: 1,
            note: "Tight midfield contest"
        }),
        null
    );

    assert.equal(
        validatePrediction({
            fixtureId: 5,
            predictedHomeScore: -1,
            predictedAwayScore: 1
        }),
        "Predicted home score must be a whole number between 0 and 25"
    );

    await assert.rejects(() => createClub({ body: {}, user: { id: 1 } }, {}), { statusCode: 400 });
    await assert.rejects(() => updateClub({ params: { id: "abc" }, body: {} }, {}), { message: "Invalid club id", statusCode: 400 });
    await assert.rejects(() => deleteClub({ params: { id: "0" } }, {}), { message: "Invalid club id", statusCode: 400 });
    await assert.rejects(() => createFixture({ body: {}, user: { id: 1 } }, {}), { statusCode: 400 });
    await assert.rejects(() => updateFixture({ params: { id: "bad" }, body: {} }, {}), { message: "Invalid fixture id", statusCode: 400 });
    await assert.rejects(() => deleteFixture({ params: { id: "0" } }, {}), { message: "Invalid fixture id", statusCode: 400 });
    await assert.rejects(() => createPrediction({ body: {}, user: { id: 1 } }, {}), { statusCode: 400 });
    await assert.rejects(() => updatePrediction({ params: { id: "bad" }, body: {} }, {}), { message: "Invalid prediction id", statusCode: 400 });
    await assert.rejects(() => deletePrediction({ params: { id: "0" } }, {}), { message: "Invalid prediction id", statusCode: 400 });
    await assert.rejects(
        () => updateUserRole({ params: { id: "1" }, body: { role: "fan" }, user: { id: 1 } }, {}),
        { message: "You cannot demote your own active admin account", statusCode: 400 }
    );
});
