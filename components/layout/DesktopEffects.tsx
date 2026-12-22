"use client";

import dynamic from "next/dynamic";
import { useMotionTier } from "@/hooks/useMotionTier";
import { useEffect, useState } from "react";

const PointerEffects = dynamic(() => import("@/components/ui/PointerEffects").then((module) => module.PointerEffects), { ssr: false });
const ScrollProgress = dynamic(() => import("@/components/ui/ScrollProgress").then((module) => module.ScrollProgress), { ssr: false });

export function DesktopEffects() {
  const tier = useMotionTier();
  const [pointerReady, setPointerReady] = useState(false);
  const [scrollReady, setScrollReady] = useState(false);
  useEffect(() => {
    const activate = () => setScrollReady(true);
    window.addEventListener("scroll", activate, { once: true, passive: true });
    return () => window.removeEventListener("scroll", activate);
  }, []);
  useEffect(() => {
    if (tier !== "full" || pointerReady) return;
    // The decorative cursor has no work to do until a mouse is used.
    const activate = (event: PointerEvent) => {
      if (event.pointerType === "mouse") setPointerReady(true);
    };
    window.addEventListener("pointermove", activate, { passive: true });
    return () => window.removeEventListener("pointermove", activate);
  }, [tier, pointerReady]);
  if (tier !== "full") return null;
  return <>{scrollReady && <ScrollProgress />}{pointerReady && <PointerEffects />}</>;
}
