import { Router } from "express";
import { create, join, mine, all, invite, details } from "../controllers/groupController.js";
import { protect, requireAdmin, requireProfilePicture } from "../middleware/authMiddleware.js";
import { download, groupFileUpload, list as listFiles, remove as removeFile, replace, upload } from "../controllers/fileController.js";
import { create as createNote, list as listNotes, remove as removeNote, update as updateNote } from "../controllers/noteController.js";

const router = Router();
router.use(protect);

router.get("/", mine);
router.get("/admin/all", requireAdmin, all);
router.post("/", requireProfilePicture, create);
router.post("/join", requireProfilePicture, join);
router.get("/:code/files", listFiles);
router.post("/:code/files", groupFileUpload, upload);
router.put("/:code/files/:fileId", groupFileUpload, replace);
router.delete("/:code/files/:fileId", removeFile);
router.get("/:code/files/:fileId/download", download);
router.get("/:code/notes", listNotes);
router.post("/:code/notes", createNote);
router.put("/:code/notes/:noteId", updateNote);
router.delete("/:code/notes/:noteId", removeNote);
router.get("/invite/:code", invite);
router.get("/:code", details);

export default router;
