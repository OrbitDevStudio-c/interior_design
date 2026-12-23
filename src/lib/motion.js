// Shared motion language: one easing curve, a few durations, reusable variants.
export const EASE = [0.16, 1, 0.3, 1];

export const VIEWPORT = { once: true, margin: "0px 0px -12% 0px" };

export const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
};

export const stagger = (step = 0.1, delay = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren: step, delayChildren: delay } },
});

// Line of text rising out of a mask
export const rise = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 1.1, ease: EASE } },
};

// Image uncovered from the bottom edge
export const unveil = {
  hidden: { clipPath: "inset(100% 0% 0% 0%)" },
  show: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 1.3, ease: EASE } },
};

// Horizontal slide for galleries and carousels; `custom` is the direction (1 | -1)
export const slide = {
  enter: (dir) => ({ opacity: 0, x: dir * 60 }),
  center: { opacity: 1, x: 0, transition: { duration: 0.6, ease: EASE } },
  exit: (dir) => ({ opacity: 0, x: dir * -60, transition: { duration: 0.35, ease: EASE } }),
};

export const swipeDirection = ({ offset, velocity }) => {
  if (offset.x < -60 || velocity.x < -500) return 1;
  if (offset.x > 60 || velocity.x > 500) return -1;
  return 0;
};
