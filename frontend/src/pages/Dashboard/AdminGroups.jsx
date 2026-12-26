import { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import Alert from "../../components/ui/Alert";
import { getAdminGroups } from "../../api/groups";

const formatDate = (value) => value ? new Date(value).toLocaleDateString() : "—";
const timeAgo = (value) => {
  if (!value) return "No activity yet";
  const minutes = Math.max(1, Math.round((Date.now() - new Date(value).getTime()) / 60000));
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.round(minutes / 60);
  return hours < 24 ? `${hours} hr ago` : `${Math.round(hours / 24)} days ago`;
};

export default function AdminGroups() {
  const [groups, setGroups] = useState([]);
  const [stats, setStats] = useState({ totalGroups: 0, totalMembers: 0 });
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getAdminGroups().then((data) => { setGroups(data.groups); setStats(data.stats); })
      .catch((err) => setError(err.message)).finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => groups.filter((group) => `${group.name} ${group.code}`.toLowerCase().includes(query.toLowerCase())), [groups, query]);

  return <div className="min-h-[calc(100dvh-4rem)] bg-page px-4 py-8 text-content sm:px-8 sm:py-12 lg:px-16"><div className="mx-auto w-full max-w-6xl">
    <h1 className="text-2xl font-bold sm:text-3xl">Group management</h1>
    <p className="mt-1 text-sm text-content-secondary">Live groups and membership from Discuss Hub.</p>
    <Alert>{error}</Alert>
    <div className="mt-8 grid gap-4 sm:grid-cols-2"><div className="rounded-xl border border-line bg-surface p-5"><p className="text-xs uppercase text-content-muted">Total groups</p><p className="mt-2 text-3xl font-bold">{stats.totalGroups}</p></div><div className="rounded-xl border border-line bg-surface p-5"><p className="text-xs uppercase text-content-muted">Total members</p><p className="mt-2 text-3xl font-bold">{stats.totalMembers}</p></div></div>
    <div className="mt-8 flex items-center justify-between gap-3"><h2 className="text-lg font-semibold">All groups</h2><div className="relative w-full max-w-xs"><Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-content-muted" /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search groups" className="h-10 w-full rounded-lg border border-line bg-surface pl-9 pr-3 text-sm" /></div></div>
    <div className="mt-4 overflow-x-auto rounded-xl border border-line bg-surface">{loading ? <p className="p-6 text-sm text-content-muted">Loading groups...</p> : <table className="w-full min-w-[700px] text-left text-sm"><thead className="bg-subtle text-xs uppercase text-content-muted"><tr><th className="px-5 py-3">Group</th><th className="px-5 py-3">Members</th><th className="px-5 py-3">Created</th><th className="px-5 py-3">Last active</th><th className="px-5 py-3">Status</th></tr></thead><tbody className="divide-y divide-line">{filtered.map((group) => <tr key={group.id}><td className="px-5 py-3"><p className="font-semibold">{group.name}</p><p className="text-xs text-content-muted">{group.code}</p></td><td className="px-5 py-3 font-semibold">{group.members}</td><td className="px-5 py-3 text-content-secondary">{formatDate(group.createdAt)}</td><td className="px-5 py-3 text-content-secondary">{timeAgo(group.lastActive)}</td><td className="px-5 py-3"><span className="rounded-full bg-success-bg px-3 py-1 text-xs text-success-fg">{group.lastActive ? "Active" : "Inactive"}</span></td></tr>)}</tbody></table>}{!loading && !filtered.length && <p className="p-6 text-sm text-content-muted">No groups found.</p>}</div>
  </div></div>;
}
