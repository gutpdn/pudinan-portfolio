"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useTransition } from "@/store/transition";

export function RouteTransition() {
  const { phase, rect, gradient, cover, clear } = useTransition();
  const visible = phase !== "idle" && rect && gradient;

  return (
    <AnimatePresence>
      {visible && rect && gradient && (
        <motion.div
          key="route-transition"
          aria-hidden
          style={{
            position: "fixed",
            zIndex: 80,
            pointerEvents: "none",
            background: `linear-gradient(140deg, ${gradient[0]}, ${gradient[1]})`,
          }}
          initial={{
            left: rect.x,
            top: rect.y,
            width: rect.width,
            height: rect.height,
            borderRadius: 16,
          }}
          animate={{
            left: 0,
            top: 0,
            width: "100vw",
            height: "100vh",
            borderRadius: 0,
          }}
          exit={{ opacity: 0, transition: { duration: 0.5, ease: "easeInOut" } }}
          transition={{ duration: 0.6, ease: [0.7, 0, 0.3, 1] }}
          onAnimationComplete={() => {
            if (phase === "expanding") {
              cover();
              // Destination route has mounted behind the cover; reveal it.
              setTimeout(() => clear(), 140);
            }
          }}
        />
      )}
    </AnimatePresence>
  );
}
