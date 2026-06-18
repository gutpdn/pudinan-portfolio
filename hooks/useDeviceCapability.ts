"use client";

import { useEffect, useState } from "react";

export type DeviceCapability = {
  /** coarse pointer / small screen */
  isMobile: boolean;
  /** few cores, low memory, or Save-Data on */
  lowPower: boolean;
  reducedMotion: boolean;
  /** convenience: render the full 3D experience? */
  enable3D: boolean;
};

const initial: DeviceCapability = {
  isMobile: false,
  lowPower: false,
  reducedMotion: false,
  enable3D: true,
};

export function useDeviceCapability(): DeviceCapability {
  const [cap, setCap] = useState<DeviceCapability>(initial);

  useEffect(() => {
    const compute = (): DeviceCapability => {
      const coarse = window.matchMedia("(pointer: coarse)").matches;
      const small = window.matchMedia("(max-width: 768px)").matches;
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const nav = navigator as Navigator & {
        deviceMemory?: number;
        connection?: { saveData?: boolean };
      };
      const cores = nav.hardwareConcurrency ?? 8;
      const memory = nav.deviceMemory ?? 8;
      const saveData = nav.connection?.saveData ?? false;

      const isMobile = coarse || small;
      const lowPower = cores <= 4 || memory <= 4 || saveData;

      return {
        isMobile,
        lowPower,
        reducedMotion,
        enable3D: !reducedMotion && !lowPower,
      };
    };

    setCap(compute());

    const queries = [
      "(pointer: coarse)",
      "(max-width: 768px)",
      "(prefers-reduced-motion: reduce)",
    ].map((q) => window.matchMedia(q));
    const onChange = () => setCap(compute());
    queries.forEach((mq) => mq.addEventListener("change", onChange));
    return () =>
      queries.forEach((mq) => mq.removeEventListener("change", onChange));
  }, []);

  return cap;
}
