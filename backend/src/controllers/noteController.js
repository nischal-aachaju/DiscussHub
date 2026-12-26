import { AppError } from "../utils/AppError.js";
import * as Group from "../models/groupModel.js";

const cleanCode = (value) => String(value ?? "").trim().toUpperCase();

async function memberGroup(req) {
  const group = await Group.findMemberGroup(cleanCode(req.params.code), req.user.id);
  if (!group) throw new AppError("You are not a member of this group", 403);
  return group;
}

const publicNote = (note, userId) => ({
  id: note.id,
  body: note.body,
  createdAt: note.createdAt,
  updatedAt: note.updatedAt,
  writtenBy: note.userName,
  writtenByMe: note.userId === userId,
});

function noteBody(value) {
  const body = String(value ?? "").trim();
  if (!body) throw new AppError("Write a note first", 400);
  if (body.length > 2000) throw new AppError("Notes must be 2000 characters or less", 400);
  return body;
}

export async function list(req, res) {
  const group = await memberGroup(req);
  const notes = await Group.listGroupNotes(group.id);
  res.json({ notes: notes.map((note) => publicNote(note, req.user.id)) });
}

export async function create(req, res) {
  const group = await memberGroup(req);
  const note = await Group.createGroupNote(group.id, req.user.id, noteBody(req.body?.body));
  res.status(201).json({ note: publicNote(note, req.user.id) });
}

export async function update(req, res) {
  const group = await memberGroup(req);
  const note = await Group.findGroupNote(group.id, Number(req.params.noteId));
  if (!note) throw new AppError("Note not found", 404);
  if (note.userId !== req.user.id) throw new AppError("You can only update your own notes", 403);
  const saved = await Group.updateGroupNote(group.id, note.id, noteBody(req.body?.body));
  res.json({ note: publicNote(saved, req.user.id) });
}

export async function remove(req, res) {
  const group = await memberGroup(req);
  const note = await Group.findGroupNote(group.id, Number(req.params.noteId));
  if (!note) throw new AppError("Note not found", 404);
  if (note.userId !== req.user.id) throw new AppError("You can only delete your own notes", 403);
  await Group.deleteGroupNote(group.id, note.id);
  res.json({ message: "Note deleted" });
}
