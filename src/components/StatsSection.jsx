import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Heading, Reveal } from "./ui/Reveal";
import Picture from "./ui/Picture";
import Counter from "./ui/Counter";
import { STATS } from "../data/content";

export default function StatsSection() {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section ref={ref} id="stats" className="section relative overflow-hidden bg-ink-deep text-ivory on-dark">
      <motion.div aria-hidden="true" style={reduced ? undefined : { y }} className="absolute -inset-y-[10%] inset-x-0">
        <Picture id="1600585154340-be6161a56a0c" alt="" />
      </motion.div>
      <div className="absolute inset-0 bg-ink/85" />

      <div className="shell relative">
        <Reveal as="p" className="eyebrow mb-8 text-gold">Record of impact</Reveal>
        <Heading lines={["The measure of", <em key="em">excellence.</em>]} />

        <dl className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4">
          {Object.values(STATS).map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1} className="flex flex-col border-t border-ivory/20 py-8 sm:pr-6">
              <dt className="order-2 mt-4">
                <span className="block text-sm font-medium tracking-[0.16em] uppercase">{s.label}</span>
                <span className="mt-1 block text-sm text-ivory/60">{s.sub}</span>
              </dt>
              <dd className="order-1 font-heading text-7xl font-light tracking-[-0.04em] text-gold xl:text-8xl">
                <Counter value={s.value} suffix={s.suffix} />
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
