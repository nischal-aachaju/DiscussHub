import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { LogIn, Plus } from "lucide-react";

import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import Alert from "../../components/ui/Alert";
import { createGroup, getGroups, joinGroup } from "../../api/groups";

export default function GroupChoice() {
  const [createForm, setCreateForm] = useState({ name: "", description: "" });
  const [createErrors, setCreateErrors] = useState({});
  const [groupId, setGroupId] = useState("");
  const [joinErrors, setJoinErrors] = useState({});
  const [groups, setGroups] = useState([]);
  const [pending, setPending] = useState(false);
  const [formError, setFormError] = useState("");
  const navigate = useNavigate();
  useEffect(() => { getGroups().then((data) => setGroups(data.groups)).catch((error) => setFormError(error.message)); }, []);
  const handleCreateChange = (e) => {
    const { name, value } = e.target;
    setCreateForm((prev) => ({ ...prev, [name]: value }));
    setCreateErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleCreate = (e) => {
    e.preventDefault();
    const errors = {};
    const name = createForm.name.trim();
    if (!name) errors.name = "Group name is required.";
    else if (name.length < 3) errors.name = "Group name must be at least 3 characters.";
    else if (name.length > 40) errors.name = "Group name must be 40 characters or less.";
    if (createForm.description.trim().length > 120)
      errors.description = "Description must be 120 characters or less.";
    setCreateErrors(errors);
    if (Object.keys(errors).length) return;
    setPending(true);
    createGroup({ name, description: createForm.description.trim() })
      .then(({ group }) => navigate(`/room/${group.code}`, { state: { autoJoin: true } }))
      .catch((error) => setFormError(error.message))
      .finally(() => setPending(false));
  };

  const handleJoin = (e) => {
    e.preventDefault();
    const errors = {};
    const trimmedGroupId = groupId.trim();

    if (!trimmedGroupId) errors.groupId = "Group ID is required.";
    else if (!/^GROUP-[A-Z0-9]{4,}$/i.test(trimmedGroupId)) {
      errors.groupId = "Enter a valid group ID, such as GROUP-1234.";
    }

    setJoinErrors(errors);
    if (Object.keys(errors).length) return;
    setPending(true);
    joinGroup(trimmedGroupId).then(({ group }) => navigate(`/room/${group.code}`, { state: { autoJoin: true } }))
      .catch((error) => setJoinErrors({ form: error.message }))
      .finally(() => setPending(false));
  };

  return (
    <div className="min-h-[calc(100dvh-4rem)] bg-page px-4 py-8 text-content sm:px-8 sm:py-12 lg:px-16">
      <div className="mx-auto w-full max-w-5xl">
        <h1 className="text-center text-2xl font-bold sm:text-3xl">Where do you want to go?</h1>
        <p className="mt-2 text-center text-xs text-content-secondary sm:text-sm">
          Create a new community or join one with an invite code.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:gap-8">
          <div className="rounded-2xl border border-line bg-surface p-5 shadow-sm sm:p-6">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-bg text-primary-fg">
              <Plus size={20} aria-hidden="true" />
            </span>
            <h2 className="mt-5 text-lg font-semibold">Create a group</h2>
            <p className="mt-1 text-xs text-content-secondary sm:text-sm">
              Start a private space for your team or community.
            </p>
            <form onSubmit={handleCreate} noValidate className="mt-6 space-y-4">
              <Input id="groupName" name="name" label="Group name"
                placeholder="e.g. Product Designers"
                value={createForm.name} onChange={handleCreateChange} error={createErrors.name} />
              <Input id="groupDesc" name="description" label="Short description"
                placeholder="What is this group about?"
                value={createForm.description} onChange={handleCreateChange} error={createErrors.description} />
              <Button type="submit" variant="primary" className="mt-4 w-full" disabled={pending}>{pending ? "Creating..." : "Create group"}</Button>
            </form>
            <p className="mt-4 text-center text-[11px] text-content-muted sm:text-xs">
              You can invite members after creating the group.
            </p>
          </div>

          <div className="rounded-2xl border border-line bg-surface p-5 shadow-sm sm:p-6">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-bg text-primary-fg">
              <LogIn size={20} aria-hidden="true" />
            </span>
            <h2 className="mt-5 text-lg font-semibold">Join a group</h2>
            <p className="mt-1 text-xs text-content-secondary sm:text-sm">
              Enter the group ID shared by an admin.
            </p>
            <form onSubmit={handleJoin} noValidate className="mt-6 space-y-4">
              <Input id="groupId" name="groupId" label="Group ID" placeholder="GROUP-1234"
                value={groupId}
                onChange={(e) => { setGroupId(e.target.value); setJoinErrors((prev) => ({ ...prev, groupId: "", form: "" })); }}
                error={joinErrors.groupId} />
              <Button type="submit" variant="outline" className="mt-4 w-full" disabled={pending}>{pending ? "Joining..." : "Join group"}</Button>
            </form>
            {joinErrors.form && <p role="alert" className="mt-3 text-sm text-danger-fg">{joinErrors.form}</p>}
          </div>
        </div>
        {formError && <div className="mt-4"><Alert>{formError}</Alert></div>}
        <section className="mt-8">
          <h2 className="text-lg font-semibold">Your groups</h2>
          {groups.length ? <div className="mt-3 grid gap-3 sm:grid-cols-2">{groups.map((group) => <article key={group.code} className="rounded-xl border border-line bg-surface p-4"><h3 className="font-semibold">{group.name}</h3><p className="mt-1 text-xs text-content-muted">{group.code} · {group.memberCount} members</p><div className="mt-3 flex gap-2"><Button size="sm" onClick={() => navigate(`/room/${group.code}`)}>Open group</Button><Button size="sm" variant="outline" onClick={() => navigate(`/groups/${group.code}/files`)}>Files</Button></div></article>)}</div> : <p className="mt-2 text-sm text-content-muted">You haven’t joined a group yet.</p>}
        </section>
      </div>
    </div>
  );
}
