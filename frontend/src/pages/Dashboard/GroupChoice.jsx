import { useEffect, useState } from "react";

import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import { getAllNotes } from '../../api/notes'   // adjust the path
import NotesCard from "../../components/Notes/NotesCard";

export default function GroupChoice() {
  const [createForm, setCreateForm] = useState({ name: "", description: "" });
  const [createErrors, setCreateErrors] = useState({});
  const [groupId, setGroupId] = useState("");
  const [joinError, setJoinError] = useState("");
  const [notes, setNotes] = useState([])
  const [notesLoading, setNotesLoading] = useState(true)

  useEffect(() => {
    async function fetchNotes() {
      try {
        const data = await getAllNotes()
        setNotes(Array.isArray(data) ? data : data?.data ?? data?.notes ?? [])
      } catch (err) {
        console.error(err)
      } finally {
        setNotesLoading(false)
      }
    }
    fetchNotes()
  }, [])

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
    // TODO: create group API
  };

  const handleJoin = (e) => {
    e.preventDefault();
    const v = groupId.trim();
    let message = "";
    if (!v) message = "Group ID is required.";
    else if (/\s/.test(v)) message = "Group ID cannot contain spaces.";
    else if (v.length < 4) message = "Group ID is too short.";
    setJoinError(message);
    if (message) return;
    // TODO: join group API
  };

  return (
    <div className="min-h-[calc(100dvh-4rem)] bg-primary-background px-4 py-8 text-white sm:px-8 sm:py-12 lg:px-16">
      <div className="mx-auto w-full max-w-5xl">
        <h1 className="text-2xl font-bold sm:text-3xl">Where do you want to go?</h1>
        <p className="mt-1 text-xs text-gray-400 sm:text-sm">
          Create a new community or join one with an invite code.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:gap-8">
          <div className="rounded-2xl border border-white/10 bg-[#0d1017] p-5 sm:p-8">
            <h2 className="text-lg font-semibold sm:text-xl">Create a group</h2>
            <p className="mt-1 text-xs text-gray-400 sm:text-sm">
              Start a private space for your team or community.
            </p>
            <form onSubmit={handleCreate} noValidate className="mt-6 space-y-4">
              <Input id="groupName" name="name" label="Group name"
                placeholder="e.g. Product Designers"
                value={createForm.name} onChange={handleCreateChange} error={createErrors.name} />
              <Input id="groupDesc" name="description" label="Short description"
                placeholder="What is this group about?"
                value={createForm.description} onChange={handleCreateChange} error={createErrors.description} />
              <Button type="submit" variant="primary" className="mt-4 w-full">Create group</Button>
            </form>
            <p className="mt-4 text-[11px] text-gray-500 sm:text-xs">
              You can invite members after creating the group.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0d1017] p-5 sm:p-8">
            <h2 className="text-lg font-semibold sm:text-xl">Join a group</h2>
            <p className="mt-1 text-xs text-gray-400 sm:text-sm">
              Enter the group ID shared by an admin.
            </p>
            <form onSubmit={handleJoin} noValidate className="mt-6 space-y-4">
              <Input id="groupId" name="groupId" label="Group ID" placeholder="GROUP-1234"
                value={groupId}
                onChange={(e) => { setGroupId(e.target.value); setJoinError(""); }}
                error={joinError} />
              <Button type="submit" variant="light" className="mt-4 w-full">Join group</Button>
            </form>
            <div className="mt-4 rounded-xl bg-[#161a23] p-4">
              <p className="text-xs font-semibold sm:text-sm">Invite links</p>
              <p className="mt-1 text-[11px] text-gray-500 sm:text-xs">
                Admins can also send a one-click invite.
              </p>
            </div>
          </div>
        </div>
        <div className="mt-10">
          <h2 className="text-lg font-semibold sm:text-xl">Notes</h2>
          <p className="mt-1 text-xs text-gray-400 sm:text-sm">
            Latest notes from your admins.
          </p>

          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {notesLoading && <p className="text-sm text-gray-400">Loading...</p>}

            {!notesLoading && notes.length === 0 && (
              <p className="text-sm text-gray-500">No notes yet.</p>
            )}

            {!notesLoading &&
              notes.map((note) => (
                <NotesCard
                  key={note.id ?? note._id}
                  title={note.title}
                  desc={note.description}
                />
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}