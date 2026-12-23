import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { EASE } from "../../lib/motion";

// Writes straight to the DOM so counting never re-renders React.
export default function Counter({ value, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!inView) return;
    const node = ref.current;
    const controls = animate(0, value, {
      duration: reduced ? 0 : 2,
      ease: EASE,
      onUpdate: (v) => (node.textContent = Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value, reduced]);

  return (
    <>
      <span aria-hidden="true">
        <span ref={ref} className="tabular-nums">0</span>
        {suffix}
      </span>
      <span className="sr-only">{value}{suffix}</span>
    </>
  );
}
