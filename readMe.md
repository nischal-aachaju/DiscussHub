# Discuss Hub

## Run locally

Start PostgreSQL. In `backend/.env`, configure `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, and a dedicated `DB_NAME` for Discuss Hub. Set `JWT_SECRET` to a private random secret, `PORT` to your API port, and `CLIENT_URL` to the frontend origin (for example, `http://localhost:5173`). In `frontend/.env`, set `VITE_API_URL` to the backend URL including `/api`.

Run `npm ci` and `npm run dev` in each of the `backend` and `frontend` directories, using separate terminals. Open the frontend URL printed by Vite.

## Account access

Registration creates a user account. Both roles use the same login form. After login, users reach `/dashboard` and admins reach `/admin`. The server checks the current database role for every request to `GET /api/auth/admin`.

To provision an admin, register an account you control. In the configured PostgreSQL database, confirm its ID and email and promote that specific account. Replace the example values below with the confirmed values.

```sql
UPDATE users SET role = 'admin'
WHERE id = 123 AND email = 'your-account@example.com'
RETURNING id, email, role;
```

Refresh the app after changing the role. On startup, the database migration converts existing student and teacher accounts to users and preserves admin accounts and password hashes.
