"use client";

import Link from "next/link";
import { useLenis } from "lenis/react";
import { site } from "@/data/site";

const nav = [
  { label: "Work", target: "#work" },
  { label: "About", target: "#about" },
  { label: "Contact", target: "#contact" },
];

export function Header() {
  const lenis = useLenis();

  const go = (target: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    lenis?.scrollTo(target, { offset: -40 });
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:h-20 md:px-10">
        <Link
          href="/"
          className="font-display text-sm font-medium tracking-tight md:text-base"
          data-cursor
        >
          <span className="text-accent">✦ </span>
          {site.name}
        </Link>
        <nav className="flex items-center gap-5 text-sm md:gap-8">
          {nav.map((n) => (
            <a
              key={n.label}
              href={n.target}
              onClick={go(n.target)}
              className="text-muted transition-colors hover:text-fg"
            >
              {n.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
