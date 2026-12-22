import type { ElementType, ReactNode } from "react";

export type RevealFrom = "bottom" | "top" | "left" | "right";
type Props = { children: ReactNode; className?: string; as?: ElementType };

/** Content stays visible; section-level CSS handles decorative entrances. */
export function RevealGroup({ children, className, as: Tag = "div" }: Props & { stagger?: number; from?: RevealFrom }) {
  return <Tag className={className}>{children}</Tag>;
}
export function RevealItem({ children, className, as: Tag = "div" }: Props) {
  return <Tag className={className}>{children}</Tag>;
}
export function RevealSubItem({ children, className, as: Tag = "li" }: Props & { index?: number }) {
  return <Tag className={className}>{children}</Tag>;
}
