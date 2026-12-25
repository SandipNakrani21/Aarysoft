"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

const EASE = "cubic-bezier(0.16, 1, 0.3, 1)";
const UNITS = "[data-rise], [data-rise-item], [data-rise-lines], [data-count]";
const OFFSETS: Record<string, string> = { bottom: "0, 24px", top: "0, -48px", left: "-64px, 0", right: "64px, 0" };
const number = (value: string | undefined, fallback: number) => value === undefined || value === "" ? fallback : Number(value);

function enter(element: HTMLElement, transform: string, seconds: number, delay: number) {
  element.animate([{ opacity: 0, transform }, { opacity: 1, transform: "none" }], { duration: seconds * 1000, delay: delay * 1000, easing: EASE, fill: "backwards" });
}

/** Runs the number up to its published total, then restores that exact text. */
function count(element: HTMLElement) {
  const text = element.firstChild;
  if (!text) return;
  const { count: total, countPrefix = "", countSuffix = "", countDuration } = element.dataset;
  const literal = text.nodeValue;
  const length = number(countDuration, 1.8) * 1000;
  let start = 0;
  const tick = (now: number) => {
    start ||= now;
    const progress = Math.min((now - start) / length, 1);
    text.nodeValue = progress === 1 ? literal : `${countPrefix}${Math.floor(Number(total) * progress)}${countSuffix}`;
    if (progress < 1 && element.isConnected) requestAnimationFrame(tick);
    else text.nodeValue = literal;
  };
  requestAnimationFrame(tick);
}

function play(element: HTMLElement, order: number) {
  const data = element.dataset;
  if (data.count !== undefined) return count(element);
  if (data.riseLines !== undefined) {
    element.querySelectorAll<HTMLElement>("[data-rise-line]").forEach((line, i) =>
      line.animate([{ transform: "translateY(110%)" }, { transform: "none" }], { duration: 900, delay: i * 85, easing: EASE, fill: "backwards" }));
    element.querySelector("[data-rise-rule]")?.animate([{ transform: "scaleX(0)" }, { transform: "none" }], { duration: 1100, delay: 200, easing: EASE, fill: "backwards" });
    return;
  }
  if (data.riseItem !== undefined) {
    const group = element.closest<HTMLElement>("[data-rise-group]")?.dataset;
    enter(element, `translate(${OFFSETS[group?.riseGroup ?? "bottom"]})`, 0.75, 0.05 + order * number(group?.riseStagger, 0.08));
    return;
  }
  const distance = number(data.riseDistance, 24);
  const from = { up: `translateY(${distance}px)`, down: `translateY(${-distance}px)`, left: `translateX(${distance}px)`, right: `translateX(${-distance}px)`, scale: "scale(0.96)", none: "none" }[data.rise ?? "up"] ?? "none";
  enter(element, from, number(data.riseDuration, 0.75), number(data.riseDelay, 0));
}

/**
 * Plays every scroll entrance on the site from one observer.
 *
 * The HTML is complete and visible without this. Only content still below
 * the screen is held back, and it is released the moment it scrolls in, is
 * focused, or motion is turned off, so nothing can be left hidden.
 */
export function MotionController() {
  const pathname = usePathname();
  const previous = useRef(pathname);

  // Each new page eases in after the first, which must paint immediately.
  useEffect(() => {
    if (previous.current === pathname) return;
    previous.current = pathname;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.getElementById("main")?.animate([{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "none" }], { duration: 500, easing: EASE });
  }, [pathname]);

  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    if (preference.matches) return;
    let observer: IntersectionObserver | undefined;

    const release = (element: HTMLElement) => { observer?.unobserve(element); delete element.dataset.wait; };
    const start = () => {
      observer = new IntersectionObserver((entries) => {
        const order = new Map<Element | null, number>();
        for (const { target, isIntersecting, boundingClientRect } of entries) {
          const element = target as HTMLElement;
          const waiting = element.dataset.wait !== undefined;
          if (isIntersecting) {
            const group = element.closest("[data-rise-group]");
            const position = order.get(group) ?? 0;
            order.set(group, position + 1);
            release(element);
            if (waiting || element.dataset.count !== undefined) play(element, position);
          } else if (!waiting) {
            // Sections skipped by content-visibility report an empty box.
            if (boundingClientRect.top >= window.innerHeight || boundingClientRect.height === 0) element.dataset.wait = "";
            else if (boundingClientRect.bottom < 0) observer?.unobserve(element);
          }
        }
      }, { rootMargin: "0px 0px -6% 0px" });
      document.querySelectorAll<HTMLElement>(`:is(main, footer) :is(${UNITS})`).forEach((element) => observer?.observe(element));
    };
    const idle = window.requestIdleCallback ? window.requestIdleCallback(start, { timeout: 800 }) : window.setTimeout(start, 120);

    const showAll = () => { observer?.disconnect(); document.querySelectorAll<HTMLElement>("[data-wait]").forEach((element) => { delete element.dataset.wait; }); };
    const onFocus = (event: FocusEvent) => {
      for (let element = (event.target as Element | null)?.closest?.<HTMLElement>("[data-wait], [data-rise-group]"); element; element = element.parentElement?.closest<HTMLElement>("[data-wait]")) release(element);
    };
    document.addEventListener("focusin", onFocus);
    preference.addEventListener("change", showAll);
    return () => {
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle); else window.clearTimeout(idle);
      document.removeEventListener("focusin", onFocus);
      preference.removeEventListener("change", showAll);
      showAll();
    };
  }, [pathname]);

  return null;
}
