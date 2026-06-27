"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { contact, socials } from "./data";
import { CardParticles } from "./card-particles";

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "err">("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch(contact.formspreeEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus("ok");
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus("err");
      }
    } catch {
      setStatus("err");
    }
  };

  return (
    <section
      id="contact"
      className="relative border-t border-espresso bg-canvas px-4 py-20 sm:px-6 sm:py-32"
    >
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-16 flex items-end justify-between border-b border-espresso pb-4">
          <div className="flex items-center gap-4">
            <span className="font-mono-tight text-[11px] uppercase tracking-[0.3em] text-espresso/60">
              § 06
            </span>
            <span className="font-mono-tight text-[11px] uppercase tracking-[0.3em] text-espresso">
              Contact
            </span>
          </div>
          <span className="font-mono-tight text-[11px] uppercase tracking-[0.3em] text-espresso/60">
            Open inbox
          </span>
        </div>

        <div className="grid grid-cols-12 gap-4 sm:gap-8">
          {/* Left: massive call */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="col-span-12 lg:col-span-7"
          >
            <h2
              className="font-serif-display font-black leading-[0.85] tracking-tight text-espresso"
              style={{ fontSize: "clamp(3rem, 11vw, 11rem)" }}
            >
              Let&apos;s
              <br />
              <span className="italic font-light">build</span>
              <br />
              <span className="text-ember">something</span>
              <span className="text-ember">.</span>
            </h2>

            <p className="mt-8 max-w-md font-serif-display text-lg leading-snug text-espresso/80 sm:text-xl">
              Available for AI engineering, web development, IT consulting, and
              data analysis engagements. Remote-friendly · Nairobi-based ·
              worldwide delivery.
            </p>

            {/* Direct contact */}
            <div className="mt-10 grid grid-cols-1 gap-px border border-espresso bg-espresso sm:grid-cols-2">
              <a
                href={`mailto:${contact.email}`}
                className="group bg-canvas p-5 transition-colors hover:bg-ember hover:text-canvas"
              >
                <div className="font-mono-tight text-[10px] uppercase tracking-[0.2em] text-espresso/60 group-hover:text-canvas/70">
                  Email
                </div>
                <div className="mt-2 font-serif-display text-lg font-bold text-espresso break-all group-hover:text-canvas">
                  {contact.email}
                </div>
              </a>
              <a
                href={contact.phoneHref}
                className="group bg-canvas p-5 transition-colors hover:bg-forest hover:text-canvas"
              >
                <div className="font-mono-tight text-[10px] uppercase tracking-[0.2em] text-espresso/60 group-hover:text-canvas/70">
                  Phone
                </div>
                <div className="mt-2 font-serif-display text-lg font-bold text-espresso group-hover:text-canvas">
                  {contact.phone}
                </div>
              </a>
            </div>

            {/* Socials */}
            <div className="mt-8">
              <div className="mb-3 font-mono-tight text-[10px] uppercase tracking-[0.25em] text-espresso/60">
                Elsewhere
              </div>
              <div className="flex flex-wrap gap-2">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 border border-espresso px-3 py-2 font-mono-tight text-[10px] uppercase tracking-[0.18em] text-espresso transition-colors hover:bg-espresso hover:text-canvas"
                  >
                    <span>{s.label}</span>
                    <span className="opacity-50">·</span>
                    <span className="opacity-70">{s.handle}</span>
                    <span className="transition-transform group-hover:translate-x-1">↗</span>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="col-span-12 lg:col-span-5"
          >
            <form
              onSubmit={onSubmit}
              className="relative overflow-hidden border border-espresso bg-espresso p-6 text-canvas sm:p-8"
            >
              {/* Particle web on the dark form */}
              <div className="pointer-events-none absolute inset-0 z-0 opacity-100">
                <CardParticles theme="dark" count={18} />
              </div>

              {/* Form content above particles */}
              <div className="relative z-10">
              <div className="mb-6 flex items-center justify-between">
                <span className="font-mono-tight text-[10px] uppercase tracking-[0.25em] text-canvas/60">
                  / message.form
                </span>
                <span className="font-mono-tight text-[10px] uppercase tracking-[0.25em] text-ember">
                  ● active
                </span>
              </div>

              <label className="mb-4 block">
                <span className="mb-2 block font-mono-tight text-[10px] uppercase tracking-[0.2em] text-canvas/70">
                  Your name
                </span>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full border-b border-canvas/30 bg-transparent py-2 font-serif-display text-lg text-canvas outline-none transition-colors placeholder:text-canvas/30 focus:border-ember"
                  placeholder="Ada Lovelace"
                />
              </label>

              <label className="mb-4 block">
                <span className="mb-2 block font-mono-tight text-[10px] uppercase tracking-[0.2em] text-canvas/70">
                  Email address
                </span>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full border-b border-canvas/30 bg-transparent py-2 font-serif-display text-lg text-canvas outline-none transition-colors placeholder:text-canvas/30 focus:border-ember"
                  placeholder="you@studio.com"
                />
              </label>

              <label className="mb-6 block">
                <span className="mb-2 block font-mono-tight text-[10px] uppercase tracking-[0.2em] text-canvas/70">
                  Tell me about the project
                </span>
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full resize-none border-b border-canvas/30 bg-transparent py-2 font-sans text-base text-canvas outline-none transition-colors placeholder:text-canvas/30 focus:border-ember"
                  placeholder="I'm building a thing. It needs..."
                />
              </label>

              <button
                type="submit"
                disabled={status === "sending"}
                className="group flex w-full items-center justify-between border border-canvas bg-ember px-5 py-3 font-mono-tight text-[11px] uppercase tracking-[0.2em] text-canvas transition-colors hover:bg-canvas hover:text-espresso disabled:opacity-60"
              >
                <span>
                  {status === "sending"
                    ? "Sending..."
                    : status === "ok"
                    ? "Sent ✓"
                    : status === "err"
                    ? "Try again"
                    : "Send message"}
                </span>
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </button>

              {status === "ok" && (
                <p className="mt-4 font-mono-tight text-[10px] uppercase tracking-[0.2em] text-ember-soft">
                  ✓ Message received — I&apos;ll reply within 48 hours.
                </p>
              )}
              {status === "err" && (
                <p className="mt-4 font-mono-tight text-[10px] uppercase tracking-[0.2em] text-ember-soft">
                  ✕ Something went wrong. Email me directly at {contact.email}
                </p>
              )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
