import { useEffect, useMemo, useState } from "react";
import { Pencil, Trash2 } from "lucide-react";

const point = (event) => {
  const box = event.currentTarget.getBoundingClientRect();
  return { x: event.clientX - box.left, y: event.clientY - box.top };
};
export default function Board({ socket, sceneRef, listenerRef }) {
  const [elements, setElements] = useState(() => [...sceneRef.current.values()]);
  const [drawing, setDrawing] = useState(null);
  const [color, setColor] = useState("#2563eb");
  useEffect(() => {
    listenerRef.current = (updates, resync) => {
      setElements((current) => {
        const next = resync ? new Map() : new Map(current.map((item) => [item.id, item]));
        for (const item of updates) next.set(item.id, item);
        return [...next.values()];
      });
    };
    return () => { listenerRef.current = null; };
  }, [listenerRef]);
  const lines = useMemo(() => elements.filter((item) => item.type === "line"), [elements]);
  function start(event) {
    if (!socket) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    const from = point(event);
    setDrawing({ id: crypto.randomUUID(), type: "line", version: 1, versionNonce: Math.random(), x: from.x, y: from.y, x2: from.x, y2: from.y, color });
  }
  function move(event) {
    if (drawing) setDrawing((item) => ({ ...item, x2: point(event).x, y2: point(event).y, version: item.version + 1, versionNonce: Math.random() }));
  }
  function finish() {
    if (!drawing) return;
    const complete = { ...drawing, version: drawing.version + 1, versionNonce: Math.random() };
    sceneRef.current.set(complete.id, complete);
    setElements((current) => [...current.filter((item) => item.id !== complete.id), complete]);
    socket?.emit("board:update", [complete]);
    setDrawing(null);
  }
  function clear() {
    const removed = elements.map((item) => ({ ...item, isDeleted: true, version: item.version + 1, versionNonce: Math.random() }));
    removed.forEach((item) => sceneRef.current.set(item.id, item));
    setElements([]);
    socket?.emit("board:update", removed);
  }
  return <div className="flex h-full flex-col bg-canvas">
    <div className="flex items-center gap-2 border-b border-line bg-surface px-3 py-2">
      <span className="mr-auto text-sm font-semibold">Shared board</span>
      <Pencil size={15} className="text-content-muted" />
      { ["#2563eb", "#dc2626", "#16a34a", "#111827"].map((value) => <button key={value} aria-label={`Choose ${value}`} onClick={() => setColor(value)} className={`h-6 w-6 rounded-full border-2 ${color === value ? "border-content" : "border-transparent"}`} style={{ backgroundColor: value }} />) }
      <button type="button" onClick={clear} className="ml-2 rounded p-2 text-content-muted hover:bg-subtle" aria-label="Clear board"><Trash2 size={16} /></button>
    </div>
    <svg className="min-h-0 flex-1 touch-none" onPointerDown={start} onPointerMove={move} onPointerUp={finish} onPointerCancel={finish}>
      <defs><pattern id="board-grid" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="var(--canvas-grid)" /></pattern></defs>
      <rect width="100%" height="100%" fill="url(#board-grid)" />
      {[...lines.filter((item) => !item.isDeleted), ...(drawing ? [drawing] : [])].map((item) => <line key={item.id} x1={item.x} y1={item.y} x2={item.x2} y2={item.y2} stroke={item.color} strokeWidth="3" strokeLinecap="round" />)}
    </svg>
    <p className="border-t border-line bg-surface px-4 py-2 text-xs text-content-muted">Draw on the board to share sketches with everyone in this group.</p>
  </div>;
}
