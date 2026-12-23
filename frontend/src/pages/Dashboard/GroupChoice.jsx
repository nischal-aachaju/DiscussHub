import { useState } from "react";

import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";

export default function GroupChoice() {
  const [createForm, setCreateForm] = useState({ name: "", description: "" });
  const [createErrors, setCreateErrors] = useState({});
  const [groupId, setGroupId] = useState("");
  const [name, setName] = useState("")
  const [joinErrors, setJoinErrors] = useState({});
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
     const errors = {};
    const trimmedName = name.trim();
    const trimmedGroupId = groupId.trim();

    if (!trimmedName) errors.name = "Name is required.";
    else if (trimmedName.length < 2) errors.name = "Name must be at least 2 characters.";

    if (!trimmedGroupId) errors.groupId = "Group ID is required.";
    else if (!/^GROUP-[A-Z0-9]{4,}$/i.test(trimmedGroupId)) {
      errors.groupId = "Enter a valid group ID, such as GROUP-1234.";
    }

    setJoinErrors(errors);
    if (Object.keys(errors).length) return;
    setJoinErrors({ form: "Joining groups is not available yet." });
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
              <Input id="name" name="name" label="Name" placeholder="Enter name "
                value={name}
                onChange={(e) => { setName(e.target.value); setJoinErrors((prev) => ({ ...prev, name: "", form: "" })); }}
                error={joinErrors.name} />
              <Input id="groupId" name="groupId" label="Group ID" placeholder="GROUP-1234"
                value={groupId}
                onChange={(e) => { setGroupId(e.target.value); setJoinErrors((prev) => ({ ...prev, groupId: "", form: "" })); }}
                error={joinErrors.groupId} />
              <Button type="submit" variant="light" className="mt-4 w-full">Join group</Button>
            </form>
            {joinErrors.form && <p role="status" className="mt-3 text-sm text-gray-400">{joinErrors.form}</p>}
            <div className="mt-4 rounded-xl bg-[#161a23] p-4">
              <p className="text-xs font-semibold sm:text-sm">Invite links</p>
              <p className="mt-1 text-[11px] text-gray-500 sm:text-xs">
                Admins can also send a one-click invite.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
