"use client";

import { useLayoutEffect, useRef, type RefObject } from "react";

/** Slides a marker from where it last sat to its new place, inside `within`. */
export function useGlide(marker: RefObject<HTMLElement | null>, within: RefObject<HTMLElement | null>, key: unknown, duration = 450) {
  const last = useRef<{ x: number; y: number; width: number; height: number } | null>(null);
  useLayoutEffect(() => {
    const element = marker.current;
    const base = within.current?.getBoundingClientRect();
    if (!element || !base) { last.current = null; return; }
    const box = element.getBoundingClientRect();
    const next = { x: box.left - base.left, y: box.top - base.top, width: box.width, height: box.height };
    const from = last.current;
    last.current = next;
    if (!from || !box.width || !from.width || (from.x === next.x && from.y === next.y) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    element.animate([
      { transformOrigin: "0 0", transform: `translate(${from.x - next.x}px, ${from.y - next.y}px) scale(${from.width / next.width}, ${from.height / next.height})` },
      { transformOrigin: "0 0", transform: "none" },
    ], { duration, easing: "cubic-bezier(0.16, 1, 0.3, 1)" });
  }, [marker, within, key, duration]);
}
