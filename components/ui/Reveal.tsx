import type { ElementType, HTMLAttributes, ReactNode } from "react";

/** `scale` grows in from 96%, for visuals and panels rather than copy. */
type Direction = "up" | "down" | "left" | "right" | "scale" | "none";

type RevealProps = {
  children: ReactNode;
  /** Entry direction. Defaults to a subtle upward fade. */
  direction?: Direction;
  /** Seconds to wait once the element is in view. */
  delay?: number;
  duration?: number;
  /** Travel distance in pixels. */
  distance?: number;
  /** Render as a different element, e.g. "li" or "section". */
  as?: ElementType;
} & HTMLAttributes<HTMLElement>;

/** Marks content for a scroll entrance. MotionController plays it, so the
 * server HTML stays complete and visible, and nothing here needs hydration. */
export function Reveal({ children, direction = "up", delay, duration, distance, as: Tag = "div", ...rest }: RevealProps) {
  return <Tag data-rise={direction} data-rise-delay={delay} data-rise-duration={duration} data-rise-distance={distance} {...rest}>{children}</Tag>;
}
