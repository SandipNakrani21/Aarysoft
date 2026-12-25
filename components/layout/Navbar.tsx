"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { mainNav } from "@/data/navigation";
import { site } from "@/lib/site-config";
import { navigationIcon } from "@/components/ui/NavigationIcon";
import { TypewriterButton } from "@/components/ui/TypewriterButton";
import { MegaMenu } from "./MegaMenu";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/lib/utils";
import { ReadyButton } from "@/components/ui/ReadyButton";
import { useGlide } from "@/hooks/useGlide";
import { usePresence } from "@/hooks/usePresence";

/* Layers that can sit over the page without being its ground: the bar and the cookie notice. */
const OVERLAYS = "header, [aria-labelledby='cookie-title']";

export function Navbar() {
  const pathname = usePathname();
  const previousPathname = useRef(pathname);
  const [scrolled, setScrolled] = useState(false);
  /* Every page opens on the Deep Black ground, so start there and measure. */
  const [overDark, setOverDark] = useState(true);
  const [open, setOpen] = useState(false);
  /* Label of the desktop mega menu currently open, if any. */
  const [menu, setMenu] = useState<string | null>(null);
  /* Label of the mobile accordion group currently expanded, if any. */
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  /*
   * Two things follow the scroll position: whether the bar has elevated,
   * and what kind of ground is currently behind it.
   *
   * The bar is thin frosted glass, so the section underneath decides
   * whether it reads light or dark. An IntersectionObserver watches every
   * `.dark-section` against a one-pixel line through the middle of the bar:
   * intersection results determine the palette without reading layout during hydration or scrolling.
   * The cookie notice is not a section, so it is never
   * mistaken for the ground.
   */
  useEffect(() => {
    const LINE = 40; // the middle of the bar, docked or floating
    let lastScrolled: boolean | null = null;
    let darks: Element[] = [];

    let observer: IntersectionObserver | null = null;
    const findDarks = () =>
      [...document.querySelectorAll(".dark-section")].filter((el) => !el.closest(OVERLAYS));

    // (Re)attach the observer. Re-run whenever the set of dark sections has
    // changed: hydration can swap a section for a new element, and an
    // observer left on the old, detached one would never fire again.
    const watch = (list = findDarks()) => {
      observer?.disconnect();
      darks = list;
      const underNavbar = new Set<Element>();
      const nextObserver = new IntersectionObserver((entries) => {
        if (observer !== nextObserver) return;
        for (const entry of entries) {
          if (entry.isIntersecting) underNavbar.add(entry.target);
          else underNavbar.delete(entry.target);
        }
        setOverDark(underNavbar.size > 0);
      }, {
        rootMargin: `-${LINE}px 0px -${Math.max(0, window.innerHeight - LINE - 1)}px 0px`,
      });
      observer = nextObserver;
      darks.forEach((el) => nextObserver.observe(el));
      if (!darks.length) setOverDark(false);
    };

    const checkTargets = () => {
      const current = findDarks();
      if (current.length !== darks.length || current.some((el, i) => el !== darks[i])) watch(current);
    };

    // Refresh the observed elements when scrolling settles in case a section was replaced.
    let rest = 0;
    const onScroll = () => {
      const next = window.scrollY > 16;
      if (next !== lastScrolled) {
        lastScrolled = next;
        setScrolled(next);
      }
      window.clearTimeout(rest);
      rest = window.setTimeout(checkTargets, 120);
    };

    onScroll();
    watch();
    window.addEventListener("scroll", onScroll, { passive: true });
    // The band depends on the window height; sections can mount after a moment.
    const onResize = () => watch();
    window.addEventListener("resize", onResize);
    const settle = window.setTimeout(checkTargets, 600);

    return () => {
      window.clearTimeout(settle);
      window.clearTimeout(rest);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      observer?.disconnect();
    };
    /* Re-watch on navigation: the new page has its own sections. */
  }, [pathname]);

  /* Close every menu whenever the route changes. */
  useEffect(() => {
    // A replayed click can arrive before mount effects. Only navigation,
    // not the initial effect, should close a menu the visitor just opened.
    if (previousPathname.current === pathname) return;
    previousPathname.current = pathname;
    setOpen(false);
    setMenu(null);
  }, [pathname]);

  /* Modal focus, background isolation and scroll-lock cleanup. */
  useEffect(() => {
    if (!open) return;
    const trigger = triggerRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const background = [...document.querySelectorAll<HTMLElement>("body > main, body > footer, body > header")];
    const previous = background.map(el => el.inert);
    background.forEach(el => { el.inert = true; });
    const frame = requestAnimationFrame(() => dialogRef.current?.querySelector<HTMLElement>("button, a")?.focus());
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Tab") return;
      const controls = [...(dialogRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex="0"]') ?? [])].filter(el => el.getClientRects().length > 0);
      const first = controls[0]; const last = controls[controls.length - 1];
      if (!first) { event.preventDefault(); return; }
      if (!dialogRef.current?.contains(document.activeElement) || (event.shiftKey && document.activeElement === first)) {
        event.preventDefault(); (event.shiftKey ? last : first).focus();
      } else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;
      background.forEach((el,i) => { el.inert = previous[i]; });
      document.removeEventListener("keydown", onKey);
      if (trigger?.getClientRects().length) trigger.focus();
    };
  }, [open]);
  useEffect(() => {
    const desktop = matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => { if (desktop.matches) setOpen(false); };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  /* Escape closes either menu. */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      setMenu(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  /*
   * Hover intent for the mega menu: opening is immediate, closing waits a
   * beat so a pointer crossing from the link to the panel, or clipping a
   * corner on the way, does not snap it shut.
   */
  const cancelClose = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = null;
  }, []);
  const openMenu = useCallback(
    (label: string) => {
      cancelClose();
      setMenu(label);
    },
    [cancelClose],
  );
  const closeMenuSoon = useCallback(() => {
    cancelClose();
    closeTimer.current = setTimeout(() => setMenu(null), 140);
  }, [cancelClose]);
  useEffect(() => cancelClose, [cancelClose]);

  /* The last open menu stays rendered while its panel folds away. */
  const [shownMenu, setShownMenu] = useState(menu);
  if (menu && menu !== shownMenu) setShownMenu(menu);
  const mega = usePresence(menu !== null);
  const drawer = usePresence(open);
  const activeMenu = mega.mounted ? mainNav.find((item) => item.label === (menu ?? shownMenu) && item.menu) : undefined;

  /* The underline slides to the new page's link. */
  const linksRef = useRef<HTMLUListElement>(null);
  const underlineRef = useRef<HTMLSpanElement>(null);
  useGlide(underlineRef, linksRef, pathname);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  /* Light text whenever the ground behind the bar is dark, docked or not. */
  const lightText = overDark && !open;

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-[var(--radius-sm)] focus:bg-ink-900 focus:px-4 focus:py-2.5 focus:text-[0.9375rem] focus:text-white"
      >
        Skip to main content
      </a>

      {/*
       * At the top the bar is flush and transparent. Once the page moves it
       * detaches into a floating pill: inset from every edge, fully rounded
       * and elevated, so it reads as a control sitting over the page rather
       * than a band stuck to it.
       */}
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all motion-reduce:transition-none duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
          scrolled && "pt-3 md:pt-4",
        )}
      >
        <div className="container-x">
          {/*
           * The pill's negative margin cancels its own padding, so it grows
           * outward into the page gutter while the logo and links stay on the
           * same vertical line as the content below. Nothing shifts sideways
           * when the bar docks.
           */}
          <nav
            aria-label="Main"
            className={cn(
              "relative flex h-[var(--nav-h)] items-center justify-between gap-4 xl:gap-6 transition-all motion-reduce:transition-none duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
              scrolled
                ? "nav-gloss -mx-3 rounded-full px-3 sm:-mx-5 sm:px-5 md:-mx-7 md:px-7"
                : "border border-transparent bg-transparent",
            )}
          >
            <div className="nav-in shrink-0">
              {/* Full lockup; a touch taller so "TECHNOLOGIES" stays legible. */}
              {/* The open mobile menu is white, so it always takes the black word. */}
              <Logo
                variant="header"
                onDark={lightText && !open}
                priority
                imageClassName="h-14"
              />
            </div>

          <ul ref={linksRef} className="hidden items-center lg:flex xl:gap-1">
            {mainNav.map((item, i) => {
              const hasMenu = Boolean(item.menu);
              const expanded = menu === item.label;
              return (
                <li
                  key={item.href}
                  className="nav-in relative flex items-center"
                  style={{ animationDelay: `${0.1 + i * 0.04}s` }}
                  onMouseEnter={hasMenu ? () => openMenu(item.label) : closeMenuSoon}
                  onMouseLeave={hasMenu ? closeMenuSoon : undefined}
                >
                  <Link
                    href={item.href}
                    prefetch={false}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    data-text={item.label}
                    className={cn(
                      /* Slightly tighter below xl, where the bar is at its fullest. */
                      "link-gradient relative rounded-[var(--radius-sm)] py-2 text-[1rem] font-medium xl:text-[1.125rem] transition-colors motion-reduce:transition-none duration-200",
                      hasMenu ? "pl-2 pr-0.5 xl:pl-3.5" : "px-2 xl:px-3.5",
                      /* Solid white over dark ground, solid black over light; the active page is marked by its underline. */
                      lightText ? "text-white" : "link-gradient-light text-ink-900",
                    )}
                  >
                    {item.label}
                    {isActive(item.href) && (
                      <span
                        ref={underlineRef}
                        aria-hidden="true"
                        className={cn(
                          "bg-gradient-primary absolute -bottom-0.5 h-[2px] rounded-full",
                          hasMenu ? "left-2 right-0.5 xl:left-3.5" : "inset-x-2 xl:inset-x-3.5",
                        )}
                      />
                    )}
                  </Link>

                  {/* The chevron is the keyboard and touch way into the menu. */}
                  {hasMenu && (
                    <ReadyButton
                      type="button"
                      aria-expanded={expanded}
                      aria-controls="nav-mega"
                      aria-label={`${expanded ? "Hide" : "Show"} ${item.label} menu`}
                      onClick={() => (expanded ? setMenu(null) : openMenu(item.label))}
                      className={cn(
                        "mr-1 inline-flex h-7 w-6 items-center justify-center rounded-md transition-colors motion-reduce:transition-none xl:mr-2",
                        lightText ? "text-white" : "text-ink-900",
                      )}
                    >
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 transition-transform motion-reduce:transition-none duration-300",
                          expanded && "rotate-180",
                        )}
                        aria-hidden="true"
                      />
                    </ReadyButton>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="nav-in flex items-center gap-2" style={{ animationDelay: "0.35s" }}>
            {/* Wrapper handles the breakpoint: `hidden` on the button itself
                would lose to the `inline-flex` in the button base styles. */}
            <span className="hidden sm:block">
              <TypewriterButton variant={lightText ? "onDark" : "primary"} />
            </span>

            <ReadyButton
              type="button"
              onClick={() => setOpen((v) => !v)}
              ref={triggerRef}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className={cn(
                "inline-flex h-12 w-12 items-center justify-center rounded-[var(--radius-sm)] border transition-colors motion-reduce:transition-none lg:hidden",
                lightText
                  ? "border-[rgba(193,184,255,0.3)] text-white hover:bg-white/10"
                  : "border-ink-200 text-ink-900 hover:bg-ink-100",
              )}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </ReadyButton>
          </div>

            {/*
             * Mega menu. It hangs from the whole bar rather than its own
             * trigger, so every menu opens at the same place and width. The
             * transparent top padding bridges the gap from the link, so the
             * pointer can travel down into the panel without closing it.
             */}

              {activeMenu?.menu && (
                <div
                  key="mega"
                  id="nav-mega"
                  onMouseEnter={cancelClose}
                  onMouseLeave={closeMenuSoon}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node)) closeMenuSoon();
                  }}
                  onFocus={cancelClose}
                  data-closing={mega.closing || undefined}
                  className="nav-unfold absolute inset-x-0 top-full hidden pt-3 lg:block"
                >
                  <MegaMenu
                    label={activeMenu.label}
                    href={activeMenu.href}
                    menu={activeMenu.menu}
                    onNavigate={() => setMenu(null)}
                  />
                </div>
              )}

          </nav>
        </div>
      </header>


        {drawer.mounted && (
          <div
            id="mobile-menu"
            data-closing={drawer.closing || undefined}
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="Main navigation"
            onClick={(event) => {
              if ((event.target as HTMLElement).closest("a")) setOpen(false);
            }}
            className="drawer-in fixed inset-0 z-[60] flex flex-col bg-white pt-[var(--nav-h)] lg:hidden"
          >
            <button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="absolute right-4 top-4 z-10 flex h-12 w-12 items-center justify-center rounded-md border border-ink-200 text-ink-900"><X aria-hidden="true" className="h-5 w-5" /></button>
            <div className="absolute left-5 top-4 z-10">
              <Logo variant="header" imageClassName="h-12" />
            </div>
            <div className="brand-grid pointer-events-none absolute inset-0 opacity-60" />

            <div className="container-x relative flex flex-1 flex-col overflow-y-auto pb-10 pt-8">
              <ul className="flex flex-col">
                {mainNav.map((item, i) => {
                  const groupOpen = mobileGroup === item.label;
                  return (
                    <li
                      key={item.href}
                      className="nav-settle border-b border-ink-200"
                      style={{ animationDelay: `${0.06 + i * 0.045}s` }}
                    >
                      <div className="flex items-center justify-between gap-4">
                        <Link
                          href={item.href}
                          onClick={() => setOpen(false)}
                          className="flex-1 py-4 font-display text-3xl tracking-[-0.03em] text-ink-900"
                        >
                          {item.label}
                        </Link>
                        {item.menu ? (
                          <button
                            type="button"
                            aria-expanded={groupOpen}
                            aria-controls={`mobile-group-${i}`}
                            aria-label={`${groupOpen ? "Hide" : "Show"} ${item.label} links`}
                            onClick={() => setMobileGroup(groupOpen ? null : item.label)}
                            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink-200 text-ink-900 transition-colors motion-reduce:transition-none hover:bg-ink-100"
                          >
                            <ChevronDown
                              className={cn(
                                "h-5 w-5 transition-transform motion-reduce:transition-none duration-300",
                                groupOpen && "rotate-180",
                              )}
                              aria-hidden="true"
                            />
                          </button>
                        ) : (
                          <span className="text-xs text-ink-500">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                        )}
                      </div>


                        {item.menu && (
                          <div id={`mobile-group-${i}`} inert={!groupOpen} data-open={groupOpen || undefined} className="mobile-group">
                            <ul className="grid gap-0.5 pb-4">
                              {item.menu.items.map((sub) => {
                                const Icon = navigationIcon(sub.icon);
                                return (
                                  <li key={sub.href}>
                                    <Link
                                      href={sub.href}
                                      onClick={() => setOpen(false)}
                                      className="flex items-center gap-3 rounded-[var(--radius-sm)] px-2 py-2.5 text-[1rem] text-ink-700 transition-colors motion-reduce:transition-none hover:bg-lavender-faint hover:text-ink-900"
                                    >
                                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-lavender-soft text-ink-700">
                                        <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                                      </span>
                                      {sub.label}
                                    </Link>
                                  </li>
                                );
                              })}
                            </ul>
                          </div>
                        )}

                    </li>
                  );
                })}
              </ul>

              <div className="mt-auto pt-10">
                <TypewriterButton size="lg" className="w-full" />
                <a
                  href={`mailto:${site.contact.email}`}
                  className="mt-5 block text-center text-[0.9375rem] text-ink-500"
                >
                  {site.contact.email}
                </a>
              </div>
            </div>
          </div>
        )}

    </>
  );
}
