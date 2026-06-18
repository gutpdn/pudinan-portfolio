"use client";

import { ReactLenis } from "lenis/react";
import { useEffect, useState } from "react";
import { CanvasRoot } from "@/components/three/CanvasRoot";
import { Cursor } from "@/components/ui/Cursor";
import { RouteTransition } from "@/components/ui/RouteTransition";

export function Providers({ children }: { children: React.ReactNode }) {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1,
        smoothWheel: !reduced,
        duration: 1.1,
      }}
    >
      <CanvasRoot />
      <div className="relative z-10">{children}</div>
      <RouteTransition />
      <Cursor />
    </ReactLenis>
  );
}
