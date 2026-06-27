"use client";

import { motion } from "framer-motion";
import { experiences } from "./data";

export function Experience() {
  return (
    <section
      id="experience"
      className="relative border-t border-espresso bg-espresso px-4 py-20 text-canvas sm:px-6 sm:py-32"
    >
      <div className="mx-auto max-w-[1600px]">
        {/* Section label */}
        <div className="mb-16 flex items-end justify-between border-b border-canvas/30 pb-4 sm:mb-20">
          <div className="flex items-center gap-4">
            <span className="font-mono-tight text-[11px] uppercase tracking-[0.3em] text-canvas/60">
              § 04
            </span>
            <span className="font-mono-tight text-[11px] uppercase tracking-[0.3em] text-canvas">
              Experience
            </span>
          </div>
          <span className="font-mono-tight text-[11px] uppercase tracking-[0.3em] text-canvas/60">
            2023 — Present
          </span>
        </div>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 font-serif-display font-black leading-[0.85] tracking-tight sm:mb-24"
          style={{ fontSize: "clamp(2.5rem, 9vw, 9rem)" }}
        >
          Where I&apos;ve
          <br />
          <span className="italic font-light text-ember">worked</span>
          <span className="text-ember-soft">.</span>
        </motion.h2>

        {/* Timeline */}
        <div className="relative">
          {experiences.map((e, i) => (
            <motion.article
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group relative grid grid-cols-12 gap-4 border-t border-canvas/20 py-8 sm:gap-8 sm:py-12"
            >
              {/* Year marker */}
              <div className="col-span-12 sm:col-span-2">
                <span className="font-mono-tight text-[11px] uppercase tracking-[0.25em] text-ember">
                  {e.period}
                </span>
                <div className="mt-1 font-mono-tight text-[10px] uppercase tracking-[0.2em] text-canvas/50">
                  {e.type}
                </div>
              </div>

              {/* Role + org */}
              <div className="col-span-12 sm:col-span-5">
                <h3
                  className="font-serif-display font-bold leading-tight tracking-tight"
                  style={{ fontSize: "clamp(1.5rem, 3vw, 2.5rem)" }}
                >
                  {e.role}
                </h3>
                <p className="mt-2 font-mono-tight text-[11px] uppercase tracking-[0.2em] text-canvas/70">
                  {e.org}
                </p>
                <p className="mt-1 font-mono-tight text-[10px] uppercase tracking-[0.2em] text-canvas/40">
                  ↳ {e.location}
                </p>
              </div>

              {/* Description */}
              <div className="col-span-12 sm:col-span-5">
                <p className="font-sans text-[15px] leading-relaxed text-canvas/85">
                  {e.description}
                </p>
              </div>

              {/* Hover dot */}
              <span className="absolute left-0 top-1/2 hidden h-3 w-3 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-ember opacity-0 transition-opacity group-hover:opacity-100 sm:block" />
            </motion.article>
          ))}

          {/* Closing line */}
          <div className="border-t border-canvas/20 py-8 text-center">
            <span className="font-mono-tight text-[11px] uppercase tracking-[0.3em] text-canvas/40">
              ↓ Available for new opportunities
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
