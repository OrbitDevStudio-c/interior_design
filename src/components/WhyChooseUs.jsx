import { motion } from "framer-motion";
import { Clock, Crown, Gem, PenTool, ShieldCheck, Users } from "lucide-react";
import { Heading, Reveal } from "./ui/Reveal";
import { STANDARDS } from "../data/content";
import { fadeUp, stagger } from "../lib/motion";

const ICONS = [Crown, PenTool, Clock, ShieldCheck, Users, Gem];

// Each block gets its own surface, width and architectural line drawing.
const BLOCKS = [
  { box: "lg:col-span-7 bg-ink text-ivory", art: "arch" },
  { box: "lg:col-span-5 bg-stone", art: "grid" },
  { box: "lg:col-span-4 border border-ink/15", art: "steps" },
  { box: "lg:col-span-4 bg-gold text-ink", art: "circle" },
  { box: "lg:col-span-4 bg-stone", art: "corner" },
  { box: "lg:col-span-12 bg-ink-deep text-ivory", art: "arches" },
];

const ART = {
  arch: <path d="M20 200V90a70 70 0 0 1 140 0v110M45 200V92a45 45 0 0 1 90 0v108M70 200V94a20 20 0 0 1 40 0v106" />,
  grid: <path d="M0 50h200M0 100h200M0 150h200M50 0v200M100 0v200M150 0v200" />,
  steps: <path d="M0 200h40v-40h40v-40h40V80h40V40h40" />,
  circle: <path d="M100 10a90 90 0 1 0 .1 0M100 45a55 55 0 1 0 .1 0M10 100h180M100 10v180" />,
  corner: <path d="M200 20H20v180M200 50H50v150M200 80H80v120" />,
  arches: <path d="M0 200v-80a40 40 0 0 1 80 0v80M60 200V90a40 40 0 0 1 80 0v110M120 200V60a40 40 0 0 1 80 0v140" />,
};

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="section">
      <div className="shell">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Reveal as="p" className="eyebrow mb-8 text-gold-ink">Why choose us</Reveal>
            <Heading className="text-ink" lines={["Uncompromising", <em key="em">discipline.</em>]} />
          </div>
          <Reveal as="p" className="text-lg font-light lg:col-span-4">
            Rigorous standards of craftsmanship, fiscal integrity and architectural precision, from concept to commissioning.
          </Reveal>
        </div>

        <motion.ul
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-12"
        >
          {STANDARDS.map((item, i) => {
            const Icon = ICONS[i];
            const { box, art } = BLOCKS[i];
            return (
              <motion.li key={item.title} variants={fadeUp} className={`group relative flex min-h-72 flex-col justify-between gap-12 overflow-hidden p-7 sm:p-9 ${box}`}>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 200 200"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.7"
                  className="pointer-events-none absolute -right-6 -bottom-6 h-52 w-52 opacity-15 transition duration-700 ease-luxe group-hover:-translate-x-3 group-hover:-translate-y-3 group-hover:opacity-35"
                >
                  {ART[art]}
                </svg>
                <div className="flex items-center justify-between">
                  <Icon size={26} strokeWidth={1.25} />
                  <span className="text-xs tracking-[0.24em] opacity-70">0{i + 1}</span>
                </div>
                <div className="relative">
                  <h3 className="text-2xl font-light">{item.title}</h3>
                  <p className="mt-3 max-w-md font-light opacity-80">{item.desc}</p>
                </div>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}
