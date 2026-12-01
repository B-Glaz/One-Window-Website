"use client";

import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

/** A passport stamp you can pick up and drop anywhere on the boarding pass (mouse, touch or arrow keys). */
export function DraggableStamp({ className }: { className: string }) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [lifted, setLifted] = useState(false);
  const start = useRef<{ x: number; y: number; ox: number; oy: number } | null>(null);

  const onPointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    start.current = { x: event.clientX, y: event.clientY, ox: offset.x, oy: offset.y };
    setLifted(true);
  };
  const onPointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    if (!start.current) return;
    setOffset({ x: start.current.ox + event.clientX - start.current.x, y: start.current.oy + event.clientY - start.current.y });
  };
  const drop = () => {
    start.current = null;
    setLifted(false);
  };
  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const step = event.shiftKey ? 40 : 12;
    const moves: Record<string, [number, number]> = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] };
    const move = moves[event.key];
    if (!move) return;
    event.preventDefault();
    setOffset((value) => ({ x: value.x + move[0], y: value.y + move[1] }));
  };

  return (
    <button
      type="button"
      className={className}
      aria-label="Passport stamp. Drag it, or move it with the arrow keys."
      data-lifted={lifted || undefined}
      style={{ translate: `${offset.x}px ${offset.y}px` }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={drop}
      onPointerCancel={drop}
      onKeyDown={onKeyDown}
    >
      <span>Not found</span>
      <strong>404</strong>
      <span>Return to sender</span>
    </button>
  );
}
