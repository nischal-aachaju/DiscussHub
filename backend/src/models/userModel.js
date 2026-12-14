import pool from "../config/db.js";

export async function createUsersTable() {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    await client.query("SELECT pg_advisory_xact_lock(827361)");
    await client.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        password_hash TEXT NOT NULL,
        role VARCHAR(20) NOT NULL DEFAULT 'user'
          CONSTRAINT discusshub_users_role CHECK (role IN ('admin', 'user')),
        created_at TIMESTAMP NOT NULL DEFAULT NOW()
      )
    `);
    const legacy = await client.query(`
      SELECT 1 FROM pg_constraint
      WHERE conrelid = 'users'::regclass AND conname = 'users_role_check'
    `);
    if (legacy.rowCount) {
      await client.query(`
        ALTER TABLE users DROP CONSTRAINT users_role_check;
        UPDATE users SET role = 'user' WHERE role IN ('teacher', 'student');
        ALTER TABLE users ALTER COLUMN role SET DEFAULT 'user',
          ADD CONSTRAINT discusshub_users_role CHECK (role IN ('admin', 'user'))
      `);
    }
    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

const PUBLIC_COLUMNS = "id, name, email, role, created_at";
export async function findByEmail(email) {
  const result = await pool.query("SELECT * FROM users WHERE email = $1", [
    email,
  ]);
  return result.rows[0];
}
export async function findById(id) {
  const result = await pool.query(
    `SELECT ${PUBLIC_COLUMNS} FROM users WHERE id = $1`,
    [id],
  );
  return result.rows[0];
}
export async function createUser(name, email, passwordHash) {
  const result = await pool.query(
    `INSERT INTO users (name, email, password_hash)
VALUES ($1, $2, $3)
RETURNING ${PUBLIC_COLUMNS}`,
    [name, email, passwordHash],
  );  
  return result.rows[0];
}
