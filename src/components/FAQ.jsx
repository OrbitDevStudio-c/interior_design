import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { Heading, Reveal } from "./ui/Reveal";
import { FAQS } from "../data/content";
import { EASE } from "../lib/motion";

export default function FAQ() {
  const [open, setOpen] = useState(0);
  const buttons = useRef([]);

  // Arrow / Home / End move between questions; Enter and Space are native
  const onKeyDown = (e, i) => {
    const target = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: FAQS.length - 1 }[e.key];
    if (target === undefined) return;
    e.preventDefault();
    buttons.current[(target + FAQS.length) % FAQS.length].focus();
  };

  return (
    <section id="faq" className="section bg-stone">
      <div className="shell grid gap-12 lg:grid-cols-12">
        <div className="self-start lg:sticky lg:top-32 lg:col-span-4">
          <Reveal as="p" className="eyebrow mb-8 text-gold-ink">FAQ</Reveal>
          <Heading className="text-ink !text-[clamp(2.25rem,1.6rem+2.2vw,3.75rem)]" lines={["Common", <em key="em">considerations.</em>]} />
          <Reveal as="p" className="mt-6 max-w-sm text-lg font-light">
            Project logistics, timelines and execution, answered plainly.
          </Reveal>
        </div>

        <div className="border-t border-ink/15 lg:col-span-7 lg:col-start-6">
          {FAQS.map((faq, i) => {
            const expanded = open === i;
            return (
              <Reveal key={faq.q} className="border-b border-ink/15">
                <h3>
                  <button
                    ref={(el) => (buttons.current[i] = el)}
                    id={`faq-q-${i}`}
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(expanded ? null : i)}
                    onKeyDown={(e) => onKeyDown(e, i)}
                    className="group flex w-full items-center justify-between gap-6 py-7 text-left text-lg font-normal text-ink sm:text-xl"
                  >
                    <span className="transition-transform duration-500 ease-luxe group-hover:translate-x-2">{faq.q}</span>
                    <span className={`grid h-10 w-10 shrink-0 place-items-center border transition-colors duration-300 ${expanded ? "border-gold bg-gold" : "border-ink/25"}`}>
                      <Plus size={16} className={`transition-transform duration-500 ease-luxe ${expanded ? "rotate-45" : ""}`} />
                    </span>
                  </button>
                </h3>
                <motion.div
                  id={`faq-a-${i}`}
                  role="region"
                  aria-labelledby={`faq-q-${i}`}
                  inert={!expanded}
                  initial={false}
                  animate={{ height: expanded ? "auto" : 0, opacity: expanded ? 1 : 0 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="overflow-hidden"
                >
                  <p className="max-w-xl pr-6 pb-8 text-lg font-light">{faq.a}</p>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
