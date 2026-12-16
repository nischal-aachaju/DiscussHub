import {Router} from "express"
import {
    getNotesData,
    createNoteData,
    updateNoteData,
    deleteNoteData,
} from "../controllers/toDoListController.js";
import { authorize, protect } from "../middleware/authMiddleware.js";

const router =Router();


router.get("/", getNotesData);
router.post("/create",protect,authorize("admin"), createNoteData);
router.put("/update/:id",protect,authorize("admin"), updateNoteData);
router.delete("/delete/:id",protect,authorize("admin"), deleteNoteData);

export default router;