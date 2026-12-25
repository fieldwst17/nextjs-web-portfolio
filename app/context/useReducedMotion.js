"use client";
import { useSyncExternalStore } from "react";

const query = () => window.matchMedia("(prefers-reduced-motion: reduce)");

function subscribe(listener) {
  const media = query();
  media.addEventListener("change", listener);
  return () => media.removeEventListener("change", listener);
}

// Like the hook in motion/react, but false on the first render as on the
// server, so the page still matches the server HTML when it hydrates.
export const useReducedMotion = () =>
  useSyncExternalStore(subscribe, () => query().matches, () => false);
