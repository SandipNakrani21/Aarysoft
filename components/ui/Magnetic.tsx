"use client";

import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";
import { useMotionTier } from "@/hooks/useMotionTier";
import { SPRING_SOFT } from "@/lib/motion";
import { createSpring } from "@/lib/spring";

type Springs = { x: ReturnType<typeof createSpring>; y: ReturnType<typeof createSpring> };
const clamp = (value: number) => Math.max(-1, Math.min(1, value));

/**
 * Lets a primary call to action lean a few pixels toward the pointer.
 *
 * The pull is capped at `max` pixels however far the pointer travels across
 * the button, so it reads as the control acknowledging you rather than
 * following you. Desktop pointers only; elsewhere it is a plain wrapper.
 */
export function Magnetic({ children, className = "inline-flex", max = 6 }: { children: ReactNode; className?: string; max?: number }) {
  const enabled = useMotionTier() === "full";
  const ref = useRef<HTMLSpanElement>(null);
  const springs = useRef<Springs | null>(null);

  useEffect(() => {
    const element = ref.current;
    return () => {
      springs.current?.x.stop();
      springs.current?.y.stop();
      springs.current = null;
      element?.style.removeProperty("transform");
    };
  }, [enabled]);

  const start = () => {
    const lean = { x: 0, y: 0 };
    const paint = () => { if (ref.current) ref.current.style.transform = `translate3d(${lean.x.toFixed(2)}px, ${lean.y.toFixed(2)}px, 0)`; };
    return {
      x: createSpring((value) => { lean.x = value; paint(); }, SPRING_SOFT),
      y: createSpring((value) => { lean.y = value; paint(); }, SPRING_SOFT),
    };
  };

  const onMove = (event: PointerEvent<HTMLSpanElement>) => {
    if (event.pointerType !== "mouse") return;
    springs.current ??= start();
    const box = event.currentTarget.getBoundingClientRect();
    springs.current.x.set(clamp((event.clientX - (box.left + box.width / 2)) / (box.width / 2)) * max);
    springs.current.y.set(clamp((event.clientY - (box.top + box.height / 2)) / (box.height / 2)) * max * 0.6);
  };
  const reset = () => {
    springs.current?.x.set(0);
    springs.current?.y.set(0);
  };

  return <span ref={ref} className={className} onPointerMove={enabled ? onMove : undefined} onPointerLeave={enabled ? reset : undefined}>{children}</span>;
}