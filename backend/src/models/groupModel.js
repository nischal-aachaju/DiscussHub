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
  for (let i = 0; i < 8; i++) code += ALPHABET[randomInt(ALPHABET.length)];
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
  m.user_id AS "userId", u.name`;

export async function recentMessages(groupId) {
  const { rows } = await pool.query(
    `SELECT ${MESSAGE_COLUMNS} FROM messages m JOIN users u ON u.id = m.user_id
     WHERE m.group_id = $1 ORDER BY m.id DESC LIMIT 100`,
    [groupId],
  );
  return rows.reverse();
}

export async function saveMessage(groupId, userId, text) {
  const { rows } = await pool.query(
    `WITH m AS (
       INSERT INTO messages (group_id, user_id, body) VALUES ($1, $2, $3) RETURNING *
     )
     SELECT ${MESSAGE_COLUMNS} FROM m JOIN users u ON u.id = m.user_id`,
    [groupId, userId, text],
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
