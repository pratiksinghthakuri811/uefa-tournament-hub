# UEFA Tournament Hub Backend

Express API with PostgreSQL-backed authentication for **UEFA Tournament Hub (UCL Hub)**.

## Run locally

1. Make sure PostgreSQL is running.
2. Create `backend/.env` using [`.env.example`](./.env.example), then set your PostgreSQL credentials (`DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`) and a private `JWT_SECRET` of at least 32 characters. Keep `.env` private.
3. From `backend/`, install dependencies and start the API:

   ```sh
   npm install
   npm run dev
   ```

The server initializes the `uefa_tournament_hub` database and `users` table (`admin` and `fan` roles, matching the UEFA Tournament Hub Use Case Diagram) on startup. It listens at `http://localhost:8000` by default.

## Routes

| Method | Path | Auth | Purpose |
| --- | --- | --- | --- |
| GET | `/` | Public | Root status message |
| GET | `/api/health` | Public | Check server health |
| GET | `/api/about` | Public | Project metadata |
| POST | `/api/auth/register` | Public | Register with `name`, `email`, and `password` |
| POST | `/api/auth/login` | Public | Log in with `email` and `password`; sets an HTTP-only `token` cookie |
| POST | `/api/auth/logout` | Public | Clear the authentication cookie |
| GET | `/api/auth/me` | Protected | Return the currently authenticated user's profile |

Run the API tests with `npm test`.
