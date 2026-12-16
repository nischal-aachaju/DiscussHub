import { api } from "./client";
export function getNote(search = "") {
  const query = search ? `?search=${encodeURIComponent(search)}` : "";
  return api(`/notes/${query}`);
}
export function getAllNotes(){
  return api("/notes")
}
export function createNote(note) {
  return api("/notes/create", { method: "POST",body:note });
}

export function updateNote(id, data) {
  return api(`/notes/update/${id}`, { method: "PUT", body: data });
}

export function deleteNote(id){
    return api(`/notes/delete/${id}`,{method: "DELETE"})
}
