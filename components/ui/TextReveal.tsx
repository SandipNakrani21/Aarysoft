import type { ElementType } from "react";
import { cn } from "@/lib/utils";

type Props = {
  lines: string[]; as?: ElementType; className?: string; gradientLines?: number[];
  fill?: boolean; rule?: boolean; delay?: number; soft?: boolean; play?: boolean;
};

/** Semantic, immediately visible headings without per-line animation instances. */
export function TextReveal({ lines, as: Tag = "h1", className, gradientLines = [], fill = false, rule }: Props) {
  return <Tag className={cn("w-fit", className)}>
    {lines.map((text, i) => <span key={text} className="block" style={{ paddingBottom: "0.14em", marginBottom: "-0.14em" }}>
      <span className={fill && gradientLines.includes(i) ? "text-gradient" : undefined}>{text}{i < lines.length - 1 ? " " : ""}</span>
    </span>)}
    {(rule ?? !fill) && <span aria-hidden="true" className="mb-1 mt-6 block h-[3px] w-full rounded-full" style={{ background: "var(--gradient-primary)" }} />}
  </Tag>;
}
export function TextRevealOnScroll(props: Props) { return <TextReveal as="h2" {...props} />; }
