import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Heading, Reveal, Unveil } from "./ui/Reveal";
import Picture from "./ui/Picture";
import { STEPS } from "../data/content";

export default function Process() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 65%", "end 65%"] });
  const line = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  return (
    <section id="process" className="section bg-stone">
      <div className="shell">
        <div className="text-center">
          <Reveal as="p" className="eyebrow mb-8 text-gold-ink">Our process</Reveal>
          <Heading className="text-ink" lines={["Five stages, from", <em key="em">vision to handover.</em>]} />
        </div>

        <ol ref={ref} className="relative mt-20 space-y-16 lg:space-y-24">
          <span aria-hidden="true" className="absolute top-0 bottom-0 left-[1.35rem] w-px bg-ink/15 lg:left-1/2" />
          <motion.span aria-hidden="true" style={{ scaleY: line }} className="absolute top-0 bottom-0 left-[1.35rem] w-px origin-top bg-gold-ink lg:left-1/2" />

          {STEPS.map((step, i) => {
            const flip = i % 2 === 1;
            return (
              <li key={step.title} className="relative grid gap-6 pl-16 lg:grid-cols-2 lg:items-center lg:gap-24 lg:pl-0">
                <motion.span
                  aria-hidden="true"
                  initial={{ backgroundColor: "#f5f5f5" }}
                  whileInView={{ backgroundColor: "#c8a96a" }}
                  viewport={{ margin: "0px 0px -35% 0px", once: true }}
                  className="absolute top-0 left-0 grid h-11 w-11 rotate-45 place-items-center border border-gold-ink lg:top-1/2 lg:left-1/2 lg:-mt-[1.375rem] lg:-ml-[1.375rem]"
                >
                  <span className="-rotate-45 text-xs font-medium text-ink">0{i + 1}</span>
                </motion.span>

                <Reveal className={flip ? "lg:order-2" : "lg:text-right"}>
                  <p className="text-xs tracking-[0.24em] text-gold-ink uppercase">Phase 0{i + 1}</p>
                  <h3 className="mt-3 text-2xl font-light text-ink sm:text-3xl">{step.title}</h3>
                  <p className={`mt-4 max-w-md text-lg font-light ${flip ? "" : "lg:ml-auto"}`}>{step.desc}</p>
                </Reveal>

                <Unveil className="aspect-[16/10]">
                  <Picture id={step.image} alt="" sizes="(min-width:1024px) 42vw, 80vw" />
                </Unveil>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
