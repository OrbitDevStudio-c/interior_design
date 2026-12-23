import { useEffect, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Heading, Reveal } from "./ui/Reveal";
import Picture from "./ui/Picture";
import ProjectLightbox from "./ProjectLightbox";
import { CATEGORIES, PROJECTS, SAMPLE } from "../data/content";
import { EASE } from "../lib/motion";

// Editorial rhythm on a 12-column grid. Spans pair up to 12, so rows never gap.
const WIDE = "lg:col-span-7";
const NARROW = "lg:col-span-5";
const PATTERN = [WIDE, NARROW, NARROW, WIDE];

const PREFIX = "#project/";
const fromHash = () => PROJECTS.find((p) => location.hash === PREFIX + p.slug) ?? null;
const TITLE = document.title;

export default function Portfolio({ onQuote }) {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(fromHash);
  const arrivedByLink = useRef(selected !== null);
  const projects = filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  // Every project has its own link (#project/slug). Back and forward open and close it.
  useEffect(() => {
    const sync = () => setSelected(fromHash());
    window.addEventListener("popstate", sync);
    window.addEventListener("hashchange", sync);
    return () => {
      window.removeEventListener("popstate", sync);
      window.removeEventListener("hashchange", sync);
    };
  }, []);

  useEffect(() => {
    if (!selected) return;
    if (filter !== "All" && selected.category !== filter) setFilter("All");
    document.title = `${selected.name} | AURA Design Studio`;
    return () => {
      document.title = TITLE;
    };
  }, [selected, filter]);

  const show = (p, mode = "push") => {
    history[mode === "push" ? "pushState" : "replaceState"](null, "", PREFIX + p.slug);
    setSelected(p);
  };

  const close = () => {
    history.replaceState(null, "", "#portfolio");
    setSelected(null);
    // Someone who arrived on a shared link lands on the gallery when they close it.
    // Wait for the dialog to unlock scrolling and hand focus back first.
    if (arrivedByLink.current) {
      arrivedByLink.current = false;
      setTimeout(() => document.getElementById("portfolio")?.scrollIntoView(), 50);
    }
  };

  const spanFor = (i) => {
    if (projects.length === 1) return "lg:col-span-12";
    if (i === projects.length - 1 && projects.length % 2) return "lg:col-span-12";
    return PATTERN[i % PATTERN.length];
  };

  return (
    <section id="portfolio" className="section">
      <div className="shell">
        <Reveal as="p" className="eyebrow mb-8 text-gold-ink">{SAMPLE.projects ? "Portfolio · Concept studies" : "Portfolio"}</Reveal>
        <Heading className="text-ink" lines={["Spaces that tell", <em key="em">your story.</em>]} />

        <LayoutGroup>
          <div role="group" aria-label="Filter projects by category" className="no-scrollbar mt-12 flex gap-1 overflow-x-auto border-b border-ink/15 pt-1">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setFilter(c)}
                aria-pressed={filter === c}
                className="relative shrink-0 px-4 py-4 text-xs tracking-[0.2em] uppercase -outline-offset-2 transition-colors hover:text-ink aria-pressed:text-ink"
              >
                {c}
                <sup className="ml-1 text-[0.6rem] text-gold-ink">
                  {c === "All" ? PROJECTS.length : PROJECTS.filter((p) => p.category === c).length}
                </sup>
                {filter === c && <motion.span layoutId="filter-line" className="absolute inset-x-0 bottom-0 h-0.5 bg-gold" />}
              </button>
            ))}
          </div>

          <motion.ul layout className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-12">
            <AnimatePresence mode="popLayout">
              {projects.map((p, i) => (
                <motion.li
                  layout
                  key={p.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.6, ease: EASE }}
                  className={spanFor(i)}
                >
                  <button
                    type="button"
                    onClick={() => show(p)}
                    data-cursor="View"
                    className="group relative block h-[26rem] w-full overflow-hidden text-left text-ivory lg:h-[34rem]"
                  >
                    <Picture
                      id={p.images[0]}
                      alt=""
                      sizes="(min-width:1024px) 55vw, (min-width:768px) 48vw, 92vw"
                      className="transition duration-[1.4s] ease-luxe group-hover:scale-[1.07]"
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-transparent opacity-85 transition-opacity duration-500 group-hover:opacity-100" />
                    <span className="absolute top-5 right-5 grid h-12 w-12 place-items-center bg-ivory text-ink transition duration-500 ease-luxe group-hover:bg-gold group-hover:rotate-45">
                      <ArrowUpRight size={18} />
                    </span>
                    <span className="absolute inset-x-0 bottom-0 block p-6 sm:p-8">
                      <span className="block text-[0.68rem] tracking-[0.24em] text-gold uppercase">
                        {p.category} · {p.location}
                      </span>
                      <span className="mt-2 block font-heading text-2xl font-light sm:text-3xl">{p.name}</span>
                      <span className="mt-3 block h-px w-12 bg-gold transition-all duration-700 ease-luxe group-hover:w-full" />
                      <span className="mt-3 flex justify-between gap-4 text-sm text-ivory/75">
                        <span>{p.type}</span>
                        <span>{p.area}</span>
                      </span>
                    </span>
                  </button>
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        </LayoutGroup>
      </div>

      <ProjectLightbox
        project={selected}
        onClose={close}
        onSelect={(p) => show(p, "replace")}
        list={projects}
        onEnquire={() => {
          close();
          onQuote({ projectType: selected.category, message: `I'd like a space similar to ${selected.name}.` });
        }}
      />
    </section>
  );
}
