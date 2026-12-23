import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const SPRING = { stiffness: 450, damping: 35, mass: 0.4 };

// A "View" badge that trails the mouse over anything marked data-cursor.
export default function ViewCursor() {
  const [label, setLabel] = useState("");
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, SPRING);
  const sy = useSpring(y, SPRING);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setLabel(e.target.closest?.("[data-cursor]")?.dataset.cursor ?? "");
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [x, y]);

  return (
    <motion.div aria-hidden="true" style={{ x: sx, y: sy }} className="pointer-events-none fixed top-0 left-0 z-[70]">
      <motion.span
        initial={false}
        animate={{ scale: label ? 1 : 0, opacity: label ? 1 : 0 }}
        className="-mt-10 -ml-10 grid h-20 w-20 place-items-center rounded-full bg-gold text-[0.65rem] font-semibold tracking-[0.24em] text-ink uppercase"
      >
        {label}
      </motion.span>
    </motion.div>
  );
}
