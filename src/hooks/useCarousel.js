import { useCallback, useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

// Index + direction state with optional autoplay that respects reduced motion.
export function useCarousel(length, { delay, paused = false } = {}) {
  const [[index, direction], setState] = useState([0, 1]);
  const reduced = useReducedMotion();

  const go = useCallback(
    (step) => setState(([i]) => [(i + step + length) % length, step >= 0 ? 1 : -1]),
    [length],
  );
  const jump = useCallback((next) => setState(([i]) => [next, next >= i ? 1 : -1]), []);

  useEffect(() => {
    if (!delay || paused || reduced) return;
    const timer = setTimeout(() => go(1), delay);
    return () => clearTimeout(timer);
  }, [index, delay, paused, reduced, go]);

  return { index, direction, go, jump };
}
