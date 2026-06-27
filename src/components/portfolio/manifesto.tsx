"use client";

import { motion } from "framer-motion";
import { profile, stats } from "./data";
import { CardParticles } from "./card-particles";

function CountUp({ value, suffix }: { value: number; suffix: string }) {
  return (
    <motion.span
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="font-serif-display text-5xl font-black tabular-nums leading-none sm:text-7xl"
    >
      {value}
      {suffix}
    </motion.span>
  );
}

export function Manifesto() {
  return (
    <section
      id="about"
      className="relative border-t border-espresso bg-canvas-deep px-4 py-20 sm:px-6 sm:py-32"
    >
      <div className="mx-auto max-w-[1600px]">
        {/* Section label */}
        <div className="mb-16 flex items-end justify-between border-b border-espresso pb-4 sm:mb-20">
          <div className="flex items-center gap-4">
            <span className="font-mono-tight text-[11px] uppercase tracking-[0.3em] text-espresso/60">
              § 01
            </span>
            <span className="font-mono-tight text-[11px] uppercase tracking-[0.3em] text-espresso">
              Manifesto
            </span>
          </div>
          <span className="font-mono-tight text-[11px] uppercase tracking-[0.3em] text-espresso/60">
            About / Ethos
          </span>
        </div>

        {/* Massive statement */}
        <div className="grid grid-cols-12 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="col-span-12 lg:col-span-8"
          >
            <p
              className="font-serif-display font-medium leading-[1.05] tracking-tight text-espresso"
              style={{ fontSize: "clamp(1.75rem, 4.5vw, 4.5rem)" }}
            >
              I don&apos;t fit neatly into one box,{" "}
              <span className="italic text-ember">and I think that&apos;s</span>{" "}
              <span className="relative inline-block">
                <span className="relative z-10">a strength.</span>
                <span className="absolute -bottom-1 left-0 z-0 h-3 w-full bg-terracotta-soft/70" />
              </span>
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="col-span-12 lg:col-span-4 lg:pl-8"
          >
            <div className="mb-6 flex items-start gap-3">
              <span className="mt-1 inline-block h-3 w-3 flex-shrink-0 rotate-45 bg-espresso" />
              <p className="font-mono-tight text-[10px] uppercase tracking-[0.2em] text-espresso/60">
                A note from the desk of
              </p>
            </div>
            <p className="font-serif-display text-lg italic leading-snug text-espresso/90">
              {profile.fullName}
            </p>
            <p className="mt-1 font-mono-tight text-[11px] uppercase tracking-[0.2em] text-espresso/60">
              {profile.location}
            </p>
          </motion.div>
        </div>

        {/* Body text grid */}
        <div className="mt-20 grid grid-cols-12 gap-4 sm:gap-8">
          <div className="col-span-12 mb-4 sm:col-span-3 sm:mb-0">
            <p className="font-mono-tight text-[11px] uppercase tracking-[0.3em] text-espresso/60">
              [ Long-form ]
            </p>
            <p className="mt-2 font-mono-tight text-[11px] uppercase tracking-[0.3em] text-espresso/40">
              Read time · 90s
            </p>
          </div>

          <div className="col-span-12 grid gap-6 sm:col-span-9 sm:grid-cols-2 sm:gap-8">
            {profile.bio.slice(0, 2).map((p, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="font-sans text-[15px] leading-relaxed text-espresso/80 sm:text-base"
              >
                {p}
              </motion.p>
            ))}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-12 gap-4 sm:gap-8">
          <div className="col-span-12 grid gap-6 sm:col-span-9 sm:col-start-4 sm:grid-cols-2 sm:gap-8">
            {profile.bio.slice(2).map((p, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="font-sans text-[15px] leading-relaxed text-espresso/80 sm:text-base"
              >
                {p}
              </motion.p>
            ))}
          </div>
        </div>

        {/* Domain tags */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="mt-16 flex flex-wrap gap-2"
        >
          {profile.domains.map((d) => (
            <span
              key={d}
              className="border border-espresso px-3 py-1.5 font-mono-tight text-[10px] uppercase tracking-[0.18em] text-espresso transition-colors hover:bg-espresso hover:text-canvas"
            >
              {d}
            </span>
          ))}
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mt-20 grid grid-cols-2 gap-px border border-espresso bg-espresso lg:grid-cols-4"
        >
          {stats.map((s) => (
            <div key={s.label} className="group relative overflow-hidden bg-canvas-deep p-6 sm:p-8">
              <div className="pointer-events-none absolute inset-0 z-0 opacity-100 transition-opacity duration-500 group-hover:opacity-100">
                <CardParticles theme="light" count={10} />
              </div>
              <div className="relative z-10">
                <CountUp value={s.value} suffix={s.suffix} />
                <p className="mt-3 font-mono-tight text-[10px] uppercase tracking-[0.2em] text-espresso/70">
                  {s.label}
                </p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
