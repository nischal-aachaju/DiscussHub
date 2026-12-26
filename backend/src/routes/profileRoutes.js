import { Router } from "express";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import multer from "multer";
import { AppError } from "../utils/AppError.js";
import { setAvatar, updateName } from "../models/userModel.js";

export const UPLOAD_ROOT = path.resolve("uploads");
const AVATAR_DIR = path.join(UPLOAD_ROOT, "avatars");
fs.mkdirSync(AVATAR_DIR, { recursive: true });

const TYPES = { "image/jpeg": ".jpg", "image/png": ".png", "image/webp": ".webp" };
const SIGNATURES = {
  ".jpg": (b) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff,
  ".png": (b) => b[0] === 0x89 && b.toString("ascii", 1, 4) === "PNG",
  ".webp": (b) => b.toString("ascii", 0, 4) === "RIFF" && b.toString("ascii", 8, 12) === "WEBP",
};

const upload = multer({
  storage: multer.diskStorage({
    destination: AVATAR_DIR,
    filename: (req, file, cb) => cb(null, crypto.randomUUID() + TYPES[file.mimetype]),
  }),
  limits: { fileSize: 2 * 1024 * 1024, files: 1 },
  fileFilter: (req, file, cb) => {
    if (!TYPES[file.mimetype]) return cb(new AppError("Choose a JPG, PNG or WebP image", 400));
    cb(null, true);
  },
}).single("avatar");

async function removeFile(relativePath) {
  if (!relativePath) return;
  const fullPath = path.join(UPLOAD_ROOT, relativePath);
  if (!fullPath.startsWith(UPLOAD_ROOT + path.sep)) return;
  await fs.promises.unlink(fullPath).catch(() => {});
}

async function checkSignature(file) {
  const buffer = Buffer.alloc(12);
  const handle = await fs.promises.open(file.path, "r");
  try {
    await handle.read(buffer, 0, 12, 0);
  } finally {
    await handle.close();
  }
  return SIGNATURES[path.extname(file.filename)]?.(buffer);
}

const router = Router();

router.put("/", async (req, res) => {
  const name = typeof req.body?.name === "string" ? req.body.name.trim() : "";
  if (name.length < 2 || name.length > 100) {
    throw new AppError("Name must be 2 to 100 characters", 400);
  }
  const user = await updateName(req.user.id, name);
  res.json({ message: "Name updated", user });
});

router.put("/avatar", upload, async (req, res) => {
  if (!req.file) throw new AppError("Choose an image to upload", 400);
  const newPath = `avatars/${req.file.filename}`;
  let user;
  try {
    if (!(await checkSignature(req.file))) {
      throw new AppError("File content does not match its type", 400);
    }
    user = await setAvatar(req.user.id, newPath);
  } catch (error) {
    await removeFile(newPath);
    throw error;
  }
  await removeFile(req.user.avatar_path);
  res.json({ message: "Profile picture updated", user });
});

router.delete("/avatar", async (req, res) => {
  if (req.user.role !== "admin") {
    throw new AppError("Regular users must keep a profile picture", 403);
  }
  const user = await setAvatar(req.user.id, null);
  await removeFile(req.user.avatar_path);
  res.json({ message: "Profile picture removed", user });
});

export default router;
