"use client";

import { marqueeTech } from "./data";

export function SkillsMarquee() {
  // Duplicate for seamless loop
  const loop = [...marqueeTech, ...marqueeTech];

  return (
    <section className="relative border-t border-espresso bg-terracotta py-6 sm:py-8">
      <div className="flex overflow-hidden whitespace-nowrap">
        <div className="animate-marquee flex flex-shrink-0 items-center">
          {loop.map((t, i) => (
            <span
              key={i}
              className="mx-6 flex items-center gap-6 font-serif-display text-3xl font-black tracking-tight text-canvas sm:text-5xl"
            >
              <span>{t}</span>
              <span className="text-espresso">+</span>
            </span>
          ))}
        </div>
      </div>

      {/* Tiny annotation */}
      <div className="mt-3 flex items-center justify-between px-4 sm:px-6">
        <span className="font-mono-tight text-[9px] uppercase tracking-[0.3em] text-canvas/70">
          The stack · always evolving
        </span>
        <span className="font-mono-tight text-[9px] uppercase tracking-[0.3em] text-canvas/70">
          ⤴ scrolling
        </span>
      </div>
    </section>
  );
}
