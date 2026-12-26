import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, FileText, Pencil, Plus, Trash2 } from "lucide-react";
import Alert from "../components/ui/Alert";
import Button from "../components/ui/Button";
import { deleteGroupFile, getGroup, getGroupFiles, replaceGroupFile, uploadGroupFile } from "../api/groups";

const apiRoot = (import.meta.env.VITE_API_URL || "").replace(/\/api\/?$/, "");
const sizeLabel = (size) => size < 1024 * 1024 ? `${Math.max(1, Math.round(size / 1024))} KB` : `${(size / (1024 * 1024)).toFixed(1)} MB`;

export default function GroupFiles() {
  const { code = "" } = useParams();
  const [group, setGroup] = useState(null);
  const [files, setFiles] = useState([]);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const uploadRef = useRef(null);
  const replaceRef = useRef(null);
  const [replaceId, setReplaceId] = useState(null);

  async function refresh() {
    const [details, listing] = await Promise.all([getGroup(code), getGroupFiles(code)]);
    setGroup(details.group);
    setFiles(listing.files);
  }
  useEffect(() => { refresh().catch((failure) => setError(failure.message)); }, [code]);

  async function onUpload(event) {
    const file = event.target.files?.[0]; event.target.value = "";
    if (!file) return;
    setBusy(true); setError("");
    try { await uploadGroupFile(code, file); await refresh(); }
    catch (failure) { setError(failure.message); }
    finally { setBusy(false); }
  }
  async function onReplace(event) {
    const file = event.target.files?.[0]; event.target.value = "";
    if (!file || !replaceId) return;
    setBusy(true); setError("");
    try { await replaceGroupFile(code, replaceId, file); await refresh(); }
    catch (failure) { setError(failure.message); }
    finally { setReplaceId(null); setBusy(false); }
  }
  async function onDelete(fileId) {
    setBusy(true); setError("");
    try { await deleteGroupFile(code, fileId); setFiles((current) => current.filter((file) => file.id !== fileId)); }
    catch (failure) { setError(failure.message); }
    finally { setBusy(false); }
  }

  const mine = files.filter((file) => file.uploadedByMe);
  const others = files.filter((file) => !file.uploadedByMe);
  const section = (title, items, owned) => <section className="rounded-xl border border-line bg-surface p-4 sm:p-5"><h2 className="font-semibold">{title} <span className="text-xs text-content-muted">({items.length})</span></h2>{items.length ? <ul className="mt-3 divide-y divide-line">{items.map((file) => <li key={file.id} className="flex flex-wrap items-center gap-3 py-3"><FileText size={18} className="shrink-0 text-primary-fg" /><div className="min-w-0 flex-1"><a href={`${apiRoot}/api${file.downloadUrl}`} download className="block truncate text-sm font-medium text-primary-fg hover:underline">{file.name}</a><p className="text-xs text-content-muted">{owned ? "You" : file.uploadedBy} · {sizeLabel(file.size)} · {new Date(file.createdAt).toLocaleDateString()}</p></div>{owned && <div className="flex gap-1"><button type="button" disabled={busy} onClick={() => { setReplaceId(file.id); replaceRef.current?.click(); }} className="rounded p-2 text-content-secondary hover:bg-subtle" aria-label={`Replace ${file.name}`}><Pencil size={15} /></button><button type="button" disabled={busy} onClick={() => onDelete(file.id)} className="rounded p-2 text-danger-fg hover:bg-danger-bg" aria-label={`Delete ${file.name}`}><Trash2 size={15} /></button></div>}</li>)}</ul> : <p className="mt-3 text-sm text-content-muted">No files here yet.</p>}</section>;

  return <div className="min-h-[calc(100dvh-4rem)] bg-page px-4 py-8 text-content sm:px-8"><div className="mx-auto max-w-5xl">
    <Link to="/dashboard" className="inline-flex items-center gap-2 text-sm text-primary-fg"><ArrowLeft size={16} /> Back to dashboard</Link>
    <div className="mt-5 flex flex-wrap items-end justify-between gap-3"><div><p className="text-xs uppercase tracking-wide text-content-muted">Shared group folder</p><h1 className="text-2xl font-bold">{group?.name || "Loading folder..."}</h1><p className="mt-1 text-sm text-content-secondary">Files shared with this group.</p></div><Button disabled={busy} onClick={() => uploadRef.current?.click()}><Plus size={16} /> Add file</Button></div>
    <input ref={uploadRef} type="file" className="hidden" onChange={onUpload} aria-label="Choose a file to add" /><input ref={replaceRef} type="file" className="hidden" onChange={onReplace} aria-label="Choose replacement file" />
    <div className="mt-3"><Alert>{error}</Alert></div><p className="mt-2 text-xs text-content-muted">Files up to 10 MB. Common document, spreadsheet, image, presentation, text and archive formats are supported.</p>
    <div className="mt-6 grid gap-4 lg:grid-cols-2">{section("Uploaded by me", mine, true)}{section("Uploaded by other members", others, false)}</div>
  </div></div>;
}
