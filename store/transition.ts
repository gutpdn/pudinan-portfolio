"use client";

import { create } from "zustand";

export type TransitionRect = {
  x: number;
  y: number;
  width: number;
  height: number;
};

type Phase = "idle" | "expanding" | "covering";

type TransitionState = {
  phase: Phase;
  rect: TransitionRect | null;
  gradient: [string, string] | null;
  slug: string | null;
  /** Begin a tile → case-study expand from the clicked tile's rect. */
  start: (
    rect: TransitionRect,
    gradient: [string, string],
    slug: string
  ) => void;
  /** Overlay has reached full screen (covering the viewport). */
  cover: () => void;
  /** Destination page is ready — fade the overlay away. */
  clear: () => void;
};

export const useTransition = create<TransitionState>((set) => ({
  phase: "idle",
  rect: null,
  gradient: null,
  slug: null,
  start: (rect, gradient, slug) =>
    set({ phase: "expanding", rect, gradient, slug }),
  cover: () => set({ phase: "covering" }),
  clear: () => set({ phase: "idle", rect: null, gradient: null, slug: null }),
}));
