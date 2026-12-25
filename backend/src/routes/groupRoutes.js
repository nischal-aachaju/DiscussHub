import { Router } from "express";
import { create, join, mine, invite, details } from "../controllers/groupController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = Router();
router.use(protect);

router.get("/", mine);
router.post("/", create);
router.post("/join", join);
router.get("/invite/:code", invite);
router.get("/:code", details);

export default router;
