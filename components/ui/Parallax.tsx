"use client";

import { useEffect, useRef, type ReactNode, type RefObject } from "react";
import { useMotionTier } from "@/hooks/useMotionTier";
import { SPRING_SCROLL } from "@/lib/motion";
import { createSpring } from "@/lib/spring";

const clamp = (value: number) => Math.max(0, Math.min(1, value));

/**
 * Drives a spring from an element's position in the viewport.
 *
 * Desktop only: on touch devices and under reduced motion nothing is bound
 * to scroll. Elsewhere the element is measured only while it is near the
 * viewport, so a page does no scroll work for panels that are out of view.
 */
function useScrollSpring(
  ref: RefObject<HTMLElement | null>,
  measure: (element: HTMLElement) => number,
  apply: (value: number) => void,
  clear: () => void,
  rest: number,
) {
  const enabled = useMotionTier() === "full";
  const callbacks = useRef({ measure, apply, clear });
  useEffect(() => { callbacks.current = { measure, apply, clear }; });

  useEffect(() => {
    const element = ref.current;
    if (!enabled || !element) return;
    const spring = createSpring((value) => callbacks.current.apply(value), { ...SPRING_SCROLL, rest });
    let frame = 0;
    let started = false;
    const update = () => {
      frame = 0;
      const value = callbacks.current.measure(element);
      if (started) spring.set(value);
      else spring.jump(value);
      started = true;
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const detach = () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
    const observer = new IntersectionObserver(([entry]) => {
      detach();
      if (!entry.isIntersecting) return;
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule);
      schedule();
    }, { rootMargin: "160px 0px" });
    observer.observe(element);
    return () => {
      observer.disconnect();
      detach();
      cancelAnimationFrame(frame);
      spring.stop();
      callbacks.current.clear();
    };
  }, [enabled, ref, rest]);
}

/**
 * Subtle parallax tied to the element's own scroll progress.
 * Kept small on purpose — large offsets read as a gimmick and cause layout
 * surprises on short viewports.
 */
export function Parallax({ children, offset = 60, className, innerClassName }: {
  children?: ReactNode;
  /** Pixels of travel across the full scroll range. Negative reverses it. */
  offset?: number;
  className?: string;
  innerClassName?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  useScrollSpring(
    ref,
    (element) => {
      const { top, height } = element.getBoundingClientRect();
      return offset * (1 - 2 * clamp((window.innerHeight - top) / (window.innerHeight + height)));
    },
    (value) => { if (inner.current) inner.current.style.transform = `translate3d(0, ${value.toFixed(2)}px, 0)`; },
    () => inner.current?.style.removeProperty("transform"),
    0.1,
  );
  return <div ref={ref} className={className}><div ref={inner} className={innerClassName}>{children}</div></div>;
}

/**
 * Scroll-linked entrance for large panels: the block settles from a slightly
 * smaller scale to full size as it travels into view, so the growth tracks
 * the reader's own scrolling rather than playing on a timer.
 */
export function ScrollScale({ children, from = 0.96, className }: { children: ReactNode; from?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useScrollSpring(
    ref,
    (element) => {
      // Scaling from the bottom edge leaves that edge still, so the layout
      // top can be recovered while the panel is scaled.
      const top = element.getBoundingClientRect().bottom - element.offsetHeight;
      return from + (1 - from) * clamp((window.innerHeight - top) / (window.innerHeight * 0.45));
    },
    (value) => { if (ref.current) ref.current.style.transform = value === 1 ? "none" : `scale(${value.toFixed(4)})`; },
    () => ref.current?.style.removeProperty("transform"),
    0.0002,
  );
  return <div ref={ref} className={className} style={{ transformOrigin: "50% 100%" }}>{children}</div>;
}