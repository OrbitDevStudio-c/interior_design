import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { ChevronsLeftRight } from "lucide-react";
import { Heading, Reveal } from "./ui/Reveal";
import Picture from "./ui/Picture";
import { SAMPLE, TRANSFORMATIONS } from "../data/content";
import { EASE } from "../lib/motion";

export default function Transformation() {
  const [active, setActive] = useState(0);
  const [pos, setPos] = useState(50);
  const frame = useRef(null);
  const dragging = useRef(false);
  const reduced = useReducedMotion();
  const inView = useInView(frame, { once: true, amount: 0.6 });
  const pair = TRANSFORMATIONS[active];

  // One gentle sweep to show the frame can be dragged
  useEffect(() => {
    if (!inView || reduced) return;
    const controls = animate(50, [50, 78, 24, 50], { duration: 2.4, ease: EASE, onUpdate: setPos });
    return () => controls.stop();
  }, [inView, reduced]);

  const moveTo = (clientX) => {
    const r = frame.current.getBoundingClientRect();
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  };

  return (
    <section id="transformations" className="section bg-ink text-ivory on-dark">
      <div className="shell">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal as="p" className="eyebrow mb-8 text-gold">Transformations</Reveal>
            <Heading lines={["From bare walls", <>to <em>finished rooms.</em></>]} />
          </div>
          <Reveal as="p" className="text-lg font-light text-ivory/70 lg:col-span-5">
            Drag across the photo to see what a considered design does to the same space.
          </Reveal>
        </div>

        {TRANSFORMATIONS.length > 1 && (
          <Reveal className="mt-12">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Choose a room">
            {TRANSFORMATIONS.map((t, i) => (
              <button
                key={t.title}
                type="button"
                aria-pressed={i === active}
                onClick={() => {
                  setActive(i);
                  setPos(50);
                }}
                className="border border-ivory/25 px-5 py-2.5 text-sm transition-colors hover:border-gold aria-pressed:border-gold aria-pressed:bg-gold aria-pressed:text-ink"
              >
                {t.title}
              </button>
            ))}
            </div>
          </Reveal>
        )}

        <Reveal className="mt-8">
          <div
            ref={frame}
            className="relative aspect-[4/5] cursor-ew-resize touch-pan-y overflow-hidden select-none sm:aspect-[16/9]"
            onPointerDown={(e) => {
              dragging.current = true;
              e.currentTarget.setPointerCapture(e.pointerId);
              moveTo(e.clientX);
            }}
            onPointerMove={(e) => dragging.current && moveTo(e.clientX)}
            onPointerUp={() => (dragging.current = false)}
            onPointerCancel={() => (dragging.current = false)}
          >
            <motion.div key={`after-${active}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0">
              <Picture id={pair.after} alt={`${pair.title} after the redesign`} sizes="(min-width:1440px) 1300px, 92vw" />
            </motion.div>
            <motion.div key={`before-${active}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
              <Picture id={pair.before} alt={`${pair.title} before the redesign`} sizes="(min-width:1440px) 1300px, 92vw" />
            </motion.div>

            <span className="absolute top-4 left-4 bg-ink/80 px-3 py-1.5 text-[0.65rem] tracking-[0.24em] uppercase">Before</span>
            <span className="absolute top-4 right-4 bg-gold px-3 py-1.5 text-[0.65rem] tracking-[0.24em] text-ink uppercase">After</span>

            {/* Keyboard and screen-reader control for the same position */}
            <input
              type="range"
              min={0}
              max={100}
              value={Math.round(pos)}
              onChange={(e) => setPos(Number(e.target.value))}
              aria-label={`${pair.title}: share of the before photo shown`}
              aria-valuetext={`${Math.round(pos)}% before`}
              className="peer absolute inset-x-0 bottom-0 h-full w-full cursor-ew-resize opacity-0 focus-visible:opacity-0"
              style={{ pointerEvents: "none" }}
            />
            <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-ivory peer-focus-visible:bg-gold peer-focus-visible:[&>span]:scale-110 peer-focus-visible:[&>span]:border-gold" style={{ left: `${pos}%` }}>
              <span className="absolute top-1/2 left-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-ivory bg-ink/60 backdrop-blur-sm transition-transform">
                <ChevronsLeftRight size={22} />
              </span>
            </span>

          </div>
          {SAMPLE.transformations && (
            <p className="mt-4 text-xs text-ivory/55">Illustrative pairing. Swap in before and after photos of the same room from your own projects.</p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
