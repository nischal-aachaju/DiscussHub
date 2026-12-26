import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import multer from "multer";
import { AppError } from "../utils/AppError.js";
import * as Group from "../models/groupModel.js";
import { UPLOAD_ROOT } from "../routes/profileRoutes.js";

export const GROUP_FILE_DIR = path.join(UPLOAD_ROOT, "group-files");
fs.mkdirSync(GROUP_FILE_DIR, { recursive: true });
export const MAX_GROUP_FILE_SIZE = 10 * 1024 * 1024;

export const groupFileUpload = multer({
  storage: multer.diskStorage({
    destination: GROUP_FILE_DIR,
    filename: (req, file, cb) => cb(null, `${crypto.randomUUID()}${path.extname(file.originalname).toLowerCase()}`),
  }),
  limits: { fileSize: MAX_GROUP_FILE_SIZE, files: 1 },
}).single("file");

const cleanCode = (value) => String(value ?? "").trim().toUpperCase();
const publicFile = (file, code, userId) => ({
  id: file.id,
  name: file.originalName,
  mimeType: file.mimeType,
  size: file.size,
  createdAt: file.createdAt,
  updatedAt: file.updatedAt,
  uploadedBy: file.userName,
  uploadedByMe: file.userId === userId,
  downloadUrl: `/groups/${encodeURIComponent(code)}/files/${file.id}/download`,
});

async function memberGroup(req) {
  const group = await Group.findMemberGroup(cleanCode(req.params.code), req.user.id);
  if (!group) throw new AppError("You are not a member of this group", 403);
  return group;
}

async function removeStoredFile(storagePath) {
  if (!storagePath) return;
  const fullPath = path.resolve(UPLOAD_ROOT, storagePath);
  if (!fullPath.startsWith(`${path.resolve(UPLOAD_ROOT)}${path.sep}`)) return;
  await fs.promises.unlink(fullPath).catch(() => {});
}

function requireUpload(req) {
  if (!req.file) throw new AppError("Choose a file to upload", 400);
  return {
    originalName: path.basename(req.file.originalname).slice(0, 255),
    storagePath: `group-files/${req.file.filename}`,
    mimeType: req.file.mimetype || "application/octet-stream",
    size: req.file.size,
  };
}

export async function list(req, res) {
  const group = await memberGroup(req);
  const files = await Group.listGroupFiles(group.id);
  res.json({ files: files.map((file) => publicFile(file, group.code, req.user.id)) });
}

export async function upload(req, res) {
  const group = await memberGroup(req);
  const file = requireUpload(req);
  try {
    const saved = await Group.createGroupFile(group.id, req.user.id, file);
    res.status(201).json({ file: publicFile(saved, group.code, req.user.id) });
  } catch (error) {
    await removeStoredFile(file.storagePath);
    throw error;
  }
}

export async function replace(req, res) {
  const group = await memberGroup(req);
  const current = await Group.findGroupFile(group.id, Number(req.params.fileId));
  if (!current) throw new AppError("File not found", 404);
  if (current.userId !== req.user.id) throw new AppError("You can only update your own files", 403);
  const file = requireUpload(req);
  try {
    const saved = await Group.updateGroupFile(group.id, current.id, file);
    await removeStoredFile(current.storagePath);
    res.json({ file: publicFile(saved, group.code, req.user.id) });
  } catch (error) {
    await removeStoredFile(file.storagePath);
    throw error;
  }
}

export async function remove(req, res) {
  const group = await memberGroup(req);
  const current = await Group.findGroupFile(group.id, Number(req.params.fileId));
  if (!current) throw new AppError("File not found", 404);
  if (current.userId !== req.user.id) throw new AppError("You can only delete your own files", 403);
  await Group.deleteGroupFile(group.id, current.id);
  await removeStoredFile(current.storagePath);
  res.json({ message: "File deleted" });
}

export async function download(req, res) {
  const group = await memberGroup(req);
  const file = await Group.findGroupFile(group.id, Number(req.params.fileId));
  if (!file) throw new AppError("File not found", 404);
  const fullPath = path.resolve(UPLOAD_ROOT, file.storagePath);
  if (!fullPath.startsWith(`${path.resolve(UPLOAD_ROOT)}${path.sep}`)) throw new AppError("File not found", 404);
  res.download(fullPath, file.originalName);
}
