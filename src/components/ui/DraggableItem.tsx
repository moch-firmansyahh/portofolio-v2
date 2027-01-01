"use client";

import React, { useEffect, useRef } from "react";

let globalDragZIndex = 20;

interface DraggableItemProps {
  containerRef: React.RefObject<HTMLDivElement | null>;
  rotation?: number;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

interface DragSession {
  pointerId: number;
  startClientX: number;
  startClientY: number;
  originX: number;
  originY: number;
  minDx: number;
  maxDx: number;
  minDy: number;
  maxDy: number;
  lastX: number;
  lastY: number;
}

/**
 * Native Pointer Capture draggable wrapper.
 * Menghindari bug constraint/teleport pada Framer Motion 13 saat di-scroll
 * atau berada di dalam kuadran kanan/bawah.
 */
export default function DraggableItem({
  containerRef,
  rotation = 0,
  className = "",
  style,
  children,
}: DraggableItemProps) {
  const elRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef({ x: 0, y: 0 });
  const dragRef = useRef<DragSession | null>(null);

  useEffect(() => {
    const el = elRef.current;
    if (!el || dragRef.current) return;
    el.style.transform = `translate3d(${offsetRef.current.x}px, ${offsetRef.current.y}px, 0) rotate(${rotation}deg)`;
  }, [rotation]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;

    const el = elRef.current;
    const container = containerRef.current;
    if (!el || !container) return;

    e.stopPropagation();
    el.setPointerCapture(e.pointerId);

    globalDragZIndex += 1;
    el.style.zIndex = String(globalDragZIndex);

    const containerRect = container.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();

    const minDx = Math.min(containerRect.left - elRect.left, 0);
    const maxDx = Math.max(containerRect.right - elRect.right, 0);
    const minDy = Math.min(containerRect.top - elRect.top, 0);
    const maxDy = Math.max(containerRect.bottom - elRect.bottom, 0);

    const { x: originX, y: originY } = offsetRef.current;

    dragRef.current = {
      pointerId: e.pointerId,
      startClientX: e.clientX,
      startClientY: e.clientY,
      originX,
      originY,
      minDx,
      maxDx,
      minDy,
      maxDy,
      lastX: originX,
      lastY: originY,
    };

    el.style.transition = "box-shadow 120ms ease";
    el.style.transform = `translate3d(${originX}px, ${originY}px, 0) rotate(${rotation}deg) scale(1.06)`;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const session = dragRef.current;
    const el = elRef.current;
    if (!session || !el || session.pointerId !== e.pointerId) return;

    const rawDx = e.clientX - session.startClientX;
    const rawDy = e.clientY - session.startClientY;

    const dx = Math.min(Math.max(rawDx, session.minDx), session.maxDx);
    const dy = Math.min(Math.max(rawDy, session.minDy), session.maxDy);

    const nextX = session.originX + dx;
    const nextY = session.originY + dy;

    session.lastX = nextX;
    session.lastY = nextY;

    el.style.transform = `translate3d(${nextX}px, ${nextY}px, 0) rotate(${rotation}deg) scale(1.06)`;
  };

  const finishDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const session = dragRef.current;
    const el = elRef.current;
    if (!session || !el || session.pointerId !== e.pointerId) return;

    offsetRef.current = { x: session.lastX, y: session.lastY };
    dragRef.current = null;

    if (el.hasPointerCapture(e.pointerId)) {
      el.releasePointerCapture(e.pointerId);
    }

    el.style.transform = `translate3d(${session.lastX}px, ${session.lastY}px, 0) rotate(${rotation}deg)`;
    el.style.transition = "";
  };

  return (
    <div
      ref={elRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={finishDrag}
      onPointerCancel={finishDrag}
      style={{
        ...style,
        transform: `translate3d(0px, 0px, 0) rotate(${rotation}deg)`,
        willChange: "transform",
      }}
      className={`touch-none select-none cursor-grab active:cursor-grabbing ${className}`}
    >
      {children}
    </div>
  );
}
