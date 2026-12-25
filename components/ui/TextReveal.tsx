import type { ElementType } from "react";
import { cn } from "@/lib/utils";

type Props = {
  lines: string[];
  as?: ElementType;
  className?: string;
  /** Indexes of lines that get the brand highlight. */
  gradientLines?: number[];
  /** Fill the highlighted line with the gradient instead of ruling it. */
  fill?: boolean;
  /** Draw the gradient rule beneath the heading. Off for filled headings. */
  rule?: boolean;
  delay?: number;
};

/** Each line is clipped by its own wrapper and slides up into view; the rule
 * then draws from the left, ending on the title's last character. */
function Heading({ lines, as: Tag = "h1", className, gradientLines = [], fill = false, rule, load, delay = 0 }: Props & { load?: boolean }) {
  return <Tag className={cn("w-fit", className)} data-rise-lines={load ? undefined : ""}>
    {lines.map((text, i) => <span key={text} className="block overflow-hidden" style={{ paddingBottom: "0.14em", marginBottom: "-0.14em" }}>
      <span data-rise-line="" className={cn("block", load && "headline-in")} style={load ? { animationDelay: `${delay + i * 0.085}s` } : undefined}>
        <span className={fill && gradientLines.includes(i) ? "text-gradient" : undefined}>{text}{i < lines.length - 1 ? " " : ""}</span>
      </span>
    </span>)}
    {(rule ?? !fill) && <span aria-hidden="true" data-rise-rule="" className={cn("mb-1 mt-6 block h-[3px] w-full origin-left rounded-full", load && "rule-in")} style={{ background: "var(--gradient-primary)" }} />}
  </Tag>;
}
/** Plays as the page loads, for the headline at the top of a page. */
export function TextReveal(props: Props) { return <Heading load {...props} />; }
/** Plays when the heading scrolls into view. */
export function TextRevealOnScroll(props: Props) { return <Heading as="h2" {...props} />; }
