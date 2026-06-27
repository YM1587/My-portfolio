"use client";

import { motion } from "framer-motion";
import { education } from "./data";
import { CardParticles } from "./card-particles";

export function Education() {
  return (
    <section className="relative border-t border-espresso bg-canvas-deep px-4 py-20 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-16 flex items-end justify-between border-b border-espresso pb-4 sm:mb-20">
          <div className="flex items-center gap-4">
            <span className="font-mono-tight text-[11px] uppercase tracking-[0.3em] text-espresso/60">
              § 05
            </span>
            <span className="font-mono-tight text-[11px] uppercase tracking-[0.3em] text-espresso">
              Education & Certs
            </span>
          </div>
          <span className="font-mono-tight text-[11px] uppercase tracking-[0.3em] text-espresso/60">
            Always learning
          </span>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16 font-serif-display font-black leading-[0.85] tracking-tight sm:mb-24"
          style={{ fontSize: "clamp(2.5rem, 9vw, 9rem)" }}
        >
          The <span className="italic font-light">classroom</span>
          <br />
          <span className="text-forest">never closed</span>.
        </motion.h2>

        <div className="grid grid-cols-1 gap-px border border-espresso bg-espresso md:grid-cols-2">
          {education.map((e, i) => (
            <motion.article
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: (i % 2) * 0.1 }}
              className="group relative flex flex-col overflow-hidden bg-canvas-deep p-6 transition-colors hover:bg-espresso hover:text-canvas sm:p-8"
            >
              {/* Particle web background */}
              <div className="pointer-events-none absolute inset-0 z-0 opacity-100 transition-opacity duration-500 group-hover:opacity-100">
                <CardParticles theme="light" count={14} />
              </div>

              {/* Content */}
              <div className="relative z-10 flex flex-1 flex-col">
                <div className="mb-6 flex items-start justify-between">
                <span className="font-mono-tight text-[10px] uppercase tracking-[0.25em] opacity-60">
                  {e.period}
                </span>
                <span className="font-serif-display text-3xl font-black opacity-20">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>

              <h3
                className="font-serif-display font-bold leading-tight tracking-tight"
                style={{ fontSize: "clamp(1.25rem, 2.2vw, 1.875rem)" }}
              >
                {e.qualification}
              </h3>
              <p className="mt-2 font-mono-tight text-[11px] uppercase tracking-[0.2em] opacity-80">
                {e.institution}
              </p>
              <p className="mt-4 font-sans text-sm leading-relaxed opacity-85">
                  {e.detail}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
