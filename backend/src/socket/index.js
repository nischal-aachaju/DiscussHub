// Live part of a group: voice signalling, shared whiteboard, chat and cursors.
import { Server } from "socket.io";
import { parseCookie  } from "cookie";
import { COOKIE_NAME, verifyToken } from "../utils/token.js";
import { findById } from "../models/userModel.js";
import * as Group from "../models/groupModel.js";

const MAX_IN_ROOM = 6; // browser-to-browser audio works well up to about this size
const MAX_BOARD_ELEMENTS = 10000;

export function attachRealtime(server) {
  const io = new Server(server, {
    cors: { origin: process.env.CLIENT_URL, credentials: true },
    // only our own website may open a connection with the login cookie
    allowRequest: (req, done) => {
      const { origin } = req.headers;
      done(null, !origin || origin === process.env.CLIENT_URL);
    },
    maxHttpBufferSize: 5e6,
  });

  const rooms = new Map(); // groupId -> { peers, elements, timer, ready }
  const channel = (groupId) => `group:${groupId}`;
  const broadcastCount = (groupId) => {
    const count = rooms.get(groupId)?.peers.size ?? 0;
    io.to(channel(groupId)).emit("room:count", count);
  };

  async function openRoom(groupId) {
    let room = rooms.get(groupId);
    if (!room) {
      room = { peers: new Map(), elements: new Map(), timer: null };
      room.ready = Group.loadBoard(groupId).then((board) => {
        for (const element of board) room.elements.set(element.id, element);
      });
      rooms.set(groupId, room);
    }
    await room.ready;
    return room;
  }

  async function saveRoom(groupId) {
    const room = rooms.get(groupId);
    if (!room?.timer) return; // nothing new to save
    clearTimeout(room.timer);
    room.timer = null;
    try {
      await Group.saveBoard(groupId, [...room.elements.values()]);
    } catch (error) {
      console.error("Could not save the board:", error.message);
    }
  }

  function leaveRoom(socket) {
    const { groupId } = socket.data;
    if (!groupId) return;
    socket.data.groupId = null;
    socket.leave(channel(groupId));
    const room = rooms.get(groupId);
    if (!room) return;
    room.peers.delete(socket.id);
    io.to(channel(groupId)).emit("peer:left", { socketId: socket.id });
    broadcastCount(groupId);
    if (room.peers.size === 0) {
      saveRoom(groupId).then(() => {
        if (room.peers.size === 0 && !room.timer) rooms.delete(groupId);
      });
    }
  }

  io.use(async (socket, next) => {
    try {
      const token = parseCookie(socket.handshake.headers.cookie ?? "")[COOKIE_NAME];
      const user = await findById(verifyToken(token).id);
      if (!user) throw new Error("no user");
      socket.data.user = user;
      next();
    } catch {
      next(new Error("Not logged in"));
    }
  });

  io.on("connection", (socket) => {
    const { user } = socket.data;
    const currentRoom = () => rooms.get(socket.data.groupId);

    socket.on("room:count:get", async (code, reply) => {
      if (typeof reply !== "function") return;
      const group = await Group.findMemberGroup(String(code ?? "").toUpperCase(), user.id);
      if (!group) return reply({ error: "You are not a member of this group." });
      socket.join(channel(group.id));
      reply({ count: rooms.get(group.id)?.peers.size ?? 0 });
    });

    socket.on("room:join", async (payload, reply) => {
      if (typeof reply !== "function") return;
      try {
        leaveRoom(socket);
        const code = String(payload?.code ?? "").toUpperCase();
        const group = await Group.findMemberGroup(code, user.id);
        if (!group) return reply({ error: "You are not a member of this group." });
        const room = await openRoom(group.id);
        if (!socket.connected) return;

        // the same account in a second tab takes over from the first
        for (const [socketId, peer] of room.peers) {
          if (peer.userId !== user.id) continue;
          const old = io.sockets.sockets.get(socketId);
          old?.emit("room:replaced");
          if (old) leaveRoom(old);
        }
        if (room.peers.size >= MAX_IN_ROOM) {
          return reply({ error: `This voice room is full (${MAX_IN_ROOM} people).` });
        }

        const self = {
          socketId: socket.id,
          userId: user.id,
          name: user.name,
          muted: Boolean(payload?.muted),
          role: group.role,
        };
        rooms.set(group.id, room);
        // the newcomer calls only these people; anyone joining later calls the newcomer
        const alreadyThere = [...room.peers.keys()];
        room.peers.set(socket.id, self);
        socket.data.groupId = group.id;
        socket.join(channel(group.id));
        socket.to(channel(group.id)).emit("peer:joined", self);
        broadcastCount(group.id);

        const messages = await Group.recentMessages(group.id);
        reply({
          self,
          call: alreadyThere.filter((socketId) => room.peers.has(socketId)),
          peers: [...room.peers.values()].filter((peer) => peer.socketId !== socket.id),
          elements: [...room.elements.values()],
          messages,
        });
      } catch (error) {
        console.error("Join failed:", error.message);
        reply({ error: "Could not join the room. Please try again." });
      }
    });

    socket.on("room:leave", () => leaveRoom(socket));
    socket.on("disconnect", () => leaveRoom(socket));

    socket.on("room:mute", (muted) => {
      const peer = currentRoom()?.peers.get(socket.id);
      if (!peer) return;
      if (peer.hostMuted && !muted) return;
      peer.muted = Boolean(muted);
      socket.to(channel(socket.data.groupId)).emit("peer:muted", {
        socketId: socket.id,
        muted: peer.muted,
      });
    });

    socket.on("host:mute", async ({ userId, muted = true }, reply = () => {}) => {
      const groupId = socket.data.groupId;
      const room = currentRoom();
      if (!groupId || !room || !await Group.isGroupHost(groupId, user.id)) return reply({ error: "Only the group host can mute members." });
      if (userId === user.id) return reply({ error: "You cannot mute yourself." });
      const target = [...room.peers.entries()].find(([, peer]) => peer.userId === Number(userId));
      if (!target) return reply({ error: "That member is not in the voice room." });
      room.peers.get(target[0]).hostMuted = Boolean(muted);
      room.peers.get(target[0]).muted = Boolean(muted);
      if (muted) io.to(target[0]).emit("host:mute");
      else io.to(target[0]).emit("host:unmute");
      io.to(channel(groupId)).emit("peer:muted", { socketId: target[0], muted: Boolean(muted) });
      reply({});
    });

    socket.on("host:kick", async ({ userId }, reply = () => {}) => {
      const groupId = socket.data.groupId;
      const room = currentRoom();
      if (!groupId || !room || !await Group.isGroupHost(groupId, user.id)) return reply({ error: "Only the group host can remove members." });
      if (userId === user.id) return reply({ error: "You cannot remove yourself." });
      await Group.removeMember(groupId, Number(userId));
      const target = [...room.peers.entries()].find(([, peer]) => peer.userId === Number(userId));
      if (target) {
        io.to(target[0]).emit("host:kicked");
        const targetSocket = io.sockets.sockets.get(target[0]);
        if (targetSocket) leaveRoom(targetSocket);
      }
      reply({});
    });

    // WebRTC setup messages: only passed between people in the same room
    socket.on("rtc:signal", (signal) => {
      if (!currentRoom()?.peers.has(signal?.to)) return;
      io.to(signal.to).emit("rtc:signal", {
        from: socket.id,
        description: signal.description,
        candidate: signal.candidate,
      });
    });

    // Merge element by element (newest version wins), so two people
    // drawing at once don't overwrite each other.
    socket.on("board:update", (elements) => {
      const room = currentRoom();
      if (!room || !Array.isArray(elements)) return;
      const accepted = [];
      for (const element of elements) {
        if (typeof element?.id !== "string" || !Number.isInteger(element.version)) continue;
        if (element.type === "image") continue;
        const old = room.elements.get(element.id);
        if (!old && room.elements.size >= MAX_BOARD_ELEMENTS) continue;
        const isStale =
          old &&
          (old.version > element.version ||
            (old.version === element.version && old.versionNonce <= element.versionNonce));
        if (isStale) continue;
        room.elements.set(element.id, element);
        accepted.push(element);
      }
      if (!accepted.length) return;
      socket.to(channel(socket.data.groupId)).emit("board:update", accepted);
      const { groupId } = socket.data;
      room.timer ??= setTimeout(() => saveRoom(groupId), 1500);
    });

    socket.on("cursor", (point) => {
      if (!currentRoom() || !Number.isFinite(point?.x) || !Number.isFinite(point?.y)) return;
      socket.to(channel(socket.data.groupId)).volatile.emit("cursor", {
        socketId: socket.id,
        name: user.name,
        x: point.x,
        y: point.y,
      });
    });

    socket.on("chat:send", async (value, reply) => {
      const done = typeof reply === "function" ? reply : () => {};
      const { groupId } = socket.data;
      const text = String(value?.text ?? value ?? "").trim();
      if (!groupId) return done({ error: "You are not in the room." });
      const attachmentId = Number(value?.attachmentId) || null;
      if ((!text && !attachmentId) || text.length > 1000) return done({ error: "Message must include text or a file and be 1000 characters or less." });
      try {
        const attachment = attachmentId ? await Group.findGroupFile(groupId, attachmentId) : null;
        if (attachmentId && !attachment) return done({ error: "That file is not in this group." });
        io.to(channel(groupId)).emit("chat:message", await Group.saveMessage(groupId, user.id, text, attachment));
        done({});
      } catch (error) {
        console.error("Chat failed:", error.message);
        done({ error: "Message was not sent." });
      }
    });
  });

  return {
    saveAll: () => Promise.all([...rooms.keys()].map(saveRoom)),
  };
}
