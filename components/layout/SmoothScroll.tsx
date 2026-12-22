"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import type Lenis from "lenis";
function focusTarget(target: HTMLElement, smooth: boolean) {
  if (!target.matches("a, button, input, select, textarea, [tabindex]")) target.tabIndex = -1;
  target.focus({ preventScroll: true });
  target.scrollIntoView({ behavior: smooth ? "smooth" : "instant", block: "start" });
}
/** Native scrolling preserves touch behavior and browser history restoration. */
export function SmoothScroll() {
  const pathname = usePathname();
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = (event.target as HTMLElement)?.closest?.("a");
      const href = anchor?.getAttribute("href");
      if (!href?.startsWith("#") || href === "#") return;
      let id: string;
      try { id = decodeURIComponent(href.slice(1)); } catch { return; }
      const target = document.getElementById(id);
      if (!target) return;
      event.preventDefault();
      if (location.hash !== href) history.pushState(null, "", href);
      focusTarget(target, !id.startsWith("field-") && id !== "main" && !matchMedia("(prefers-reduced-motion: reduce)").matches);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  useEffect(() => {
    if (!location.hash) return;
    let frame = 0;
    const applyHash = () => {
      if (!location.hash) return true;
      try {
        const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
        if (!target) return false;
        if (document.activeElement !== target && (!document.activeElement || document.activeElement === document.body)) {
          focusTarget(target, false);
        }
      } catch { /* Ignore malformed hashes. */ }
      return true;
    };
    // A client-navigation target may arrive in a later Suspense commit.
    const schedule = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(() => {
          frame = 0;
          applyHash();
        });
      });
    };
    const observer = new MutationObserver(schedule);
    observer.observe(document.body, { childList: true, subtree: true });
    // A deferred section can replace the initially focused server node.
    // Follow those commits until the visitor takes control; never move focus
    // back after they click or use the keyboard elsewhere.
    const stop = () => { cancelAnimationFrame(frame); observer.disconnect(); };
    document.addEventListener("pointerdown", stop, { once: true });
    document.addEventListener("keydown", stop, { once: true });
    document.addEventListener("wheel", stop, { once: true, passive: true });
    schedule();
    return () => {
      stop();
      document.removeEventListener("pointerdown", stop);
      document.removeEventListener("keydown", stop);
      document.removeEventListener("wheel", stop);
    };
  }, [pathname]);
  return null;
}
declare global { interface Window { __lenis?: Lenis; } }
