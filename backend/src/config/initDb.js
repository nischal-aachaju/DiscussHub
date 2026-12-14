import { ensureDatabase, testConnection } from "./db.js";
import { createUsersTable } from "../models/userModel.js";
import { createNotesTable } from "../models/toDoListModel.js";
export async function initDb() {
await ensureDatabase();
await testConnection();
await createUsersTable();
await createNotesTable();
}