import pool from "../config/db.js";

export async function createNotesTable() {
    const client = await pool.connect();
    try {
        await client.query("BEGIN");
        await client.query("SELECT pg_advisory_xact_lock(827361)");
        await client.query(`
            CREATE TABLE IF NOT EXISTS notes(
            id SERIAL PRIMARY KEY,
            title VARCHAR(255) NOT NULL,
            description TEXT,
            created_at TIMESTAMP NOT NULL DEFAULT NOW()
            )
            `);
    
            await client.query("COMMIT");
    } catch (error) {
        await client.query("ROLLBACK");
        throw error;
    } finally {
        client.release();
    }
}

export async function createNote(title, description) {
    const result=await pool.query( 
        `INSERT INTO notes (title, description)
        VALUES ($1,$2) 
        RETURNING *`,
        [title,description],
    );
    return result.rows[0];
}

export async function deleteNote(id) {
  const result = await pool.query(
    `DELETE FROM notes
     WHERE id = $1
     RETURNING *`,
    [id]
  );

  return result.rows[0]; 
}

export async function updateNote(id,title,description) {
    const result=await pool.query(
        `UPDATE notes set title=$2 ,description=$3
        WHERE id=$1 RETURNING *`,
        [id,title,description]
    );
    return result.rows[0];
}

export async function getNotes() {
  const result = await pool.query(
    `SELECT * FROM notes
     ORDER BY id DESC`
  );

  return result.rows;
}