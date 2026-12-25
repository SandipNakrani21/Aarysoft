"use client";

import { useEffect, useRef } from "react";
import { useMotionTier } from "@/hooks/useMotionTier";
import { SPRING_SOFT } from "@/lib/motion";
import { createSpring } from "@/lib/spring";

const INTERACTIVE = "a, button, [role='button'], summary, label, select";
const TEXT_ENTRY = "input, textarea, [contenteditable='true']";

/**
 * Every pointer-driven effect on the site, run from a single listener.
 *
 *  - A small ring trails the pointer and grows over things that can be
 *    clicked. The system cursor is never hidden, so precision, text
 *    selection and assistive cursor settings all keep working; the ring is
 *    purely an accent and is kept out of the way over text fields.
 *  - Cards get the pointer position as `--mx` / `--my`, which the
 *    `.card-box` spotlight in globals.css reads. Setting two custom
 *    properties costs far less than a React state update per card.
 *
 * Desktop with a precise pointer only. Touch devices and reduced-motion
 * visitors never mount the listener.
 */
function FullPointerEffects() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ring = { x: -100, y: -100, scale: 1 };
    const paint = () => { if (ref.current) ref.current.style.transform = `translate3d(${ring.x.toFixed(1)}px, ${ring.y.toFixed(1)}px, 0) scale(${ring.scale.toFixed(3)})`; };
    const follow = { stiffness: 520, damping: 42, mass: 0.4 };
    const x = createSpring((value) => { ring.x = value; paint(); }, follow);
    const y = createSpring((value) => { ring.y = value; paint(); }, follow);
    const scale = createSpring((value) => { ring.scale = value; paint(); }, { ...SPRING_SOFT, initial: 1, rest: 0.002 });
    const show = (visible: boolean) => { if (ref.current) ref.current.style.opacity = visible ? "1" : "0"; };
    let placed = false;

    let frame = 0;
    let last: PointerEvent | null = null;

    // All reads and writes happen once per frame, however often the pointer reports.
    const apply = () => {
      frame = 0;
      const event = last;
      if (!event) return;

      if (placed) { x.set(event.clientX); y.set(event.clientY); }
      else { x.jump(event.clientX); y.jump(event.clientY); placed = true; }

      const target = event.target as Element | null;
      if (target?.closest?.(TEXT_ENTRY)) {
        show(false);
        return;
      }
      show(true);

      const card = target?.closest?.(".card-box") as HTMLElement | null;
      scale.set(target?.closest?.(INTERACTIVE) ? 1.65 : card ? 1.25 : 1);

      if (card) {
        const box = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${event.clientX - box.left}px`);
        card.style.setProperty("--my", `${event.clientY - box.top}px`);
      }
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      last = event;
      if (!frame) frame = requestAnimationFrame(apply);
    };
    const onLeave = () => show(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      x.stop(); y.stop(); scale.stop();
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[70] -ml-4 -mt-4 h-8 w-8 rounded-full border border-[rgba(193,184,255,0.75)] opacity-0 transition-opacity duration-200"
    />
  );
}

export function PointerEffects() { return useMotionTier() === "full" ? <FullPointerEffects /> : null; }
