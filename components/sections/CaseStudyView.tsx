"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Project } from "@/data/projects";

const ease = [0.22, 1, 0.36, 1] as const;

type NavLink = { slug: string; title: string };

export function CaseStudyView({
  project: p,
  prev,
  next,
}: {
  project: Project;
  prev: NavLink;
  next: NavLink;
}) {
  return (
    <article className="relative">
      {/* Hero banner — matches the tile gradient for a continuous transition */}
      <header
        className="relative flex min-h-[70svh] flex-col justify-between px-6 pb-12 pt-24 md:px-10 md:pb-16"
        style={{
          background: `linear-gradient(150deg, ${p.gradient[0]}, ${p.gradient[1]})`,
        }}
      >
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/15" />
        <div className="relative mx-auto w-full max-w-6xl">
          <Link
            href="/"
            data-cursor
            className="inline-flex items-center gap-2 text-sm text-white/85 transition-colors hover:text-white"
          >
            ← Back to work
          </Link>
        </div>
        <div className="relative mx-auto w-full max-w-6xl">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 0.05 }}
            className="font-mono text-xs uppercase tracking-[0.2em] text-white/80"
          >
            {p.category} · {p.year}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.12 }}
            className="mt-3 font-display text-5xl font-semibold text-white md:text-8xl"
          >
            {p.title}
          </motion.h1>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-8 flex flex-wrap gap-x-10 gap-y-4 text-sm text-white/85"
          >
            <Meta label="Role" value={p.role} />
            <Meta label="Timeline" value={p.timeline} />
            <Meta label="Tools" value={p.tools.join(", ")} />
          </motion.div>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-6 py-20 md:py-28">
        {/* Overview */}
        <Block label="The challenge">
          <p className="font-display text-2xl leading-snug text-fg md:text-3xl">
            {p.overview}
          </p>
        </Block>

        {/* Impact */}
        <div className="my-16 grid grid-cols-3 gap-4 border-y border-line py-8">
          {p.impact.map((m) => (
            <div key={m.label}>
              <div className="font-display text-3xl font-semibold text-gradient md:text-4xl">
                {m.value}
              </div>
              <div className="mt-1 text-xs text-faint md:text-sm">{m.label}</div>
            </div>
          ))}
        </div>

        {/* Process */}
        <Block label="Process">
          <div className="space-y-10">
            {p.process.map((s, i) => (
              <motion.div
                key={s.heading}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-12% 0px" }}
                transition={{ duration: 0.6, ease }}
                className="flex gap-5"
              >
                <span className="font-mono text-sm text-accent">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold text-fg">
                    {s.heading}
                  </h3>
                  <p className="mt-2 leading-relaxed text-muted">{s.body}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </Block>

        {/* Solution */}
        <Block label="The outcome">
          <p className="text-xl leading-relaxed text-muted">{p.solution}</p>
        </Block>
      </div>

      {/* Prev / Next */}
      <nav className="border-t border-line">
        <div className="mx-auto grid max-w-6xl grid-cols-2">
          <Link
            href={`/work/${prev.slug}`}
            data-cursor
            className="group border-r border-line px-6 py-10 transition-colors hover:bg-white/5 md:px-10"
          >
            <div className="font-mono text-xs uppercase tracking-widest text-faint">
              ← Previous
            </div>
            <div className="mt-2 font-display text-xl font-semibold text-fg md:text-2xl">
              {prev.title}
            </div>
          </Link>
          <Link
            href={`/work/${next.slug}`}
            data-cursor
            className="group px-6 py-10 text-right transition-colors hover:bg-white/5 md:px-10"
          >
            <div className="font-mono text-xs uppercase tracking-widest text-faint">
              Next →
            </div>
            <div className="mt-2 font-display text-xl font-semibold text-fg md:text-2xl">
              {next.title}
            </div>
          </Link>
        </div>
      </nav>
    </article>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="font-mono text-[11px] uppercase tracking-widest text-white/60">
        {label}
      </div>
      <div className="mt-1 text-white">{value}</div>
    </div>
  );
}

function Block({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <section className="py-2">
      <p className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-accent">
        ✦ {label}
      </p>
      {children}
    </section>
  );
}
