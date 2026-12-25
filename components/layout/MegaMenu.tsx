"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useGlide } from "@/hooks/useGlide";
import type { NavLink } from "@/data/navigation";
import { navigationIcon } from "@/components/ui/NavigationIcon";
import { cn } from "@/lib/utils";

type Menu = NonNullable<NavLink["menu"]>;

/**
 * The desktop mega menu panel, in three parts:
 *
 *  - the group's intro and a "view all" link,
 *  - a compact list of its pages, with a highlight that follows link to
 *    link under the pointer or keyboard focus,
 *  - a dark preview card that follows that same highlight, showing the
 *    item's icon, full description and a link through.
 *
 * The contents settle in on a short stagger, and the panel eases to its new
 * height when switching between menus. Reduced motion skips all of it.
 */
export function MegaMenu({
  label,
  href,
  menu,
  onNavigate,
}: {
  label: string;
  href: string;
  menu: Menu;
  onNavigate: () => void;
}) {
  const [focus, setFocus] = useState(0);
  // A new menu starts with its first item in the preview.
  useEffect(() => setFocus(0), [label]);

  const current = menu.items[Math.min(focus, menu.items.length - 1)];
  const CurrentIcon = navigationIcon(current.icon);

  const listRef = useRef<HTMLUListElement>(null);
  const markerRef = useRef<HTMLSpanElement>(null);
  useGlide(markerRef, listRef, `${label}-${focus}`, 320);

  const panelRef = useRef<HTMLDivElement>(null);
  const height = useRef(0);
  useLayoutEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    const next = panel.offsetHeight;
    if (height.current && height.current !== next && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      panel.animate([{ height: `${height.current}px` }, { height: `${next}px` }], { duration: 400, easing: "cubic-bezier(0.16, 1, 0.3, 1)" });
    }
    height.current = next;
  }, [label]);

  return (
    <div
      ref={panelRef}
      className="overflow-hidden rounded-[0_var(--card-r)_0_var(--card-r)] border border-ink-200/70 bg-white shadow-[0_30px_70px_-24px_rgba(13,12,21,0.4)]"
    >

        <div
          key={label}
          className="grid grid-cols-12 gap-4 p-3"
        >
          {/* Intro */}
          <div
            className="nav-settle col-span-3 flex flex-col rounded-[0_16px_0_16px] bg-lavender-faint p-6"
          >
            <span className="inline-flex items-center gap-2.5 text-[0.75rem] font-medium uppercase tracking-[0.18em] text-ink-500">
              <span aria-hidden="true" className="h-px w-6 bg-gradient-primary" />
              {label}
            </span>
            <p className="mt-4 text-[1rem] leading-relaxed text-ink-700">{menu.intro}</p>
            <Link
              href={href}
              onClick={onNavigate}
              className="group/all mt-auto inline-flex items-center gap-2 pt-8 text-[0.9375rem] font-semibold text-ink-900"
            >
              <span className="link-gradient-light" data-text={`View all ${label.toLowerCase()}`}>
                View all {label.toLowerCase()}
              </span>
              <ArrowRight
                className="h-4 w-4 transition-transform motion-reduce:transition-none duration-300 group-hover/all:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* Links, with a highlight that glides between them */}
          <ul
            ref={listRef}
            className="col-span-6 grid content-start grid-cols-2 gap-1 py-1"
          >
            {menu.items.map((sub, i) => {
              const Icon = navigationIcon(sub.icon);
              const on = i === focus;
              return (
                <li key={sub.href} className="nav-settle relative" style={{ animationDelay: `${0.08 + (i + 1) * 0.03}s` }}>
                  {on && (
                    <span
                      ref={markerRef}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-[0_14px_0_14px] bg-lavender-faint"
                    />
                  )}
                  <Link
                    href={sub.href}
                    onClick={onNavigate}
                    onMouseEnter={() => setFocus(i)}
                    onFocus={() => setFocus(i)}
                    className="relative flex items-center gap-3 rounded-[0_14px_0_14px] px-3 py-2.5 outline-none"
                  >
                    <span
                      className={cn(
                        "flex h-9 w-9 shrink-0 items-center justify-center rounded-[0_10px_0_10px] transition-colors motion-reduce:transition-none duration-300",
                        on ? "bg-ink-900 text-white" : "bg-gradient-primary text-ink-900",
                      )}
                    >
                      <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <span
                      className={cn(
                        "text-[0.9375rem] font-medium leading-snug transition-[color,transform] motion-reduce:transition-none duration-300",
                        on ? "translate-x-0.5 text-ink-900" : "text-ink-700",
                      )}
                    >
                      {sub.label}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Preview of the highlighted item */}
          <div
            className="nav-settle dark-section relative col-span-3 flex min-h-[15rem] flex-col overflow-hidden rounded-[0_16px_0_16px] bg-ink-900 p-6 text-white"
            style={{ backgroundColor: "var(--color-black)" }}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-30 soft-glow"
              style={{ background: "var(--gradient-primary)" }}
            />

              <div
                key={current.href}
                className="nav-settle relative flex flex-1 flex-col"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-[0_14px_0_14px] bg-gradient-primary text-ink-900">
                  <CurrentIcon className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" />
                </span>
                <p className="text-gradient mt-5 w-fit text-lg font-semibold leading-snug">{current.label}</p>
                {current.description && (
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-300">{current.description}</p>
                )}
                <Link
                  href={current.href}
                  onClick={onNavigate}
                  tabIndex={-1}
                  className="group/open mt-auto inline-flex items-center gap-2 pt-6 text-[0.9375rem] font-medium text-white"
                >
                  Open
                  <ArrowRight
                    className="h-4 w-4 transition-transform motion-reduce:transition-none duration-300 group-hover/open:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>

          </div>

          {/* Footer strip */}
          <div
            className="nav-settle col-span-12 flex items-center justify-between rounded-[0_14px_0_14px] border-t border-ink-100 px-3 pb-1 pt-3 text-[0.9375rem]"
          >
            <span className="text-ink-500">Not sure where to start?</span>
            <Link
              href="/contact"
              onClick={onNavigate}
              className="group/talk inline-flex items-center gap-2 font-medium text-ink-900"
            >
              Talk to us
              <ArrowRight
                className="h-4 w-4 transition-transform motion-reduce:transition-none duration-300 group-hover/talk:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

    </div>
  );
}
