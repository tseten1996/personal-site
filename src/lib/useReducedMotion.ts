"use client";

import { useSyncExternalStore } from "react";

const preference = typeof window === "undefined"
  ? null
  : window.matchMedia("(prefers-reduced-motion: reduce)");

function subscribe(update: () => void) {
  preference?.addEventListener("change", update);
  return () => preference?.removeEventListener("change", update);
}

// Match the static HTML during hydration, then respond to the device preference.
// The media rule in globals.css keeps the content visible before JS starts.
export function useReducedMotion() {
  return useSyncExternalStore(subscribe, () => preference?.matches ?? false, () => false);
}
