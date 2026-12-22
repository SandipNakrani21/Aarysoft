"use client";

import { staticImages } from "@/data/static-images";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { site } from "@/lib/site-config";
import { useMotionTier } from "@/hooks/useMotionTier";

const AnimatedBackdrop = dynamic(() => import("./AnimatedHeroBackground"), { ssr: false });

/** The complete static artwork paints first; decoration loads when used. */
export function HeroBackground({ src = site.heroVideo }: { src?: string }) {
  const tier = useMotionTier();
  const [active, setActive] = useState(false);
  useEffect(() => {
    if (tier !== "full" || active) return;
    const activate = () => setActive(true);
    const events = ["pointermove", "scroll", "keydown"] as const;
    for (const event of events) window.addEventListener(event, activate, { once: true, passive: true });
    return () => { for (const event of events) window.removeEventListener(event, activate); };
  }, [tier, active]);
  return <>
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden bg-ink-900">
      <img {...staticImages.hero} className="hidden object-cover md:block" />
      <div className="absolute inset-0 bg-ink-900/50" />
    </div>
    {tier === "full" && active && <AnimatedBackdrop src={src} />}
  </>;
}
