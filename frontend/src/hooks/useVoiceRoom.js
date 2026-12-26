import { useCallback, useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";
import { createVoiceMesh } from "../lib/voiceMesh";

// VITE_API_URL ends in /api; Socket.IO connects to the server itself
const SERVER_URL = new URL(import.meta.env.VITE_API_URL, window.location.origin).origin;

async function openMicrophone() {
  // browsers only allow the mic on https:// or on localhost
  const stream = await navigator.mediaDevices.getUserMedia({
    audio: { echoCancellation: true, noiseSuppression: true },
  });
  return stream.getAudioTracks()[0];
}

const without = (object, key) => {
  const copy = { ...object };
  delete copy[key];
  return copy;
};

const addMessages = (current, incoming) => {
  const byId = new Map([...current, ...incoming].map((message) => [message.id, message]));
  return [...byId.values()].sort((a, b) => a.id - b.id);
};

export function useVoiceRoom(code) {
  const [status, setStatus] = useState("idle"); // idle | joining | joined | reconnecting
  const [error, setError] = useState("");
  const [micError, setMicError] = useState("");
  const [muted, setMuted] = useState(true);
  const [socket, setSocket] = useState(null);
  const [self, setSelf] = useState(null);
  const [peers, setPeers] = useState({});
  const [streams, setStreams] = useState({});
  const [messages, setMessages] = useState([]);
  const [roomCount, setRoomCount] = useState(0);

  const sessionRef = useRef(null);
  const sceneRef = useRef(new Map()); // latest drawing received from the server
  const boardListenerRef = useRef(null);

  useEffect(() => {
    const presence = io(SERVER_URL, { withCredentials: true });
    const refresh = () => presence.emit("room:count:get", code, (reply) => {
      if (!reply?.error) setRoomCount(reply.count);
    });
    presence.on("connect", refresh);
    presence.on("room:count", setRoomCount);
    return () => presence.disconnect();
  }, [code]);

  const leave = useCallback((message = "") => {
    const session = sessionRef.current;
    sessionRef.current = null;
    if (!session) return;
    session.socket?.removeAllListeners();
    session.socket?.disconnect();
    session.mesh?.closeAll();
    session.track?.stop();
    sceneRef.current.clear();
    setSocket(null);
    setPeers({});
    setStreams({});
    setStatus("idle");
    setError(message);
  }, []);

  const join = useCallback(async () => {
    if (sessionRef.current) return;
    const session = { track: null };
    sessionRef.current = session;
    setStatus("joining");
    setError("");
    setMicError("");

    try {
      session.track = await openMicrophone();
    } catch {
      setMicError("Microphone is blocked or missing. You can still listen, draw and chat.");
    }
    // the person may have left the page while the browser was asking
    if (sessionRef.current !== session) return session.track?.stop();
    setMuted(!session.track);

    const connection = io(SERVER_URL, { withCredentials: true });
    const mesh = createVoiceMesh({
      socket: connection,
      onStream: (id, stream) => setStreams((current) => ({ ...current, [id]: stream })),
    });
    mesh.setTrack(session.track);
    session.socket = connection;
    session.mesh = mesh;

    const receiveBoard = (elements, resync) => {
      for (const element of elements) sceneRef.current.set(element.id, element);
      boardListenerRef.current?.(elements, resync);
    };

    connection.on("connect", () => {
      setError("");
      const isMuted = !session.track?.enabled;
      mesh.closeAll(); // drop old connections before people start calling again
      setStreams({});
      connection.emit("room:join", { code, muted: isMuted }, (reply) => {
        if (reply.error) return leave(reply.error);
        setSelf(reply.self);
        setPeers(Object.fromEntries(reply.peers.map((peer) => [peer.socketId, peer])));
        setMessages((current) => addMessages(current, reply.messages));
        receiveBoard(reply.elements, true);
        setSocket(connection);
        setStatus("joined");
        reply.call.forEach((socketId) => mesh.call(socketId));
      });
    });
    connection.on("disconnect", (reason) => {
      if (reason === "io server disconnect") return leave("The server closed the connection.");
      mesh.closeAll();
      setPeers({});
      setStreams({});
      setStatus("reconnecting");
    });
    connection.on("connect_error", (err) => {
      if (err.message === "Not logged in") return leave("Your login expired. Please log in again.");
      setError("Cannot reach the server. Trying again...");
    });
    connection.on("peer:joined", (peer) =>
      setPeers((current) => ({ ...current, [peer.socketId]: peer })),
    );
    connection.on("peer:left", ({ socketId }) => {
      mesh.remove(socketId);
      setPeers((current) => without(current, socketId));
      setStreams((current) => without(current, socketId));
    });
    connection.on("peer:muted", ({ socketId, muted: isMuted }) =>
      setPeers((current) =>
        current[socketId]
          ? { ...current, [socketId]: { ...current[socketId], muted: isMuted } }
          : current,
      ),
    );
    connection.on("rtc:signal", mesh.signal);
    connection.on("board:update", (elements) => receiveBoard(elements, false));
    connection.on("chat:message", (message) =>
      setMessages((current) => addMessages(current, [message])),
    );
    connection.on("room:replaced", () => leave("You joined this room in another tab."));
    connection.on("host:mute", () => {
      if (session.track) session.track.enabled = false;
      setMuted(true);
      connection.emit("room:mute", true);
    });
    connection.on("host:unmute", () => {
      if (session.track) session.track.enabled = true;
      setMuted(false);
      connection.emit("room:mute", false);
    });
    connection.on("host:kicked", () => leave("The group host removed you from this room."));
  }, [code, leave]);

  async function toggleMute() {
    const session = sessionRef.current;
    if (!session?.mesh) return;
    if (!session.track) {
      try {
        const track = await openMicrophone();
        if (sessionRef.current !== session) return track.stop();
        session.track = track;
        session.mesh.setTrack(track);
        setMicError("");
      } catch {
        return setMicError("Allow the microphone in your browser, then try again.");
      }
    } else {
      session.track.enabled = !session.track.enabled;
    }
    setMuted(!session.track.enabled);
    session.socket.emit("room:mute", !session.track.enabled);
  }

  function sendMessage(text) {
    return new Promise((resolve) => {
      const connection = sessionRef.current?.socket;
      if (!connection?.connected) return resolve({ error: "Not connected." });
      connection.timeout(8000).emit("chat:send", text, (timedOut, reply) =>
        resolve(timedOut ? { error: "Message was not sent." } : reply),
      );
    });
  }

  function hostAction(action, userId, muted) {
    return new Promise((resolve) => {
      const connection = sessionRef.current?.socket;
      if (!connection?.connected) return resolve({ error: "Not connected." });
      connection.timeout(8000).emit(`host:${action}`, { userId, muted }, (timedOut, reply) => {
        if (!timedOut && !reply?.error && action === "mute") {
          const target = Object.entries(peers).find(([, peer]) => peer.userId === Number(userId));
          if (target) setPeers((current) => ({ ...current, [target[0]]: { ...current[target[0]], muted: Boolean(muted) } }));
        }
        resolve(timedOut ? { error: "Action was not completed." } : reply);
      });
    });
  }

  useEffect(() => () => leave(), [leave]);

  return {
    status, error, micError, muted, socket, self, peers, streams, messages, roomCount,
    sceneRef, boardListenerRef, join, leave, toggleMute, sendMessage, hostAction,
  };
}
