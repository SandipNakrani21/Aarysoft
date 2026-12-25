/** The total is in the HTML; MotionController counts up to it once in view. */
export function Counter({ literal, to, prefix = "", suffix = "", duration }: { literal: string; to?: number; prefix?: string; suffix?: string; duration?: number }) {
  if (to === undefined) return <span className="tabular-nums">{literal}</span>;
  return <>
    <span className="sr-only">{literal}</span>
    <span aria-hidden="true" className="tabular-nums" data-count={to} data-count-prefix={prefix} data-count-suffix={suffix} data-count-duration={duration}>{literal}</span>
  </>;
}
