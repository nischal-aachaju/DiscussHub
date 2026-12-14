import {Router} from "express"
import {
    getNotesData,
    createNoteData,
    updateNoteData,
    deleteNoteData,
} from "../controllers/toDoListController.js";
const router =Router();


router.get("/", getNotesData);
router.post("/create", createNoteData);
router.put("/update/:id", updateNoteData);
router.post("/delete/:id", deleteNoteData);

export default router;