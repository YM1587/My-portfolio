"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Custom cursor: a small terracotta dot with a larger outer ring that lags behind.
 * Hidden on touch devices.
 */
export function CustomCursor() {
  // Lazy init: only true on client + only when hover-capable.
  const [enabled] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(hover: hover)").matches;
  });
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [ringPos, setRingPos] = useState({ x: -100, y: -100 });
  const [hovering, setHovering] = useState(false);
  const rafRef = useRef(0);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        setRingPos({ x: e.clientX, y: e.clientY });
      });

      const target = e.target as HTMLElement;
      const isInteractive = !!target.closest(
        "a, button, input, textarea, [role='button'], [data-cursor='hover']"
      );
      setHovering(isInteractive);
    };

    window.addEventListener("mousemove", onMove);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        className="pointer-events-none fixed left-0 top-0 z-[100] h-2 w-2 rounded-full bg-terracotta mix-blend-difference transition-transform duration-100"
        style={{
          transform: `translate(${pos.x - 4}px, ${pos.y - 4}px) scale(${hovering ? 0.4 : 1})`,
        }}
      />
      <div
        className="pointer-events-none fixed left-0 top-0 z-[100] h-8 w-8 rounded-full border border-espresso mix-blend-difference transition-[width,height,opacity] duration-300"
        style={{
          transform: `translate(${ringPos.x - 16}px, ${ringPos.y - 16}px) scale(${hovering ? 1.8 : 1})`,
          opacity: hovering ? 1 : 0.5,
        }}
      />
    </>
  );
}
