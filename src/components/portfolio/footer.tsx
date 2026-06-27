"use client";

import { profile, contact, socials } from "./data";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-espresso bg-canvas px-4 pb-8 pt-20 sm:px-6 sm:pt-24">
      <div className="mx-auto max-w-[1600px]">
        {/* Massive sign-off */}
        <div className="grid grid-cols-12 gap-4 border-b border-espresso pb-10">
          <div className="col-span-12 sm:col-span-8">
            <p
              className="font-serif-display font-black leading-[0.9] tracking-tight text-espresso"
              style={{ fontSize: "clamp(2rem, 7vw, 6rem)" }}
            >
              Eugine Onyango
              <br />
              <span className="italic font-light">Odhiambo</span>
              <span className="text-ember">.</span>
            </p>
          </div>
          <div className="col-span-12 flex flex-col justify-end gap-2 sm:col-span-4">
            <span className="font-mono-tight text-[10px] uppercase tracking-[0.25em] text-espresso/60">
              ↳ Built by hand with
            </span>
            <span className="font-mono-tight text-[11px] uppercase tracking-[0.2em] text-espresso">
              Next.js · TypeScript · Tailwind · Framer Motion
            </span>
            <span className="font-mono-tight text-[10px] uppercase tracking-[0.2em] text-espresso/50">
              {`© ${year} · All rights reserved`}
            </span>
          </div>
        </div>

        {/* Bottom row */}
        <div className="mt-8 grid grid-cols-12 gap-4 text-[10px] uppercase tracking-[0.2em] text-espresso/70 sm:text-[11px]">
          <div className="col-span-6 font-mono-tight sm:col-span-3">
            <div className="mb-1 text-espresso/40">Location</div>
            <div>{profile.location}</div>
          </div>
          <div className="col-span-6 font-mono-tight sm:col-span-3">
            <div className="mb-1 text-espresso/40">Timezone</div>
            <div>{profile.timezone}</div>
          </div>
          <div className="col-span-6 font-mono-tight sm:col-span-3">
            <div className="mb-1 text-espresso/40">Status</div>
            <div className="flex items-center gap-2">
              <span className="inline-block h-2 w-2 rounded-full bg-ember animate-blink" />
              {profile.status}
            </div>
          </div>
          <div className="col-span-6 font-mono-tight sm:col-span-3">
            <div className="mb-1 text-espresso/40">Email</div>
            <a
              href={`mailto:${contact.email}`}
              className="edge-link break-all text-espresso"
            >
              {contact.email}
            </a>
          </div>
        </div>

        {/* Socials row */}
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-espresso/20 pt-6">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="edge-link font-mono-tight text-[11px] uppercase tracking-[0.2em] text-espresso/80 hover:text-espresso"
            >
              {s.label} ↗
            </a>
          ))}
          <span className="ml-auto font-mono-tight text-[11px] uppercase tracking-[0.2em] text-espresso/40">
            v2.0 · MMXXVI
          </span>
        </div>
      </div>
    </footer>
  );
}
