"use client";

import { motion } from "framer-motion";
import { capabilities } from "./data";
import { CardParticles } from "./card-particles";

// Cycle through the palette for the accent dot — forest, ember, terracotta, espresso
const accents = [
  { dot: "bg-ember", bar: "bg-ember" },
  { dot: "bg-forest", bar: "bg-forest" },
  { dot: "bg-terracotta", bar: "bg-terracotta" },
  { dot: "bg-espresso", bar: "bg-espresso" },
];

export function Capabilities() {
  return (
    <section
      id="capabilities"
      className="relative border-t border-espresso bg-canvas px-4 py-20 sm:px-6 sm:py-32"
    >
      <div className="mx-auto max-w-[1600px]">
        {/* Section label */}
        <div className="mb-16 flex items-end justify-between border-b border-espresso pb-4 sm:mb-20">
          <div className="flex items-center gap-4">
            <span className="font-mono-tight text-[11px] uppercase tracking-[0.3em] text-espresso/60">
              § 02
            </span>
            <span className="font-mono-tight text-[11px] uppercase tracking-[0.3em] text-espresso">
              Capabilities
            </span>
          </div>
          <span className="font-mono-tight text-[11px] uppercase tracking-[0.3em] text-espresso/60">
            What I do · 04 disciplines
          </span>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 gap-px border border-espresso bg-espresso sm:grid-cols-2">
          {capabilities.map((c, i) => {
            const a = accents[i % accents.length];
            return (
              <motion.article
                key={c.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: (i % 2) * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="group relative flex flex-col overflow-hidden bg-canvas p-6 transition-colors duration-500 hover:bg-espresso hover:text-canvas sm:p-10"
              >
                {/* Particle web background — light on cream, dark on hover */}
                <div className="pointer-events-none absolute inset-0 z-0 opacity-100 transition-opacity duration-500 group-hover:opacity-100">
                  <CardParticles theme="light" count={18} />
                </div>

                {/* Content sits above particles */}
                <div className="relative z-10 flex flex-1 flex-col">
                  {/* Accent dot + label */}
                  <div className="mb-8 flex items-start justify-between">
                    <span
                      className={`mt-1 inline-block h-3 w-3 flex-shrink-0 rotate-45 ${a.dot}`}
                    />
                    <span className="font-mono-tight text-[10px] uppercase tracking-[0.25em] opacity-60">
                      Discipline
                    </span>
                  </div>

                  <h3
                    className="font-serif-display font-bold leading-tight tracking-tight"
                    style={{ fontSize: "clamp(1.5rem, 2.6vw, 2.4rem)" }}
                  >
                    {c.title}
                  </h3>

                  <p className="mt-4 font-sans text-sm leading-relaxed opacity-85 sm:text-base">
                    {c.body}
                  </p>

                  {/* Stack pills */}
                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {c.stack.map((s) => (
                      <span
                        key={s}
                        className="border border-current px-2.5 py-1 font-mono-tight text-[10px] uppercase tracking-[0.15em] opacity-80"
                      >
                        {s}
                      </span>
                    ))}
                  </div>

                  {/* Bottom bar */}
                  <div className="mt-8 flex items-center gap-3 font-mono-tight text-[10px] uppercase tracking-[0.25em] opacity-60 transition-all group-hover:opacity-100">
                    <span className={`h-px flex-1 ${a.bar} opacity-40`} />
                    <span>↳ explore</span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
