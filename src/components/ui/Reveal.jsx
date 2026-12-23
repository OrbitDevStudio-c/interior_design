import { motion } from "framer-motion";
import { VIEWPORT, fadeUp, rise, stagger, unveil } from "../../lib/motion";

export function Reveal({ children, className, delay = 0, as = "div" }) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      transition={{ delay }}
    >
      {children}
    </Tag>
  );
}

// Heading whose lines rise out of a mask. The unclipped <h*> is what gets observed.
export function Heading({ lines, as = "h2", className = "" }) {
  const Tag = motion[as];
  return (
    <Tag
      className={`display ${className}`}
      variants={stagger(0.12)}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
    >
      {lines.map((line, i) => (
        <span key={i} className="-mb-[0.22em] block overflow-hidden pb-[0.22em]">
          <motion.span className="block" variants={rise}>
            {line}{" "}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

// Curtain reveal for photography. A clipped element never "intersects", so observe the wrapper.
export function Unveil({ children, className = "" }) {
  return (
    <motion.div className={className} initial="hidden" whileInView="show" viewport={VIEWPORT}>
      <motion.div className="relative h-full w-full overflow-hidden" variants={unveil}>
        {children}
      </motion.div>
    </motion.div>
  );
}
