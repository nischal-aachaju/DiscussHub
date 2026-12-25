export function createVoiceMesh({ socket, onStream }) {
  const peers = new Map();
  let track = null;
  function connectionFor(id) {
    let pc = peers.get(id);
    if (pc) return pc;
    pc = new RTCPeerConnection({
      iceServers: [{ urls: "stun:stun.l.google.com:19302" }],
    });
    peers.set(id, pc);
    if (track) pc.addTrack(track, new MediaStream([track]));
    pc.ontrack = (event) => onStream(id, event.streams[0]);
    pc.onicecandidate = ({ candidate }) => {
      if (candidate) socket.emit("rtc:signal", { to: id, candidate });
    };
    pc.onconnectionstatechange = () => {
      if (["failed", "closed", "disconnected"].includes(pc.connectionState)) remove(id);
    };
    return pc;
  }
  async function call(id) {
    const pc = connectionFor(id);
    const offer = await pc.createOffer();
    await pc.setLocalDescription(offer);
    socket.emit("rtc:signal", { to: id, description: pc.localDescription });
  }
  async function signal({ from, description, candidate }) {
    const pc = connectionFor(from);
    try {
      if (description) {
        await pc.setRemoteDescription(description);
        if (description.type === "offer") {
          await pc.setLocalDescription(await pc.createAnswer());
          socket.emit("rtc:signal", { to: from, description: pc.localDescription });
        }
      }
      if (candidate) await pc.addIceCandidate(candidate);
    } catch (error) {
      console.warn("Voice negotiation failed", error);
    }
  }
  function remove(id) {
    peers.get(id)?.close();
    peers.delete(id);
  }
  function closeAll() {
    for (const pc of peers.values()) pc.close();
    peers.clear();
  }
  return { call, signal, remove, closeAll, setTrack(value) { track = value; } };
}
