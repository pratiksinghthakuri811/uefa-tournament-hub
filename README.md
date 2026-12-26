# UEFA Tournament Hub

Full-stack UEFA Champions League companion and tournament management hub built with **React**, **Vite**, **Tailwind CSS**, **Express**, **Multer**, and **PostgreSQL**.

## Sprint 5 Highlights

1. **Additional Frontend Pages & Broadcast Gallery**
   - `/` — Broadcast Desk Landing Page with ticker, stats strip, Trophy Ledger, and **Matchnight Gallery** (`public/gallery/` with click-to-zoom lightbox)
   - `/fixtures` — PostgreSQL-backed Matchday Schedule with search, stage/status filters, **Admin CRUD**, and **Match Brief PDF** upload/download
   - `/predictions` — **User & Admin CRUD** for matchday score predictions (fans manage their own; admins review & moderate all)
   - `/clubs` — Protected UEFA Clubs Directory with **Fan Follow/Unfollow** tabs, **Admin CRUD**, **Scouting Dossier PDF** upload/download, and Admin Followers list
   - `/profile` — Account Profile page with editable display name/favorite club and **Avatar Upload/Replace/Remove**
   - `/scorers`, `/trivia`, `/dashboard`, `/admin/users`, `/login`, `/register`, `/terms`, `/forbidden` (403), `*` (404)

2. **Mandatory Fan Profile Picture vs Optional Admin Avatar**
   - `POST /api/auth/register` uses `multipart/form-data` (`uploadAvatar` + `checkFileSignature` magic-byte check) and **requires** a profile image (JPG, PNG, or WebP, max 2 MB) for fan accounts.
   - `PUT /api/profile/avatar` lets fans and admins upload or replace their avatar safely (deleting the previous file).
   - `DELETE /api/profile/avatar` is **allowed only for admins** (`400` for fans), enforcing mandatory fan avatars.

3. **File Uploads (User & Admin)**
   - **User-side:** Profile picture upload (JPG/PNG/WebP, max 2 MB) on Register and Profile.
   - **Admin-side:** Club Scouting Dossier PDF (`PUT /api/clubs/:id/dossier`, max 5 MB) and Fixture Match Brief PDF (`PUT /api/fixtures/:id/brief`, max 5 MB), both verified with magic-byte signatures.

4. **Responsive Large-Screen Layout & Broadcast UI**
   - Fluid container (`max-w-[1640px]`) fills ultrawide and desktop screens cleanly while staying responsive down to mobile.
   - Cohesive dark Tactical Broadcast Room palette (`#080c12` canvas, `#101622` surfaces, `#ecc34d` UCL gold, crisp tables and `tabular-nums`).

5. **Postman Collection**
   - Import [uefa-tournament-hub-sprint5.postman_collection.json](backend/postman/uefa-tournament-hub-sprint5.postman_collection.json) to test all System, Auth, Profile, Clubs, Fixtures, Predictions, and Admin RBAC endpoints with built-in assertions.

## Clean Project Structure

```text
UEFA Tournament Hub/
├── backend/
│   ├── server.js
│   ├── postman/
│   │   ├── uefa-tournament-hub-sprint1.postman_collection.json
│   │   └── uefa-tournament-hub-sprint5.postman_collection.json
│   ├── test/app.test.js
│   └── src/
│       ├── app.js
│       ├── config/        # db.js, initDb.js, paths.js, seedAdmin.js
│       ├── controllers/   # authController, profileController, clubController, fixtureController, predictionController, userController
│       ├── middleware/    # authMiddleware, checkFileSignature, corsMiddleware, errorHandler, logger, notFound, upload
│       ├── models/        # userModel, clubModel, fixtureModel, predictionModel
│       ├── routes/        # authRoutes, profileRoutes, clubRoutes, fixtureRoutes, predictionRoutes, userRoutes
│       ├── scripts/       # showUsers.js, resetUsers.js
│       └── utils/         # AppError.js, files.js, token.js, validator.js
└── frontend/
    ├── public/gallery/    # stadium-night.jpg, tunnel-walkout.jpg, matchnight-pitch.jpg, broadcast-desk.jpg
    └── src/
        ├── api/           # client, auth, profile, clubs, fixtures, predictions, users
        ├── assets/        # landing-stadium.jpg, login-starball.jpg, register-ball.jpg
        ├── components/    # auth/, clubs/, fixtures/, landing/, layout/, predictions/, profile/, ui/
        ├── context/       # AuthContext.js, AuthProvider.jsx
        ├── data/          # tournamentData.js
        ├── hooks/         # useAuth.js, useDebounce.js
        ├── pages/         # Home, Clubs, Fixtures, Predictions, Profile, Scorers, Trivia, Dashboard, AdminUsers, Login, Register, Terms, Forbidden, NotFound
        ├── routes/        # GuestRoute.jsx, ProtectedRoute.jsx, RoleRoute.jsx
        └── utils/         # urls.js, validators.js
```

## API Overview

| Group | Endpoints |
| --- | --- |
| System | `GET /api/health`, `GET /api/about` |
| Auth | `POST /api/auth/register` (`multipart/form-data`, avatar required), `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me` |
| Profile | `PUT /api/profile`, `PUT /api/profile/avatar`, `DELETE /api/profile/avatar` (admin only) |
| Clubs | `GET/POST /api/clubs`, `GET/PUT/DELETE /api/clubs/:id`, `POST/DELETE /api/clubs/:id/follow`, `GET /api/clubs/:id/followers`, `PUT/GET/DELETE /api/clubs/:id/dossier` |
| Fixtures | `GET/POST /api/fixtures`, `GET/PUT/DELETE /api/fixtures/:id`, `PUT/GET/DELETE /api/fixtures/:id/brief` |
| Predictions | `GET/POST /api/predictions`, `GET/PUT/DELETE /api/predictions/:id` |
| Admin Users | `GET /api/users`, `PATCH /api/users/:id/role` |

## Local Setup

1. Configure `backend/.env` from `backend/.env.example` and `frontend/.env` from `frontend/.env.example` (`VITE_API_URL` and `VITE_UPLOADS_URL`).
2. Install & start backend:
   ```bash
   cd backend
   npm install
   npm run dev
   ```
3. Install & start frontend:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
4. Verify tests, lint, and build:
   ```bash
   cd backend && npm test
   cd ../frontend && npm run lint && npm run build
   ```
