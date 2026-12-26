import { Mic, MicOff } from "lucide-react";
import Avatar from "../ui/Avatar";

export default function MemberList({ members = [], self, peers = {}, onHostAction }) {
  const live = new Map(Object.values(peers).map((peer) => [peer.userId, peer]));
  return <section className="mt-6">
    <h2 className="mb-2 text-xs font-semibold uppercase tracking-wider text-content-muted">Members · {members.length}</h2>
    <ul className="space-y-2">
      {members.map((member) => {
        const peer = live.get(member.id) ?? (self?.userId === member.id ? self : null);
        return <li key={member.id} className="flex items-center gap-2 rounded-lg px-2 py-2 text-sm">
          <Avatar user={member} size="sm" />
          <span className="min-w-0 flex-1 truncate">{member.name}{self?.userId === member.id ? " (you)" : ""}</span>
          {peer && (peer.muted ? <MicOff size={14} className="text-content-muted" /> : <Mic size={14} className="text-success-fg" />)}
          {self?.role === "host" && member.id !== self.userId && <div className="flex gap-1">
            {peer && <button type="button" onClick={() => onHostAction("mute", member.id, !peer.muted)} className="rounded px-2 py-1 text-xs text-content-secondary hover:bg-subtle">{peer.muted ? "Unmute" : "Mute"}</button>}
            <button type="button" onClick={() => onHostAction("kick", member.id)} className="rounded px-2 py-1 text-xs text-danger-fg hover:bg-subtle">Kick</button>
          </div>}
        </li>;
      })}
    </ul>
  </section>;
}
