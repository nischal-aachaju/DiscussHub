import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { Mic, MicOff, NotebookPen } from "lucide-react";
import Board from "../components/room/Board";
import ChatPanel from "../components/room/ChatPanel";
import MemberList from "../components/room/MemberList";
import Alert from "../components/ui/Alert";
import Button from "../components/ui/Button";
import { getGroup } from "../api/groups";
import { useVoiceRoom } from "../hooks/useVoiceRoom";
import GroupNotes from "./GroupNotes";
import logoForDark from "../assets/images/logo.png";
import logoForLight from "../assets/images/logo_dark.png";

const panels = [
  { id: "board", label: "Board" },
  { id: "people", label: "People" },
  { id: "chat", label: "Chat" },
];

export default function VoiceRoom() {
  const code = (useParams().code || "").toUpperCase();
  const location = useLocation();
  const navigate = useNavigate();
  const room = useVoiceRoom(code);
  const { join } = room;
  const [details, setDetails] = useState(null);
  const [loadError, setLoadError] = useState("");
  const [panel, setPanel] = useState("board");
  const [copied, setCopied] = useState(false);
  const [soundBlocked, setSoundBlocked] = useState(false);
  const [showNotes, setShowNotes] = useState(false);
  const audioBox = useRef(null);

  useEffect(() => {
    getGroup(code)
      .then(setDetails)
      .catch((error) => setLoadError(error.message));
  }, [code]);

  // someone who joined the group after this page loaded: fetch the list again
  useEffect(() => {
    if (!details) return;
    const known = new Set(details.members.map((member) => member.id));
    if (Object.values(room.peers).some((peer) => !known.has(peer.userId))) {
      getGroup(code).then(setDetails).catch(console.warn);
    }
  }, [code, details, room.peers]);

  // coming from "Create", "Join" or an invite: go straight into voice and board
  useEffect(() => {
    if (location.state?.autoJoin) join();
  }, [join]);

  if (loadError || !details) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center gap-4 bg-page p-6">
        {loadError ? <Alert>{loadError}</Alert> : <p className="text-content-muted">Loading room...</p>}
        {loadError && <Button to="/dashboard">Back to dashboard</Button>}
      </div>
    );
  }

  const { group, members } = details;
  const inRoom = Boolean(room.socket); // stays true while reconnecting
  async function copyInvite() {
    const link = `${window.location.origin}/join/${group.code}`;
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy this invite link:", link);
    }
  }

  function enableSound() {
    setSoundBlocked(false);
    audioBox.current.querySelectorAll("audio").forEach((audio) => audio.play());
  }

  function leaveRoom() {
    room.leave();
    navigate("/dashboard");
  }

  const sideClasses = (id, side) =>
    `${panel === id ? "flex" : "hidden"} absolute inset-y-0 ${side} z-20 w-72 max-w-full flex-col bg-surface border-line lg:static lg:flex`;

  return (
    <div className="flex h-dvh flex-col bg-page text-content">
      <header className="flex h-16 shrink-0 items-center justify-between gap-3 border-b border-line bg-surface px-4">
        <Link to="/dashboard" className="flex min-w-0 items-center gap-3">
          <img src={logoForLight} alt="" className="h-8 w-8 dark:hidden" />
          <img src={logoForDark} alt="" className="hidden h-8 w-8 dark:block" />
          <span className="min-w-0">
            <span className="block text-sm font-semibold">Discuss Hub</span>
            <span className="block truncate text-xs text-content-muted">{group.name} / Voice Center</span>
          </span>
        </Link>
        <div className="flex items-center gap-3">
          <Button variant="outline" onClick={() => setShowNotes(true)}><NotebookPen size={16} /> Remind me</Button>
          <Button onClick={copyInvite}>{copied ? "Link copied" : "Invite members"}</Button>
        </div>
      </header>

      <nav className="flex border-b border-line bg-surface lg:hidden">
        {panels.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            onClick={() => setPanel(id)}
            className={`flex-1 py-2 text-sm ${panel === id ? "font-semibold text-primary-fg" : "text-content-muted"}`}
          >
            {label}
          </button>
        ))}
      </nav>

      <div className="relative flex min-h-0 flex-1">
        <aside className={`${sideClasses("people", "left-0")} border-r`}>
          <div className="min-h-0 flex-1 overflow-y-auto p-4">
            <p className="truncate text-[11px] font-semibold uppercase tracking-wider text-content-muted">
              {group.name}
            </p>
            <h1 className="text-lg font-bold">Voice Center</h1>
            <p className="mt-4 flex items-center justify-between rounded-lg bg-primary-bg px-3 py-2 text-sm text-primary-fg">
              <span className="flex items-center gap-2"><Mic size={15} /> Voice room</span>
              <span>{room.roomCount}</span>
            </p>
            <p className="mt-2 text-xs text-content-muted">Group ID: {group.code}</p>
            <MemberList members={members} self={inRoom ? room.self : null} peers={room.peers}
              onHostAction={async (action, userId, muted) => {
                const result = await room.hostAction(action, userId, muted);
                if (result.error) setLoadError(result.error);
                else if (action === "kick") getGroup(code).then(setDetails).catch((error) => setLoadError(error.message));
              }} />
          </div>

          {inRoom && (
            <div className="border-t border-line p-4">
              {room.micError && <p className="mb-2 text-xs text-danger-fg">{room.micError}</p>}
              <div className="grid grid-cols-2 gap-2">
                <Button variant="danger" onClick={leaveRoom}>Leave room</Button>
                <Button variant="outline" onClick={room.toggleMute}>
                  {room.muted ? <MicOff size={15} /> : <Mic size={15} />}
                  {room.muted ? "Unmute" : "Mute"}
                </Button>
              </div>
            </div>
          )}
        </aside>

        <main className="relative min-w-0 flex-1">
          {inRoom ? (
            <Board socket={room.socket} sceneRef={room.sceneRef} listenerRef={room.boardListenerRef} />
          ) : (
            <div className="flex h-full items-center justify-center p-6">
              <div className="max-w-sm rounded-2xl border border-line bg-surface p-8 text-center">
                <h2 className="text-xl font-bold">Join the voice room</h2>
                <p className="mt-2 text-sm text-content-muted">
                  Voice and the shared whiteboard open together.
                </p>
                {room.error && <p role="alert" className="mt-4 text-sm text-danger-fg">{room.error}</p>}
                <Button className="mt-6 w-full" onClick={join} disabled={room.status === "joining"}>
                  {room.status === "joining" ? "Joining..." : "Join room"}
                </Button>
              </div>
            </div>
          )}
          {room.status === "reconnecting" && (
            <p role="status" className="absolute inset-x-0 bottom-16 z-10 mx-auto w-fit rounded-full bg-warning-bg px-4 py-2 text-sm text-warning-fg">
              Connection lost. Reconnecting...
            </p>
          )}
          {soundBlocked && (
            <Button className="absolute inset-x-0 bottom-16 z-10 mx-auto w-fit" onClick={enableSound}>
              Turn on sound
            </Button>
          )}
          {showNotes && <div className="absolute inset-0 z-30 bg-page"><GroupNotes embedded onClose={() => setShowNotes(false)} /></div>}
        </main>

        <aside className={`${sideClasses("chat", "right-0")} border-l`}>
          <ChatPanel
            code={group.code}
            messages={room.messages}
            onSend={room.sendMessage}
            disabled={room.status !== "joined"}
            memberCount={members.length}
          />
        </aside>
      </div>

      <div ref={audioBox}>
        {Object.entries(room.streams).map(([id, stream]) => (
          <RemoteAudio key={id} stream={stream} onBlocked={() => setSoundBlocked(true)} />
        ))}
      </div>
    </div>
  );
}

function RemoteAudio({ stream, onBlocked }) {
  const ref = useRef(null);

  useEffect(() => {
    ref.current.srcObject = stream;
    ref.current.play().catch((error) => {
      if (error.name === "NotAllowedError") onBlocked();
    });
  }, [stream]);

  return <audio ref={ref} autoPlay />;
}
