import type { ElementType, ReactNode } from "react";

type RevealFrom = "bottom" | "top" | "left" | "right";
type Props = { children: ReactNode; className?: string; as?: ElementType };

/** Parent for a list whose items enter one after another, from one side. */
export function RevealGroup({ children, className, as: Tag = "div", stagger = 0.08, from = "bottom" }: Props & { stagger?: number; from?: RevealFrom }) {
  return <Tag className={className} data-rise-group={from} data-rise-stagger={stagger}>{children}</Tag>;
}
export function RevealItem({ children, className, as: Tag = "div" }: Props) {
  return <Tag className={className} data-rise-item="">{children}</Tag>;
}
