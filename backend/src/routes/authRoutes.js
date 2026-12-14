import { Router } from "express";
import { register,login,me,logout } from "../controllers/authController.js";
import { protect, requireAdmin } from "../middleware/authMiddleware.js";
const router = Router();

router.post("/register", register);
router.post("/login",login);
router.post("/logout",logout);
router.get("/me", protect, me);
router.get("/admin", protect, requireAdmin, me);

export default router;
