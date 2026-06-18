"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useDeviceCapability } from "@/hooks/useDeviceCapability";
import { StaticBackdrop } from "./StaticBackdrop";

const SceneCanvas = dynamic(() => import("./SceneCanvas"), {
  ssr: false,
  loading: () => <StaticBackdrop />,
});

export function CanvasRoot() {
  const cap = useDeviceCapability();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  // Until we know the device (and on reduced-motion / low-power devices),
  // show a cheap CSS backdrop instead of spinning up WebGL.
  if (!mounted || !cap.enable3D) return <StaticBackdrop />;

  return <SceneCanvas mobile={cap.isMobile} />;
}
