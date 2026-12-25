import { Mic, MicOff } from "lucide-react";

export default function MemberList({ members = [], self, peers = {} }) {
  const live = new Map(Object.values(peers).map((peer) => [peer.userId, peer]));
  return <section className="mt-6">
    <h2 className="mb-2 text-xs font-semibold uppercase tracking-wider text-content-muted">Members · {members.length}</h2>
    <ul className="space-y-2">
      {members.map((member) => {
        const peer = live.get(member.id) ?? (self?.userId === member.id ? self : null);
        return <li key={member.id} className="flex items-center gap-2 rounded-lg px-2 py-2 text-sm">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-bg text-xs font-semibold text-primary-fg">{member.name?.slice(0, 1).toUpperCase()}</span>
          <span className="min-w-0 flex-1 truncate">{member.name}{self?.userId === member.id ? " (you)" : ""}</span>
          {peer && (peer.muted ? <MicOff size={14} className="text-content-muted" /> : <Mic size={14} className="text-success-fg" />)}
        </li>;
      })}
    </ul>
  </section>;
}
