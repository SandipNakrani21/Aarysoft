"use client";

import { useEffect, useRef } from "react";
import { createSpring } from "@/lib/spring";

/** Thin gradient bar showing read progress, pinned above the navigation. */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const spring = createSpring((value) => { if (ref.current) ref.current.style.transform = `scaleX(${value.toFixed(4)})`; }, { stiffness: 140, damping: 28, rest: 0.0005 });
    let frame = 0;
    const update = () => {
      frame = 0;
      const range = document.documentElement.scrollHeight - window.innerHeight;
      spring.set(range > 0 ? window.scrollY / range : 0);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => { cancelAnimationFrame(frame); spring.stop(); window.removeEventListener("scroll", schedule); window.removeEventListener("resize", schedule); };
  }, []);
  return <div ref={ref} aria-hidden="true" style={{ transform: "scaleX(0)" }} className="bg-gradient-primary fixed inset-x-0 top-0 z-[60] h-[5px] origin-left" />;
}
