"use client";

import { useEffect, useRef } from "react";

type Props = {
  /** Optional className for sizing/positioning — the canvas fills its parent */
  className?: string;
  /** Particle count (default 14 — tuned for cards) */
  count?: number;
  /** Color theme — "light" for cream cards, "dark" for espresso cards */
  theme?: "light" | "dark";
  /** Opacity multiplier */
  opacity?: number;
};

/**
 * Lightweight particle "web" background for cards.
 * - Fewer particles than the hero (default 14)
 * - Slow drift + mesh connections
 * - Mouse-reactive within the card bounds
 * - Renders behind content (caller must use relative + z-index)
 */
export function CardParticles({
  className = "",
  count = 14,
  theme = "light",
  opacity = 1,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({ x: -1000, y: -1000 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = (canvas.width = canvas.offsetWidth * dpr);
    let height = (canvas.height = canvas.offsetHeight * dpr);

    const palette =
      theme === "dark"
        ? ["#f0e6d6", "#e85d2f", "#d26945", "#7a8b6a"]
        : ["#2b2018", "#e85d2f", "#1f4d3a", "#d26945"];
    const lineRgb = theme === "dark" ? "240, 230, 214" : "43, 32, 24";

    type P = { x: number; y: number; vx: number; vy: number; r: number; c: string };
    let particles: P[] = [];

    const rebuild = () => {
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25 * dpr,
        vy: (Math.random() - 0.5) * 0.25 * dpr,
        r: (Math.random() * 1.6 + 0.6) * dpr,
        c: palette[Math.floor(Math.random() * palette.length)],
      }));
    };
    rebuild();

    const resize = () => {
      width = canvas.width = canvas.offsetWidth * dpr;
      height = canvas.height = canvas.offsetHeight * dpr;
      rebuild();
    };

    // Observe parent resize (cards change size on layout shifts)
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const CONNECT_DIST = 130 * dpr;
    const CONNECT_DIST_SQ = CONNECT_DIST * CONNECT_DIST;
    const MOUSE_DIST = 150 * dpr;

    let raf = 0;
    let t = 0;
    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Update
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        // Gentle flow
        const angle =
          Math.sin(p.x * 0.004 + t * 0.0003) + Math.cos(p.y * 0.005 - t * 0.0002);
        p.vx += Math.cos(angle) * 0.01 * dpr;
        p.vy += Math.sin(angle) * 0.01 * dpr;
        p.vx *= 0.96;
        p.vy *= 0.96;

        // Mouse attraction
        const mx = mouseRef.current.x * dpr;
        const my = mouseRef.current.y * dpr;
        const dxm = mx - p.x;
        const dym = my - p.y;
        const dmSq = dxm * dxm + dym * dym;
        if (dmSq < MOUSE_DIST * MOUSE_DIST && dmSq > 1) {
          const dm = Math.sqrt(dmSq);
          const force = (1 - dm / MOUSE_DIST) * 0.4;
          p.vx += (dxm / dm) * force;
          p.vy += (dym / dm) * force;
        }

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;
      }

      // Connection lines (mesh)
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < CONNECT_DIST_SQ) {
            const d = Math.sqrt(dSq);
            const alpha = (1 - d / CONNECT_DIST) * 0.45 * opacity;
            // Brighten near mouse
            const midX = (p.x + q.x) * 0.5;
            const midY = (p.y + q.y) * 0.5;
            const mdx = midX - mouseRef.current.x * dpr;
            const mdy = midY - mouseRef.current.y * dpr;
            const md = Math.hypot(mdx, mdy);
            const boost = md < MOUSE_DIST ? (1 - md / MOUSE_DIST) * 0.5 : 0;
            ctx.beginPath();
            ctx.strokeStyle = `rgba(${lineRgb}, ${alpha + boost})`;
            ctx.lineWidth = 0.6 * dpr;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
      }

      // Particles on top
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.c;
        ctx.globalAlpha = 0.8 * opacity;
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      t += 16;
      raf = requestAnimationFrame(draw);
    };
    draw();

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };
    const onLeave = () => {
      mouseRef.current = { x: -1000, y: -1000 };
    };
    canvas.addEventListener("mousemove", onMove);
    canvas.addEventListener("mouseleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      canvas.removeEventListener("mousemove", onMove);
      canvas.removeEventListener("mouseleave", onLeave);
    };
  }, [count, theme, opacity]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
