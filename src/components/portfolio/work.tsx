"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projects, type Project } from "./data";

const filters = ["All", "AI & ML", "Web Dev", "E-Commerce", "Systems"] as const;
type Filter = (typeof filters)[number];

function ProjectRow({ p, i }: { p: Project; i: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.a
      href={p.link}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: (i % 4) * 0.05, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative block border-b border-espresso/60 py-5 transition-colors hover:bg-espresso hover:text-canvas sm:py-7"
    >
      <div className="mx-auto flex max-w-[1600px] items-center gap-4 px-4 sm:gap-6 sm:px-6">
        {/* Index */}
        <span className="w-8 flex-shrink-0 font-mono-tight text-[10px] uppercase tracking-[0.2em] opacity-60 sm:w-12 sm:text-[11px]">
          {p.index}
        </span>

        {/* Title */}
        <div className="flex flex-1 items-baseline gap-3 sm:gap-5">
          <h3
            className="font-serif-display font-bold leading-none tracking-tight transition-transform duration-500 group-hover:-translate-y-1"
            style={{ fontSize: "clamp(1.5rem, 4vw, 3rem)" }}
          >
            {p.title}
          </h3>
          {p.featured && (
            <span className="hidden font-mono-tight text-[9px] uppercase tracking-[0.2em] text-ember sm:inline">
              ★ Featured
            </span>
          )}
        </div>

        {/* Description (desktop) */}
        <p className="hidden flex-1 text-sm leading-snug opacity-70 lg:block">
          {p.description}
        </p>

        {/* Category + Year */}
        <div className="flex w-32 flex-shrink-0 flex-col items-end gap-1 sm:w-40">
          <span className="font-mono-tight text-[10px] uppercase tracking-[0.2em] opacity-70">
            {p.category}
          </span>
          <span className="font-mono-tight text-[10px] uppercase tracking-[0.2em] opacity-50">
            {p.year}
          </span>
        </div>

        {/* Arrow */}
        <div className="w-6 flex-shrink-0 text-right text-xl opacity-60 transition-all group-hover:translate-x-1 group-hover:opacity-100 sm:w-8">
          ↗
        </div>
      </div>

      {/* Expanded preview row */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="mx-auto flex max-w-[1600px] flex-col gap-4 px-4 pb-6 pt-2 sm:px-6 lg:flex-row lg:items-start lg:gap-8">
              <p className="flex-1 font-sans text-sm leading-relaxed opacity-85 lg:text-[15px]">
                {p.longDescription}
              </p>
              <div className="flex flex-1 flex-wrap gap-1.5 lg:justify-end">
                {p.stack.map((s) => (
                  <span
                    key={s}
                    className="border border-current px-2.5 py-1 font-mono-tight text-[10px] uppercase tracking-[0.15em] opacity-80"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.a>
  );
}

export function Work() {
  const [filter, setFilter] = useState<Filter>("All");
  const filtered =
    filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section
      id="work"
      className="relative border-t border-espresso bg-canvas px-0 py-20 sm:py-32"
    >
      {/* Section label */}
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6">
        <div className="mb-12 flex items-end justify-between border-b border-espresso pb-4 sm:mb-16">
          <div className="flex items-center gap-4">
            <span className="font-mono-tight text-[11px] uppercase tracking-[0.3em] text-espresso/60">
              § 03
            </span>
            <span className="font-mono-tight text-[11px] uppercase tracking-[0.3em] text-espresso">
              Selected Work
            </span>
          </div>
          <span className="font-mono-tight text-[11px] uppercase tracking-[0.3em] text-espresso/60">
            {`${projects.length} projects · 2023–2025`}
          </span>
        </div>

        {/* Massive editorial headline */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 font-serif-display font-black leading-[0.85] tracking-tight text-espresso sm:mb-16"
          style={{ fontSize: "clamp(2.5rem, 9vw, 9rem)" }}
        >
          Things I&apos;ve
          <br />
          <span className="italic font-light">shipped</span>
          <span className="text-ember">.</span>
        </motion.h2>
      </div>

      {/* Filter row */}
      <div className="mx-auto mb-2 flex max-w-[1600px] flex-wrap items-center gap-2 px-4 sm:px-6">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`border px-3 py-1.5 font-mono-tight text-[10px] uppercase tracking-[0.2em] transition-colors sm:text-[11px] ${
              filter === f
                ? "border-espresso bg-espresso text-canvas"
                : "border-espresso/30 bg-transparent text-espresso/70 hover:border-espresso hover:text-espresso"
            }`}
          >
            {f}
          </button>
        ))}
        <span className="ml-auto font-mono-tight text-[10px] uppercase tracking-[0.2em] text-espresso/50 sm:text-[11px]">
          {`Showing ${filtered.length} of ${projects.length}`}
        </span>
      </div>

      {/* Project list */}
      <div className="mt-6 border-t border-espresso">
        {filtered.map((p, i) => (
          <ProjectRow key={p.id} p={p} i={i} />
        ))}
      </div>

      {/* Closing note */}
      <div className="mx-auto mt-12 max-w-[1600px] px-4 sm:px-6">
        <div className="flex flex-col gap-3 border border-espresso bg-canvas-deep p-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-serif-display text-lg italic text-espresso/80 sm:text-xl">
            Plus 60+ public repositories on GitHub — experiments, drafts, and the
            occasional accident.
          </p>
          <a
            href="https://github.com/YM1587"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-espresso bg-espresso px-5 py-3 font-mono-tight text-[11px] uppercase tracking-[0.2em] text-canvas transition-colors hover:bg-ember hover:border-ember"
          >
            Browse GitHub →
          </a>
        </div>
      </div>
    </section>
  );
}
