"use client";

import { staticImages } from "@/data/static-images";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { site } from "@/lib/site-config";
import { useMotionTier } from "@/hooks/useMotionTier";

const AnimatedBackdrop = dynamic(() => import("./AnimatedHeroBackground"), { ssr: false });

/** The static artwork paints first. Its animated layer follows once the page
 * has settled, or straight away if the visitor moves, scrolls or types. */
export function HeroBackground({ src = site.heroVideo }: { src?: string }) {
  const tier = useMotionTier();
  const [active, setActive] = useState(false);
  useEffect(() => {
    if (tier !== "full" || active) return;
    const activate = () => setActive(true);
    const events = ["pointermove", "scroll", "keydown"] as const;
    for (const event of events) window.addEventListener(event, activate, { once: true, passive: true });
    let timer = 0;
    const settle = () => { timer = window.setTimeout(activate, 2500); };
    if (document.readyState === "complete") settle(); else window.addEventListener("load", settle, { once: true });
    return () => { window.clearTimeout(timer); window.removeEventListener("load", settle); for (const event of events) window.removeEventListener(event, activate); };
  }, [tier, active]);
  return <>
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden bg-ink-900">
      <img {...staticImages.hero} loading="eager" className="object-cover" />
      <div className="absolute inset-0 bg-ink-900/50" />
    </div>
    {tier === "full" && active && <AnimatedBackdrop src={src} />}
  </>;
}
