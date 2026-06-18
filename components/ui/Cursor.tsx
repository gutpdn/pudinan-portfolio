"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [hover, setHover] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.5 });

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches)
      return;
    setEnabled(true);
    document.body.classList.add("has-custom-cursor");

    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    const isInteractive = (t: EventTarget | null) =>
      t instanceof Element && t.closest("a, button, [data-cursor]");
    const over = (e: MouseEvent) => {
      if (isInteractive(e.target)) setHover(true);
    };
    const out = (e: MouseEvent) => {
      if (isInteractive(e.target)) setHover(false);
    };

    window.addEventListener("pointermove", move);
    document.addEventListener("mouseover", over);
    document.addEventListener("mouseout", out);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("mouseover", over);
      document.removeEventListener("mouseout", out);
      document.body.classList.remove("has-custom-cursor");
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: 90,
        pointerEvents: "none",
        x: sx,
        y: sy,
      }}
    >
      <div style={{ transform: "translate(-50%, -50%)" }}>
        <motion.div
          animate={{ scale: hover ? 2.6 : 1, opacity: hover ? 0.4 : 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          style={{
            width: 12,
            height: 12,
            borderRadius: 9999,
            background: "#ffffff",
            mixBlendMode: "difference",
          }}
        />
      </div>
    </motion.div>
  );
}
