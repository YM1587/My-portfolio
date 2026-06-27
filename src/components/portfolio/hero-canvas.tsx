"use client";

import { useEffect, useRef } from "react";

/**
 * Rich "web" particle canvas for the hero background.
 * - Denser particle field
 * - More connection lines (longer reach, stronger contrast)
 * - Triangular mesh feel — every particle connects to its 2-3 nearest neighbours
 * - Mouse-reactive: particles drift toward cursor, lines brighten near it
 * - Palette: espresso + terracotta + sage on cream
 */
export function HeroCanvas() {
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

    const resize = () => {
      width = canvas.width = canvas.offsetWidth * dpr;
      height = canvas.height = canvas.offsetHeight * dpr;
      rebuild();
    };

    // Palette
    const colors = ["#2b2018", "#e85d2f", "#1f4d3a", "#d26945", "#7a8b6a"];
    const lineColor = "43, 32, 24"; // espresso as rgb

    type P = {
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      c: string;
    };

    let particles: P[] = [];
    const CONNECT_DIST = 160 * dpr;
    const CONNECT_DIST_SQ = CONNECT_DIST * CONNECT_DIST;
    const MOUSE_DIST = 220 * dpr;

    const rebuild = () => {
      // Denser field — more particles per area
      const area = canvas.offsetWidth * canvas.offsetHeight;
      const PARTICLE_COUNT = Math.min(180, Math.floor(area / 5500));
      particles = Array.from({ length: PARTICLE_COUNT }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35 * dpr,
        vy: (Math.random() - 0.5) * 0.35 * dpr,
        r: (Math.random() * 1.6 + 0.5) * dpr,
        c: colors[Math.floor(Math.random() * colors.length)],
      }));
    };
    rebuild();

    window.addEventListener("resize", resize);

    // Pseudo-noise flow field
    const noise = (x: number, y: number, t: number) => {
      return (
        Math.sin(x * 0.0018 + t * 0.0004) +
        Math.cos(y * 0.0022 - t * 0.0003) +
        Math.sin((x + y) * 0.001 + t * 0.0002)
      );
    };

    let t = 0;
    let raf = 0;
    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // First pass: update positions
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const angle = noise(p.x, p.y, t) * Math.PI * 2;
        p.vx += Math.cos(angle) * 0.018 * dpr;
        p.vy += Math.sin(angle) * 0.018 * dpr;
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
          const force = (1 - dm / MOUSE_DIST) * 0.6;
          p.vx += (dxm / dm) * force;
          p.vy += (dym / dm) * force;
        }

        p.x += p.vx;
        p.y += p.vy;

        // Wrap
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;
      }

      // Second pass: draw connection lines (mesh feel)
      // For each particle, connect to every other within CONNECT_DIST
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < CONNECT_DIST_SQ) {
            const d = Math.sqrt(dSq);
            const alpha = (1 - d / CONNECT_DIST) * 0.32;

            // Brighten lines near the mouse
            const midX = (p.x + q.x) * 0.5;
            const midY = (p.y + q.y) * 0.5;
            const mdx = midX - mouseRef.current.x * dpr;
            const mdy = midY - mouseRef.current.y * dpr;
            const md = Math.hypot(mdx, mdy);
            const mouseBoost = md < MOUSE_DIST ? (1 - md / MOUSE_DIST) * 0.5 : 0;

            ctx.beginPath();
            ctx.strokeStyle = `rgba(${lineColor}, ${alpha + mouseBoost})`;
            ctx.lineWidth = (0.5 + mouseBoost * 1.2) * dpr;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
      }

      // Third pass: draw particles on top
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.c;
        ctx.globalAlpha = 0.75;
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
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("mousemove", onMove);
      canvas.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  );
}
