import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Pencil, Plus, Trash2, X } from "lucide-react";
import Alert from "../components/ui/Alert";
import Button from "../components/ui/Button";
import { createGroupNote, deleteGroupNote, getGroup, getGroupNotes, updateGroupNote } from "../api/groups";

const stamp = (value) => new Date(value).toLocaleString([], {
  year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit",
});

export default function GroupNotes({ embedded = false, onClose }) {
  const { code = "" } = useParams();
  const [group, setGroup] = useState(null);
  const [notes, setNotes] = useState([]);
  const [body, setBody] = useState("");
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function refresh() {
    const [details, listing] = await Promise.all([getGroup(code), getGroupNotes(code)]);
    setGroup(details.group);
    setNotes(listing.notes);
  }

  useEffect(() => { refresh().catch((failure) => setError(failure.message)); }, [code]);

  async function save(event) {
    event.preventDefault();
    const value = body.trim();
    if (!value) { setError("Write a note first"); return; }
    setBusy(true); setError("");
    try {
      if (editing) {
        const { note } = await updateGroupNote(code, editing, value);
        setNotes((current) => current.map((item) => item.id === note.id ? note : item));
      } else {
        const { note } = await createGroupNote(code, value);
        setNotes((current) => [note, ...current]);
      }
      setBody(""); setEditing(null);
    } catch (failure) { setError(failure.message); }
    finally { setBusy(false); }
  }

  function startEdit(note) {
    setEditing(note.id); setBody(note.body); setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function remove(noteId) {
    setBusy(true); setError("");
    try {
      await deleteGroupNote(code, noteId);
      setNotes((current) => current.filter((note) => note.id !== noteId));
    } catch (failure) { setError(failure.message); }
    finally { setBusy(false); }
  }

  return <div className={`${embedded ? "h-full overflow-y-auto" : "min-h-[calc(100dvh-4rem)]"} bg-page px-4 py-8 text-content sm:px-8`}><div className="mx-auto max-w-4xl">
    {embedded ? <button type="button" onClick={onClose} className="inline-flex items-center gap-2 text-sm text-primary-fg"><ArrowLeft size={16} /> Back to room</button> : <Link to={`/room/${encodeURIComponent(code)}`} className="inline-flex items-center gap-2 text-sm text-primary-fg"><ArrowLeft size={16} /> Back to room</Link>}
    <div className="mt-5"><p className="text-xs uppercase tracking-wide text-content-muted">Group reminders</p><h1 className="text-2xl font-bold">{group?.name || "Loading group..."} · Remind me</h1><p className="mt-1 text-sm text-content-secondary">Notes are shared with everyone in this group.</p></div>
    <div className="mt-3"><Alert>{error}</Alert></div>
    <form onSubmit={save} className="mt-5 rounded-xl border border-line bg-surface p-4 sm:p-5">
      <label htmlFor="group-note" className="mb-2 block text-sm font-semibold">{editing ? "Edit your note" : "Add a reminder"}</label>
      <textarea id="group-note" value={body} onChange={(event) => setBody(event.target.value)} maxLength={2000} rows={4} disabled={busy} placeholder="Write a reminder for your group..." className="w-full resize-y rounded-lg border border-line bg-page px-3 py-2 text-sm outline-none focus:border-primary disabled:opacity-60" />
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3"><span className="text-xs text-content-muted">{body.length}/2000</span><div className="flex gap-2">{editing && <Button type="button" variant="outline" disabled={busy} onClick={() => { setEditing(null); setBody(""); setError(""); }}><X size={15} /> Cancel</Button>}<Button type="submit" disabled={busy || !body.trim()}>{editing ? "Save changes" : <><Plus size={16} /> Add note</>}</Button></div></div>
    </form>
    <section className="mt-6 rounded-xl border border-line bg-surface p-4 sm:p-5"><h2 className="font-semibold">Group notes <span className="text-xs text-content-muted">({notes.length})</span></h2>
      {notes.length ? <ul className="mt-3 divide-y divide-line">{notes.map((note) => <li key={note.id} className="py-4 first:pt-1"><div className="flex items-start gap-3"><div className="min-w-0 flex-1"><p className="whitespace-pre-wrap break-words text-sm">{note.body}</p><p className="mt-2 text-xs text-content-muted">Written by <span className="font-medium text-content-secondary">{note.writtenByMe ? "You" : note.writtenBy}</span> · <time dateTime={note.createdAt}>{stamp(note.createdAt)}</time>{note.updatedAt !== note.createdAt && " · edited"}</p></div>{note.writtenByMe && <div className="flex shrink-0 gap-1"><button type="button" disabled={busy} onClick={() => startEdit(note)} className="rounded p-2 text-content-secondary hover:bg-subtle" aria-label="Edit note"><Pencil size={15} /></button><button type="button" disabled={busy} onClick={() => remove(note.id)} className="rounded p-2 text-danger-fg hover:bg-danger-bg" aria-label="Delete note"><Trash2 size={15} /></button></div>}</div></li>)}</ul> : <p className="mt-3 text-sm text-content-muted">No notes yet. Add the first reminder for your group.</p>}
    </section>
  </div></div>;
}
