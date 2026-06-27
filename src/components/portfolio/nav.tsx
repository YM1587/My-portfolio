"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { nav, contact } from "./data";

export function FloatingNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Top fixed bar — appears after scroll */}
      <AnimatePresence>
        {scrolled && (
          <motion.header
            initial={{ y: -60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -60, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed left-0 right-0 top-0 z-50 border-b border-espresso bg-canvas/85 backdrop-blur-md"
          >
            <div className="mx-auto flex max-w-[1600px] items-center justify-between px-4 py-3 sm:px-6">
              <a
                href="#hero"
                className="font-serif-display text-lg font-black tracking-tight text-espresso"
              >
                EO<span className="text-ember">.</span>
              </a>
              <nav className="hidden items-center gap-7 md:flex">
                {nav.map((n) => (
                  <a
                    key={n.href}
                    href={n.href}
                    className="edge-link font-mono-tight text-[11px] uppercase tracking-[0.18em] text-espresso/80 hover:text-espresso"
                  >
                    {n.label}
                  </a>
                ))}
              </nav>
              <a
                href={`mailto:${contact.email}`}
                className="hidden border border-espresso bg-espresso px-4 py-2 font-mono-tight text-[10px] uppercase tracking-[0.2em] text-canvas transition-colors hover:bg-ember hover:border-ember sm:inline-block"
              >
                Get in touch
              </a>
              <button
                onClick={() => setOpen(true)}
                className="border border-espresso bg-canvas px-3 py-2 font-mono-tight text-[10px] uppercase tracking-[0.2em] text-espresso md:hidden"
                aria-label="Open menu"
              >
                Menu
              </button>
            </div>
          </motion.header>
        )}
      </AnimatePresence>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-espresso text-canvas"
          >
            <div className="flex items-center justify-between border-b border-canvas/20 px-4 py-4">
              <span className="font-serif-display text-xl font-black">Menu</span>
              <button
                onClick={() => setOpen(false)}
                className="font-mono-tight text-[11px] uppercase tracking-[0.2em]"
              >
                Close ✕
              </button>
            </div>
            <nav className="flex flex-col">
              {nav.map((n, i) => (
                <motion.a
                  key={n.href}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i + 0.1 }}
                  className="border-b border-canvas/20 px-4 py-6 font-serif-display text-4xl font-bold"
                >
                  <span className="mr-3 font-mono-tight text-xs align-middle text-ember">
                    0{i + 1}
                  </span>
                  {n.label}
                </motion.a>
              ))}
            </nav>
            <div className="px-4 py-6">
              <a
                href={`mailto:${contact.email}`}
                className="block border border-canvas bg-ember px-4 py-3 text-center font-mono-tight text-xs uppercase tracking-[0.2em] text-canvas"
              >
                {contact.email}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
