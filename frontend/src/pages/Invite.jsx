import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getGroupInvite, joinGroup } from "../api/groups";
import Alert from "../components/ui/Alert";
import Button from "../components/ui/Button";

export default function Invite() {
  const { code = "" } = useParams();
  const navigate = useNavigate();
  const [invite, setInvite] = useState(null);
  const [error, setError] = useState("");
  const [joining, setJoining] = useState(false);
  useEffect(() => {
    let active = true;
    getGroupInvite(code).then((data) => { if (active) setInvite(data); })
      .catch((failure) => { if (active) setError(failure.message); });
    return () => { active = false; };
  }, [code]);
  async function enter() {
    setJoining(true);
    try {
      if (!invite.isMember) await joinGroup(invite.group.code);
      navigate(`/room/${invite.group.code}`, { state: { autoJoin: true } });
    } catch (failure) { setError(failure.message); setJoining(false); }
  }
  return <div className="flex min-h-[70dvh] items-center justify-center p-6"><section className="w-full max-w-md rounded-2xl border border-line bg-surface p-8">
    <p className="text-xs font-semibold uppercase tracking-wider text-content-muted">Discuss Hub invite</p>
    {error ? <div className="mt-4"><Alert>{error}</Alert><Link className="mt-4 inline-block text-sm text-primary" to="/dashboard">Go to dashboard</Link></div> : !invite ? <p className="mt-4 text-sm text-content-muted">Loading invite…</p> : <>
      <h1 className="mt-2 text-2xl font-bold">{invite.group.name}</h1>
      <p className="mt-2 text-sm text-content-secondary">{invite.group.description || "Join this group to talk, chat, and use its shared board."}</p>
      <p className="mt-4 text-sm text-content-muted">{invite.group.memberCount} members · {invite.group.code}</p>
      <Button className="mt-6 w-full" onClick={enter} disabled={joining}>{joining ? "Opening group…" : invite.isMember ? "Open group" : "Join group"}</Button>
    </>}
  </section></div>;
}
