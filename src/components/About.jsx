import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Heading, Reveal, Unveil } from "./ui/Reveal";
import Picture from "./ui/Picture";
import Counter from "./ui/Counter";
import { CURATORS, STATS } from "../data/content";

export default function About({ onOpenContact }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const drift = useTransform(scrollYProgress, [0, 1], ["6%", "-14%"]);
  const float = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <section id="about" ref={ref} className="section relative overflow-hidden">
      <motion.span
        aria-hidden="true"
        style={reduced ? undefined : { x: drift }}
        className="pointer-events-none absolute top-8 left-0 font-heading text-[26vw] leading-none font-semibold tracking-[-0.05em] whitespace-nowrap text-ink/[0.035] select-none"
      >
        AURA STUDIO
      </motion.span>

      <div className="shell relative">
        <Reveal as="p" className="eyebrow mb-8 text-gold-ink">About the studio</Reveal>
        <Heading className="text-ink" lines={["Silence, proportion,", <em key="em">light.</em>]} />

        <div className="mt-14 grid gap-14 lg:mt-20 lg:grid-cols-12 lg:gap-8">
          <div className="relative lg:col-span-6">
            <Unveil className="aspect-[4/5] w-[86%]">
              <Picture id="1600210492486-724fe5c67fb0" alt="Living room with layered neutral materials" sizes="(min-width:1024px) 42vw, 86vw" />
            </Unveil>
            <motion.div
              style={reduced ? undefined : { y: float }}
              className="relative z-10 -mt-24 ml-auto w-[52%] border-8 border-ivory sm:-mt-40"
            >
              <Unveil className="aspect-[3/4]">
                <Picture id="1618219908412-a29a1bb7b86e" alt="Detail of a dark, gold-accented interior" sizes="(min-width:1024px) 25vw, 50vw" />
              </Unveil>
            </motion.div>
          </div>

          <div className="lg:col-span-5 lg:col-start-8 lg:pt-16">
            <Reveal as="p" className="font-heading text-2xl leading-snug font-light text-ink sm:text-3xl">
              Exceptional architecture is not merely about decorating volume, but sculpting experience.
            </Reveal>
            <Reveal className="mt-8 space-y-5 text-lg leading-relaxed font-light">
              <p>
                AURA Design Studio is an interior architecture practice creating bespoke luxury environments. We map each client's aspirations, daily rituals and spatial geometry into rooms that outlast passing trends.
              </p>
              <p>
                From sea-facing penthouses to hillside villas and corporate headquarters, every square inch is considered through craft, raw materiality and atmospheric light.
              </p>
            </Reveal>

            <Reveal as="dl" className="mt-12 grid grid-cols-2 border-y border-ink/15">
              {[STATS.years, STATS.team].map((s, i) => (
                <div key={s.label} className={`flex flex-col py-7 ${i ? "border-l border-ink/15 pl-6" : "pr-4"}`}>
                  <dt className="order-2 mt-2 text-xs tracking-[0.2em] uppercase">{s.label}</dt>
                  <dd className="order-1 font-heading text-6xl font-light text-ink">
                    <Counter value={s.value} suffix={s.suffix} />
                  </dd>
                </div>
              ))}
            </Reveal>

            <Reveal className="mt-10">
              <button type="button" onClick={onOpenContact} className="btn btn-dark">
                Consult with the directors <ArrowRight size={15} />
              </button>
            </Reveal>
          </div>
        </div>

        <div className="mt-24 grid gap-10 border-t border-ink/15 pt-12 lg:mt-32 lg:grid-cols-12">
          <Reveal as="h3" className="eyebrow self-start text-gold-ink lg:col-span-4">The curators</Reveal>
          {CURATORS.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.12} className="lg:col-span-4">
              <h4 className="text-3xl font-light text-ink">{c.name}</h4>
              <p className="mt-1 text-xs tracking-[0.2em] text-gold-ink uppercase">{c.role}</p>
              <p className="mt-4 max-w-sm font-light">{c.bio}</p>
            </Reveal>
          ))}
        </div>

        <Reveal as="figure" className="mx-auto mt-24 max-w-4xl text-center lg:mt-32">
          <blockquote className="font-heading text-2xl leading-snug font-light text-ink italic sm:text-4xl">
            “The rare balance of dramatic luxury and tranquil restraint: spaces that feel museum-grade and intimately livable.”
          </blockquote>
          <figcaption className="eyebrow mt-8 text-gold-ink">What we design for</figcaption>
        </Reveal>
      </div>
    </section>
  );
}
