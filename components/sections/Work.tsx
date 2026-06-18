"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { projects, type Project } from "@/data/projects";
import { useTransition } from "@/store/transition";
import { RevealText } from "@/components/ui/RevealText";

export function Work() {
  const router = useRouter();
  const start = useTransition((s) => s.start);
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const drag = useRef({ down: false, startX: 0, scroll: 0, moved: false });

  const onScroll = () => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const center = r.left + r.width / 2;
    const tiles = Array.from(
      el.querySelectorAll<HTMLElement>("[data-tile]")
    );
    let idx = 0;
    let best = Infinity;
    tiles.forEach((t, i) => {
      const tr = t.getBoundingClientRect();
      const d = Math.abs(tr.left + tr.width / 2 - center);
      if (d < best) {
        best = d;
        idx = i;
      }
    });
    setActive(idx);
  };

  // Mouse drag-to-pan (touch uses native scroll-snap)
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el) return;
    drag.current = {
      down: true,
      startX: e.clientX,
      scroll: el.scrollLeft,
      moved: false,
    };
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || !drag.current.down) return;
    const dx = e.clientX - drag.current.startX;
    if (Math.abs(dx) > 5) drag.current.moved = true;
    el.scrollLeft = drag.current.scroll - dx;
  };
  const onPointerUp = () => {
    drag.current.down = false;
  };

  const open = (e: React.MouseEvent<HTMLButtonElement>, p: Project) => {
    if (drag.current.moved) {
      e.preventDefault();
      return;
    }
    const r = e.currentTarget.getBoundingClientRect();
    start(
      { x: r.x, y: r.y, width: r.width, height: r.height },
      p.gradient,
      p.slug
    );
    router.push(`/work/${p.slug}`);
  };

  return (
    <section id="work" className="py-24 md:py-32">
      <div className="mx-auto mb-10 flex max-w-6xl items-end justify-between px-6 md:px-10">
        <div>
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-accent">
            ✦ Selected work
          </p>
          <h2 className="font-display text-3xl font-semibold md:text-5xl">
            <RevealText text="Things I've designed" />
          </h2>
        </div>
        <p className="hidden text-sm text-muted md:block">
          {projects.length} projects · drag to explore
        </p>
      </div>

      <div
        ref={ref}
        onScroll={onScroll}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
        className="gallery flex cursor-grab select-none gap-5 overflow-x-auto px-6 pb-6 active:cursor-grabbing md:gap-7 md:px-10"
        style={{ scrollSnapType: "x mandatory" }}
      >
        {projects.map((p, i) => (
          <button
            key={p.slug}
            data-tile
            data-cursor
            onClick={(e) => open(e, p)}
            className="tile group relative shrink-0 overflow-hidden rounded-3xl text-left"
            style={{
              scrollSnapAlign: "center",
              width: "min(82vw, 430px)",
              height: "min(64vh, 540px)",
              background: `linear-gradient(150deg, ${p.gradient[0]}, ${p.gradient[1]})`,
            }}
          >
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10" />
            <div className="absolute inset-0 flex flex-col justify-between p-6 md:p-7">
              <div className="flex items-start justify-between">
                <span className="font-mono text-xs text-white/80">
                  0{i + 1} — {p.category}
                </span>
                <span
                  className="text-lg text-white/90 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
                  aria-hidden
                >
                  ↗
                </span>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-white/80">
                  {p.subtitle} · {p.year}
                </p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-white md:text-3xl">
                  {p.title}
                </h3>
                <p className="mt-2 max-w-xs text-sm text-white/85">
                  {p.summary}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-white">
                  View case study →
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>

      <div className="mt-5 flex justify-center gap-2 md:hidden">
        {projects.map((p, i) => (
          <span
            key={p.slug}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === active ? "w-6 bg-accent-2" : "w-1.5 bg-white/25"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
