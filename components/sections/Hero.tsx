"use client";

import { motion } from "framer-motion";
import { useLenis } from "lenis/react";
import { site } from "@/data/site";
import { Magnetic } from "@/components/ui/Magnetic";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const lenis = useLenis();

  return (
    <section className="relative flex min-h-[100svh] items-center">
      <div className="mx-auto w-full max-w-6xl px-6 pb-20 pt-28 md:px-10">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease }}
          className="mb-6 font-mono text-xs uppercase tracking-[0.25em] text-accent md:text-sm"
        >
          ✦ {site.role} — Portfolio 2026
        </motion.p>

        <h1 className="font-display text-[clamp(2.75rem,11vw,8.5rem)] font-semibold leading-[0.95] tracking-tight">
          {site.headline.map((w, i) => (
            <span key={w} className="block overflow-hidden pb-[0.08em]">
              <motion.span
                className={`inline-block ${i === 1 ? "text-gradient" : ""}`}
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, ease, delay: 0.15 + i * 0.12 }}
              >
                {w}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-8 max-w-md text-base text-muted md:text-lg"
        >
          {site.description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.78, ease }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Magnetic>
            <button
              onClick={() => lenis?.scrollTo("#work")}
              className="rounded-full px-7 py-3.5 text-sm font-medium text-white"
              style={{ background: "linear-gradient(100deg,#7a5cff,#c46cff)" }}
            >
              View work ↓
            </button>
          </Magnetic>
          <Magnetic strength={0.3}>
            <button
              onClick={() => lenis?.scrollTo("#contact")}
              className="rounded-full border border-line-strong px-7 py-3.5 text-sm text-fg transition-colors hover:bg-white/5"
            >
              Get in touch
            </button>
          </Magnetic>
        </motion.div>
      </div>

      <div className="pointer-events-none absolute bottom-8 left-1/2 -translate-x-1/2 font-mono text-xs tracking-widest text-faint">
        ↓ scroll
      </div>
    </section>
  );
}
