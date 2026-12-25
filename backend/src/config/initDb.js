import { ensureDatabase, testConnection } from "./db.js";
import { createUsersTable } from "../models/userModel.js";
import { createGroupTables } from "../models/groupModel.js";
export async function initDb() {
  await ensureDatabase();
  await testConnection();
  await createUsersTable();
  await createGroupTables();
}
