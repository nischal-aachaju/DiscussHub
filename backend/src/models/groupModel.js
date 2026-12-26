import { randomInt } from "node:crypto";
import pool from "../config/db.js";

export async function createGroupTables() {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    await client.query("SELECT pg_advisory_xact_lock(827362)");
    await client.query(`
      CREATE TABLE IF NOT EXISTS chat_groups (
        id SERIAL PRIMARY KEY,
        code VARCHAR(20) UNIQUE NOT NULL,
        name VARCHAR(40) NOT NULL,
        description VARCHAR(120) NOT NULL DEFAULT '',
        created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
        board JSONB NOT NULL DEFAULT '[]',
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `);
    await client.query(`
      CREATE TABLE IF NOT EXISTS group_members (
        group_id INTEGER NOT NULL REFERENCES chat_groups(id) ON DELETE CASCADE,
        user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        role VARCHAR(10) NOT NULL DEFAULT 'member' CHECK (role IN ('host', 'member')),
        joined_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        PRIMARY KEY (group_id, user_id)
      )
    `);
    await client.query(`
      CREATE TABLE IF NOT EXISTS messages (
        id SERIAL PRIMARY KEY,
        group_id INTEGER NOT NULL REFERENCES chat_groups(id) ON DELETE CASCADE,
        user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        body VARCHAR(1000) NOT NULL,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `);
    await client.query(`
      CREATE TABLE IF NOT EXISTS group_files (
        id SERIAL PRIMARY KEY,
        group_id INTEGER NOT NULL REFERENCES chat_groups(id) ON DELETE CASCADE,
        user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        original_name VARCHAR(255) NOT NULL,
        storage_path TEXT NOT NULL,
        mime_type VARCHAR(255) NOT NULL DEFAULT 'application/octet-stream',
        size INTEGER NOT NULL,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `);
    await client.query(`
      CREATE TABLE IF NOT EXISTS group_notes (
        id SERIAL PRIMARY KEY,
        group_id INTEGER NOT NULL REFERENCES chat_groups(id) ON DELETE CASCADE,
        user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        body VARCHAR(2000) NOT NULL,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `);
    await client.query("ALTER TABLE messages ADD COLUMN IF NOT EXISTS attachment_id INTEGER REFERENCES group_files(id) ON DELETE SET NULL");
    await client.query("ALTER TABLE messages ADD COLUMN IF NOT EXISTS attachment_name VARCHAR(255)");
    await client.query("ALTER TABLE messages ADD COLUMN IF NOT EXISTS attachment_path TEXT");
    await client.query("ALTER TABLE messages ADD COLUMN IF NOT EXISTS attachment_mime VARCHAR(255)");
    await client.query("ALTER TABLE messages ADD COLUMN IF NOT EXISTS attachment_size INTEGER");
    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

// Long random codes, so nobody can guess their way into a private group.
const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
function newCode() {
  let code = "";
  for (let i = 0; i < 6; i++) code += ALPHABET[randomInt(ALPHABET.length)];
  return `GROUP-${code}`;
}

export async function createGroup(name, description, userId) {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const { rows } = await client.query(
      `INSERT INTO chat_groups (code, name, description, created_by)
       VALUES ($1, $2, $3, $4) RETURNING id, code, name, description`,
      [newCode(), name, description, userId],
    );
    await client.query(
      "INSERT INTO group_members (group_id, user_id, role) VALUES ($1, $2, 'host')",
      [rows[0].id, userId],
    );
    await client.query("COMMIT");
    return rows[0];
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

export async function findGroupByCode(code) {
  const { rows } = await pool.query(
    "SELECT id, code, name, description FROM chat_groups WHERE code = $1",
    [code],
  );
  return rows[0];
}

export async function findMemberGroup(code, userId) {
  const { rows } = await pool.query(
    `SELECT g.id, g.code, g.name, g.description, m.role
     FROM chat_groups g JOIN group_members m ON m.group_id = g.id
     WHERE g.code = $1 AND m.user_id = $2`,
    [code, userId],
  );
  return rows[0];
}

export async function addMember(groupId, userId) {
  await pool.query(
    "INSERT INTO group_members (group_id, user_id) VALUES ($1, $2) ON CONFLICT DO NOTHING",
    [groupId, userId],
  );
}

export async function removeMember(groupId, userId) {
  await pool.query("DELETE FROM group_members WHERE group_id = $1 AND user_id = $2", [groupId, userId]);
}

export async function isGroupHost(groupId, userId) {
  const { rows } = await pool.query(
    "SELECT 1 FROM group_members WHERE group_id = $1 AND user_id = $2 AND role = 'host'",
    [groupId, userId],
  );
  return rows.length > 0;
}

export async function listMembers(groupId) {
  const { rows } = await pool.query(
    `SELECT u.id, u.name, u.avatar_path, m.role
     FROM group_members m JOIN users u ON u.id = m.user_id
     WHERE m.group_id = $1 ORDER BY m.joined_at`,
    [groupId],
  );
  return rows;
}

const FILE_COLUMNS = `f.id, f.group_id AS "groupId", f.user_id AS "userId",
  f.original_name AS "originalName", f.storage_path AS "storagePath",
  f.mime_type AS "mimeType", f.size, f.created_at AS "createdAt",
  f.updated_at AS "updatedAt", u.name AS "userName"`;

export async function createGroupFile(groupId, userId, file) {
  const { rows } = await pool.query(
    `INSERT INTO group_files (group_id, user_id, original_name, storage_path, mime_type, size)
     VALUES ($1, $2, $3, $4, $5, $6) RETURNING id`,
    [groupId, userId, file.originalName, file.storagePath, file.mimeType, file.size],
  );
  return findGroupFile(groupId, rows[0].id);
}

export async function listGroupFiles(groupId) {
  const { rows } = await pool.query(
    `SELECT ${FILE_COLUMNS} FROM group_files f JOIN users u ON u.id = f.user_id
     WHERE f.group_id = $1 ORDER BY f.created_at DESC`, [groupId],
  );
  return rows;
}

export async function findGroupFile(groupId, fileId) {
  const { rows } = await pool.query(
    `SELECT ${FILE_COLUMNS} FROM group_files f JOIN users u ON u.id = f.user_id
     WHERE f.group_id = $1 AND f.id = $2`, [groupId, fileId],
  );
  return rows[0];
}

export async function updateGroupFile(groupId, fileId, file) {
  const { rows } = await pool.query(
    `UPDATE group_files SET original_name = $3, storage_path = $4, mime_type = $5,
       size = $6, updated_at = NOW()
     WHERE group_id = $1 AND id = $2 RETURNING id`,
    [groupId, fileId, file.originalName, file.storagePath, file.mimeType, file.size],
  );
  return rows[0] ? findGroupFile(groupId, rows[0].id) : null;
}

export async function deleteGroupFile(groupId, fileId) {
  const { rows } = await pool.query(
    "DELETE FROM group_files WHERE group_id = $1 AND id = $2 RETURNING storage_path",
    [groupId, fileId],
  );
  return rows[0];
}

const NOTE_COLUMNS = `n.id, n.group_id AS "groupId", n.user_id AS "userId",
  n.body, n.created_at AS "createdAt", n.updated_at AS "updatedAt", u.name AS "userName"`;

export async function listGroupNotes(groupId) {
  const { rows } = await pool.query(
    `SELECT ${NOTE_COLUMNS} FROM group_notes n JOIN users u ON u.id = n.user_id
     WHERE n.group_id = $1 ORDER BY n.created_at DESC`, [groupId],
  );
  return rows;
}

export async function createGroupNote(groupId, userId, body) {
  const { rows } = await pool.query(
    `INSERT INTO group_notes (group_id, user_id, body) VALUES ($1, $2, $3) RETURNING id`,
    [groupId, userId, body],
  );
  return findGroupNote(groupId, rows[0].id);
}

export async function findGroupNote(groupId, noteId) {
  const { rows } = await pool.query(
    `SELECT ${NOTE_COLUMNS} FROM group_notes n JOIN users u ON u.id = n.user_id
     WHERE n.group_id = $1 AND n.id = $2`, [groupId, noteId],
  );
  return rows[0];
}

export async function updateGroupNote(groupId, noteId, body) {
  const { rows } = await pool.query(
    `UPDATE group_notes SET body = $3, updated_at = NOW()
     WHERE group_id = $1 AND id = $2 RETURNING id`, [groupId, noteId, body],
  );
  return rows[0] ? findGroupNote(groupId, rows[0].id) : null;
}

export async function deleteGroupNote(groupId, noteId) {
  const { rows } = await pool.query(
    "DELETE FROM group_notes WHERE group_id = $1 AND id = $2 RETURNING id", [groupId, noteId],
  );
  return rows[0];
}

export async function listUserGroups(userId) {
  const { rows } = await pool.query(
    `SELECT g.code, g.name, g.description,
            (SELECT COUNT(*)::int FROM group_members x WHERE x.group_id = g.id) AS "memberCount"
     FROM chat_groups g JOIN group_members m ON m.group_id = g.id
     WHERE m.user_id = $1 ORDER BY m.joined_at DESC`,
    [userId],
  );
  return rows;
}

export async function listAllGroups() {
  const { rows } = await pool.query(`SELECT g.id, g.code, g.name, g.created_at AS "createdAt", COUNT(DISTINCT m.user_id)::int AS members, MAX(msg.created_at) AS "lastActive" FROM chat_groups g LEFT JOIN group_members m ON m.group_id = g.id LEFT JOIN messages msg ON msg.group_id = g.id GROUP BY g.id ORDER BY g.created_at DESC`);
  return rows;
}

export async function countMembers(groupId) {
  const { rows } = await pool.query(
    "SELECT COUNT(*)::int AS total FROM group_members WHERE group_id = $1",
    [groupId],
  );
  return rows[0].total;
}

const MESSAGE_COLUMNS = `m.id, m.body AS text, m.created_at AS "createdAt",
  m.user_id AS "userId", u.name, m.attachment_id AS "attachmentId",
  m.attachment_name AS "attachmentName", m.attachment_mime AS "attachmentMime",
  m.attachment_size AS "attachmentSize"`;

export async function recentMessages(groupId) {
  const { rows } = await pool.query(
    `SELECT ${MESSAGE_COLUMNS} FROM messages m JOIN users u ON u.id = m.user_id
     WHERE m.group_id = $1 ORDER BY m.id DESC LIMIT 100`,
    [groupId],
  );
  return rows.reverse();
}

export async function saveMessage(groupId, userId, text, attachment = null) {
  const { rows } = await pool.query(
    `WITH m AS (
       INSERT INTO messages (group_id, user_id, body, attachment_id, attachment_name, attachment_path, attachment_mime, attachment_size)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *
     )
     SELECT ${MESSAGE_COLUMNS} FROM m JOIN users u ON u.id = m.user_id`,
    [groupId, userId, text, attachment?.id ?? null, attachment?.originalName ?? null,
      attachment?.storagePath ?? null, attachment?.mimeType ?? null, attachment?.size ?? null],
  );
  return rows[0];
}

export async function loadBoard(groupId) {
  const { rows } = await pool.query("SELECT board FROM chat_groups WHERE id = $1", [groupId]);
  return rows[0]?.board ?? [];
}

export async function saveBoard(groupId, elements) {
  await pool.query("UPDATE chat_groups SET board = $2 WHERE id = $1", [
    groupId,
    JSON.stringify(elements),
  ]);
}
