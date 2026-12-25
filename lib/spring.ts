type SpringOptions = { stiffness: number; damping: number; mass?: number; rest?: number; initial?: number };

/** A small spring for transforms on shared page furniture, where a full
 * animation library would cost every page more than the effect is worth. */
export function createSpring(apply: (value: number) => void, { stiffness, damping, mass = 1, rest = 0.01, initial = 0 }: SpringOptions) {
  let value = initial;
  let target = initial;
  let velocity = 0;
  let frame = 0;
  let last = 0;

  const step = (now: number) => {
    let elapsed = Math.min(Math.max(now - last, 0) / 1000, 0.064);
    last = now;
    // Short fixed steps stay stable when the display drops frames.
    while (elapsed > 0) {
      const slice = Math.min(elapsed, 1 / 240);
      velocity += ((stiffness * (target - value) - damping * velocity) / mass) * slice;
      value += velocity * slice;
      elapsed -= slice;
    }
    if (Math.abs(target - value) < rest && Math.abs(velocity) < rest * 10) {
      value = target;
      velocity = 0;
      frame = 0;
    } else {
      frame = requestAnimationFrame(step);
    }
    apply(value);
  };

  return {
    set(next: number) {
      target = next;
      if (frame || target === value) return;
      last = performance.now();
      frame = requestAnimationFrame(step);
    },
    /** Moves without animating, for the first measurement off screen. */
    jump(next: number) {
      cancelAnimationFrame(frame);
      frame = 0;
      velocity = 0;
      value = target = next;
      apply(value);
    },
    stop() {
      cancelAnimationFrame(frame);
      frame = 0;
    },
  };
}
