import { Router } from "express";
import { create, join, mine, all, invite, details } from "../controllers/groupController.js";
import { protect, requireAdmin, requireProfilePicture } from "../middleware/authMiddleware.js";

const router = Router();
router.use(protect);

router.get("/", mine);
router.get("/admin/all", requireAdmin, all);
router.post("/", requireProfilePicture, create);
router.post("/join", requireProfilePicture, join);
router.get("/invite/:code", invite);
router.get("/:code", details);

export default router;
