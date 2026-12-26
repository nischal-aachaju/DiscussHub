import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Alert from "../components/ui/Alert";
import Avatar from "../components/ui/Avatar";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import { useAuth } from "../hooks/useAuth";
import { removeAvatar, updateName, uploadAvatar } from "../api/profile";

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_SIZE = 2 * 1024 * 1024;
const card = "rounded-2xl border border-line bg-surface p-5 shadow-sm sm:p-6";

export default function Profile() {
  const { user, updateUser, logout } = useAuth();
  const required = user.role !== "admin" && !user.avatar_path;
  const navigate = useNavigate();
  const [name, setName] = useState(user.name);
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [inputKey, setInputKey] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => () => {
    if (preview) URL.revokeObjectURL(preview);
  }, [preview]);

  function clearFile() {
    setFile(null);
    setPreview("");
    setInputKey((key) => key + 1);
  }

  async function run(action, message) {
    setBusy(true);
    setError("");
    setNotice("");
    try {
      await action();
      setNotice(message);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  function handleChoose(e) {
    const chosen = e.target.files[0];
    setError("");
    setNotice("");
    if (!chosen) return clearFile();
    if (!ALLOWED_TYPES.includes(chosen.type)) {
      clearFile();
      return setError("Choose a JPG, PNG or WebP image");
    }
    if (chosen.size > MAX_SIZE) {
      clearFile();
      return setError("The image must be smaller than 2 MB");
    }
    setFile(chosen);
    setPreview(URL.createObjectURL(chosen));
  }

  function handleUpload() {
    run(async () => {
      const form = new FormData();
      form.append("avatar", file);
      const data = await uploadAvatar(form);
      updateUser(data.user);
      clearFile();
      if (required) navigate("/dashboard", { replace: true });
    }, "Profile picture updated");
  }

  function handleRemove() {
    run(async () => {
      const data = await removeAvatar();
      updateUser(data.user);
    }, "Profile picture removed");
  }

  function handleSave(e) {
    e.preventDefault();
    const trimmed = name.trim();
    setNotice("");
    if (trimmed.length < 2 || trimmed.length > 100) {
      return setError("Name must be 2 to 100 characters");
    }
    run(async () => {
      const data = await updateName(trimmed);
      updateUser(data.user);
      setName(data.user.name);
    }, "Name updated");
  }

  async function handleLogout() {
    try {
      await logout();
      navigate("/login");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="min-h-[calc(100dvh-4rem)] bg-page px-4 py-8 text-content sm:px-8 sm:py-12">
      <div className="mx-auto w-full max-w-3xl space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold sm:text-3xl">Your profile</h1>
            <p className="mt-1 text-sm text-content-secondary">
              Manage your account details and profile picture.
            </p>
          </div>
          {!required && <Button variant="outline" onClick={() => navigate("/dashboard")}>Back to dashboard</Button>}
        </div>

        <Alert type="success">{notice}</Alert>
        <Alert>{error}</Alert>

        <section className={`${card} flex flex-col items-center gap-5 sm:flex-row`}>
          {preview ? (
            <img src={preview} alt="Preview of the chosen picture"
              className="h-28 w-28 shrink-0 rounded-full object-cover ring-2 ring-primary" />
          ) : (
            <Avatar user={user} size="lg" />
          )}
          <div className="w-full min-w-0 space-y-3">
            <input
              key={inputKey}
              type="file"
              accept={ALLOWED_TYPES.join(",")}
              onChange={handleChoose}
              aria-label="Choose a profile picture"
              className="w-full text-sm text-content-muted file:mr-3 file:h-10 file:cursor-pointer file:rounded-lg file:border file:border-line-strong file:bg-surface file:px-4 file:font-semibold file:text-content hover:file:bg-subtle"
            />
            <p className="text-xs text-content-muted">JPG, PNG or WebP, up to 2 MB.</p>
            {required && <p className="text-sm font-medium text-primary-fg">Add a profile picture to continue to Discuss Hub.</p>}
            <div className="flex flex-col gap-2 sm:flex-row">
              <Button onClick={handleUpload} disabled={!file || busy}>Upload picture</Button>
              {user.avatar_path && user.role === "admin" && (
                <Button variant="outline" onClick={handleRemove} disabled={busy}>Remove picture</Button>
              )}
            </div>
          </div>
        </section>

        <form onSubmit={handleSave} noValidate className={`${card} space-y-4`}>
          <Input id="profileName" label="Username" value={name} maxLength={100}
            onChange={(e) => setName(e.target.value)} />
          <Input id="profileEmail" label="Email" value={user.email} readOnly />
          <p className="text-sm text-content-muted">
            Role: {user.role === "admin" ? "Admin" : "Member"}
          </p>
          <Button type="submit" disabled={busy || name.trim() === user.name}>Save changes</Button>
        </form>

        <Button variant="outline" onClick={handleLogout}>Log out</Button>
      </div>
    </div>
  );
}
