import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Heading, Reveal } from "./ui/Reveal";
import Picture from "./ui/Picture";
import { SERVICES } from "../data/content";
import { fadeUp, stagger } from "../lib/motion";

export default function Services({ onOpenContact }) {
  return (
    <section id="services" className="section bg-ink text-ivory on-dark">
      <div className="shell">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Reveal as="p" className="eyebrow mb-8 text-gold">Services</Reveal>
            <Heading lines={["The discipline", <>of <em>craft.</em></>]} />
          </div>
          <Reveal as="p" className="text-lg font-light text-ivory/70 lg:col-span-4">
            From spatial planning to handcrafted joinery, we orchestrate the complete design lifecycle.
          </Reveal>
        </div>

        <motion.ul
          variants={stagger(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "0px 0px -5% 0px", amount: 0.05 }}
          className="mt-16 grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:mt-20 xl:grid-cols-4"
        >
          {SERVICES.map((service, i) => (
            <motion.li key={service.title} variants={fadeUp} className="group xl:even:translate-y-12">
              <button type="button" onClick={onOpenContact} className="block w-full text-left">
                <span className="relative block aspect-[4/5] overflow-hidden">
                  <Picture
                    id={service.image}
                    alt=""
                    sizes="(min-width:1280px) 23vw, (min-width:640px) 46vw, 92vw"
                    className="transition duration-[1.4s] ease-luxe group-hover:scale-110"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
                  <span className="absolute inset-4 border border-gold/0 transition-all duration-700 ease-luxe group-hover:inset-3 group-hover:border-gold/70 group-focus-within:border-gold/70" />
                  <span className="absolute top-6 left-6 text-xs tracking-[0.2em]">0{i + 1}</span>
                  <span className="absolute right-6 bottom-6 grid h-11 w-11 place-items-center bg-gold text-ink transition-transform duration-500 ease-luxe group-hover:rotate-45">
                    <ArrowUpRight size={18} />
                  </span>
                </span>
                <span className="mt-5 block font-heading text-xl font-normal">{service.title}</span>
                <span className="mt-2 block text-[0.95rem] leading-relaxed font-light text-ivory/65">{service.desc}</span>
                <span className="sr-only">Enquire about this service</span>
              </button>
            </motion.li>
          ))}
        </motion.ul>

        <Reveal className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-ivory/15 pt-10 md:flex-row md:items-center xl:mt-32">
          <p className="max-w-xl font-heading text-2xl font-light">
            Need a spatial consultation for your upcoming property?
          </p>
          <button type="button" onClick={onOpenContact} className="btn btn-gold">
            Enquire now <ArrowRight size={15} />
          </button>
        </Reveal>
      </div>
    </section>
  );
}
