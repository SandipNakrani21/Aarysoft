/** Shared spring settings, so pointer and scroll effects feel like one system. */

/** Pointer-driven motion: settles quickly, never overshoots visibly. */
export const SPRING_SOFT = { stiffness: 150, damping: 20, mass: 0.4 } as const;
/** Smooths scroll-linked values without lagging behind the page. */
export const SPRING_SCROLL = { stiffness: 90, damping: 26 } as const;
