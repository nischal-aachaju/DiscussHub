import { useEffect, useRef, useState } from "react";
import { Plus, Send } from "lucide-react";
import { uploadGroupFile } from "../../api/groups";

export default function ChatPanel({ code, messages = [], onSend, disabled, memberCount }) {
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const listRef = useRef(null);
  const fileInputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  useEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTo({ top: list.scrollHeight });
  }, [messages]);
  async function submit(event) {
    event.preventDefault();
    const value = text.trim();
    if (!value || disabled) return;
    const result = await onSend(value);
    if (result?.error) setError(result.error);
    else { setText(""); setError(""); }
  }
  async function chooseFile(event) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file || disabled) return;
    setUploading(true);
    setError("");
    try {
      const { file: uploaded } = await uploadGroupFile(code, file);
      const result = await onSend({ text: "", attachmentId: uploaded.id });
      if (result?.error) setError(result.error);
    } catch (failure) {
      setError(failure.message);
    } finally {
      setUploading(false);
    }
  }
  return <div className="flex min-h-0 flex-1 flex-col">
    <div className="border-b border-line p-4"><h2 className="font-semibold">Group chat</h2><p className="text-xs text-content-muted">{memberCount} members</p></div>
    <div ref={listRef} className="min-h-0 flex-1 space-y-3 overflow-y-auto p-4">
      {messages.map((message) => <article key={message.id} className="text-sm"><p className="font-semibold">{message.name}<time className="ml-2 text-[10px] font-normal text-content-muted">{new Date(message.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</time></p>{message.text && <p className="break-words text-content-secondary">{message.text}</p>}{message.attachmentId && <a className="mt-1 block break-all rounded border border-line p-2 text-primary-fg hover:underline" href={`${(import.meta.env.VITE_API_URL || "").replace(/\/api\/?$/, "")}/api${message.attachmentPath || `/groups/${encodeURIComponent(code)}/files/${message.attachmentId}/download`}`} download>{message.attachmentName || "Download file"}</a>}</article>)}
      {!messages.length && <p className="text-sm text-content-muted">No messages yet. Start the conversation.</p>}
    </div>
    <form onSubmit={submit} className="border-t border-line p-3">
      {error && <p role="alert" className="mb-2 text-xs text-danger-fg">{error}</p>}
      <div className="flex gap-2">
        <input ref={fileInputRef} type="file" className="hidden" aria-label="Choose a file" onChange={chooseFile} />
        <button type="button" onClick={() => fileInputRef.current?.click()} disabled={disabled || uploading} className="rounded-lg border border-line bg-page px-3 text-content-secondary hover:bg-subtle disabled:opacity-50" aria-label="Add file" title="Add file"><Plus size={18} /></button>
        <input value={text} onChange={(event) => setText(event.target.value)} maxLength={1000} disabled={disabled} placeholder={disabled ? "Join to chat" : "Write a message"} className="min-w-0 flex-1 rounded-lg border border-line bg-page px-3 py-2 text-sm outline-none focus:border-primary" />
        <button disabled={disabled || !text.trim()} className="rounded-lg bg-primary px-3 text-white disabled:opacity-50" aria-label="Send message"><Send size={16} /></button>
      </div>
    </form>
  </div>;
}
