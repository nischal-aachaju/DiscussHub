
import { createNote,updateNote,deleteNote,getNotes } from "../models/toDoListModel.js";

export async function createNoteData(req,res) {
    const title=req.body.title.trim();
    const description=req.body.description.trim();
    const note=await createNote(title,description);
    res.status(201).json({message:"Note created",note});
}

export async function updateNoteData(req,res) {
    const title=req.body.title.trim();
    const description=req.body.description.trim();
    const note=await updateNote(req.params.id,title,description);
    res.status(200).json({message:"Note updated",note});
}

export async function deleteNoteData(req,res) {
    await deleteNote(req.params.id);
    res.status(200).json({message:"Note deleted"})
}
export async function getNotesData(req,res) {
    const data= await getNotes();
    res.status(200).json({message:"Data fetched",data});

}