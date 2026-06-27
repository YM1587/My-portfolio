"use client";

import { motion } from "framer-motion";
import { HeroCanvas } from "./hero-canvas";
import { profile } from "./data";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-[100svh] w-full overflow-hidden bg-canvas grain"
    >
      <HeroCanvas />

      {/* Top status bar */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="absolute left-0 right-0 top-0 z-20 flex items-center justify-between border-b border-espresso/20 px-4 py-3 sm:px-6 sm:py-4"
      >
        <div className="flex items-center gap-2 font-mono-tight text-[10px] uppercase tracking-[0.2em] text-espresso sm:text-[11px]">
          <span className="inline-block h-2 w-2 rounded-full bg-ember animate-blink" />
          <span>{`Status: ${profile.status}`}</span>
        </div>
        <div className="hidden font-mono-tight text-[10px] uppercase tracking-[0.2em] text-espresso/70 sm:block sm:text-[11px]">
          Nairobi · 1°17′S 36°49′E
        </div>
        <div className="font-mono-tight text-[10px] uppercase tracking-[0.2em] text-espresso/70 sm:text-[11px]">
          Est. 2003
        </div>
      </motion.div>

      {/* Main hero content */}
      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1600px] flex-col justify-between px-4 pb-8 pt-24 sm:px-6 sm:pb-12 sm:pt-28">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-12 gap-4"
        >
          <div className="col-span-12 flex items-center gap-3 font-mono-tight text-[10px] uppercase tracking-[0.25em] text-espresso/70 sm:col-span-8 sm:text-[11px]">
            <span className="h-px w-8 bg-espresso/40" />
            Portfolio · Vol. 01 · MMXXVI
          </div>
          <div className="col-span-12 hidden text-right font-mono-tight text-[10px] uppercase tracking-[0.25em] text-espresso/70 sm:col-span-4 sm:block sm:text-[11px]">
            A Polymath&apos;s Field Guide
          </div>
        </motion.div>

        {/* Massive name */}
        <div className="flex flex-col gap-1 sm:gap-3">
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="font-serif-display font-black leading-[0.82] tracking-tight text-espresso"
            style={{ fontSize: "clamp(3.5rem, 14vw, 14rem)" }}
          >
            {"Eugine".split("").map((c, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 80, rotateX: -90 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{
                  duration: 0.9,
                  delay: 0.5 + i * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="inline-block"
              >
                {c}
              </motion.span>
            ))}
          </motion.h1>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2"
            style={{ fontSize: "clamp(1.5rem, 6vw, 6rem)" }}
          >
            <span className="font-serif-display italic font-light leading-none text-espresso/85">
              Onyango
            </span>
            <span className="font-mono-tight text-[10px] uppercase tracking-[0.3em] text-espresso/60 sm:text-sm">
              [ AI · WEB · INFRA · DATA ]
            </span>
          </motion.div>
        </div>

        {/* Bottom row: tagline + scroll cue */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 grid grid-cols-12 items-end gap-4"
        >
          <div className="col-span-12 sm:col-span-7">
            <p className="max-w-xl font-serif-display text-base leading-snug text-espresso/90 sm:text-xl">
              Computer Science finalist building{" "}
              <em className="not-italic underline decoration-ember decoration-4 underline-offset-4">
                intelligent systems
              </em>
              , web products and resilient infrastructure from Nairobi, Kenya.
            </p>
          </div>
          <div className="col-span-12 flex items-center gap-3 sm:col-span-5 sm:justify-end">
            <a
              href="#work"
              className="group inline-flex items-center gap-3 border border-espresso bg-espresso px-5 py-3 font-mono-tight text-[11px] uppercase tracking-[0.2em] text-canvas transition-colors hover:bg-ember hover:border-ember"
            >
              <span>View Work</span>
              <span className="inline-block transition-transform group-hover:translate-x-1">
                →
              </span>
            </a>
            <a
              href="#contact"
              className="group inline-flex items-center gap-3 border border-espresso bg-transparent px-5 py-3 font-mono-tight text-[11px] uppercase tracking-[0.2em] text-espresso transition-colors hover:bg-espresso hover:text-canvas"
            >
              <span>Contact</span>
            </a>
          </div>
        </motion.div>
      </div>

      {/* Decorative number stamp */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 1.6 }}
        className="absolute bottom-6 right-4 z-10 hidden flex-col items-end font-mono-tight text-[10px] uppercase tracking-[0.2em] text-espresso/50 sm:flex sm:right-6"
      >
        <span className="text-[10px]">No.</span>
        <span className="font-serif-display text-3xl font-black leading-none text-espresso/80">
          001
        </span>
      </motion.div>
    </section>
  );
}
