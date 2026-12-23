import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import Magnetic from "./ui/Magnetic";
import { useCarousel } from "../hooks/useCarousel";
import { HERO_SLIDES, SAMPLE, STATS } from "../data/content";
import { photo, srcSet } from "../lib/images";
import { EASE, fadeUp, rise, stagger } from "../lib/motion";

const DELAY = 7000;
const HEADLINE = [<>Spaces that</>, <>shape the way</>, <><em className="text-gold italic">you live.</em></>];

export default function Hero({ onOpenContact }) {
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  const { index, go, jump } = useCarousel(HERO_SLIDES.length, { delay: DELAY, paused });
  const slide = HERO_SLIDES[index];

  // Gentle depth as the hero scrolls away
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section
      ref={ref}
      aria-label="Featured spaces"
      aria-roledescription="carousel"
      className="relative flex min-h-[max(100svh,42rem)] flex-col justify-end overflow-hidden bg-ink-deep text-ivory"
    >
      <motion.div className="absolute inset-0" style={reduced ? undefined : { y }}>
        {/* No exit-before-enter: the outgoing frame stays underneath, a true crossfade */}
        <AnimatePresence initial={false}>
          <motion.img
            key={slide.image}
            src={photo(slide.image, 1800)}
            srcSet={srcSet(slide.image, [768, 1200, 1800, 2400])}
            sizes="100vw"
            alt={`${slide.title}, ${slide.place}`}
            fetchPriority="high"
            initial={{ opacity: 0, scale: 1.14 }}
            animate={{ opacity: 1, scale: 1.02, transition: { opacity: { duration: 1.6, ease: "easeInOut" }, scale: { duration: 9, ease: "linear" } } }}
            exit={{ opacity: 0, transition: { duration: 1.6, delay: 0.4 } }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </AnimatePresence>
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink-deep via-ink-deep/45 to-ink-deep/55" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink-deep/70 to-transparent" />

      <motion.div style={reduced ? undefined : { opacity: fade }} className="shell relative pt-32 pb-8 sm:pt-40">
        <motion.div variants={stagger(0.14, 0.2)} initial="hidden" animate="show">
          <motion.p variants={fadeUp} className="eyebrow mb-6 sm:mb-8">
            Interior architecture · Bandra West, Mumbai
          </motion.p>

          <h1 className="font-heading text-[clamp(2.75rem,1.1rem+7.4vw,8.5rem)] leading-[0.98] font-light tracking-[-0.045em]">
            {HEADLINE.map((line, i) => (
              <span key={i} className="-mb-[0.22em] block overflow-hidden pb-[0.22em]">
                <motion.span variants={rise} className="block">{line}{" "}</motion.span>
              </span>
            ))}
          </h1>

          <motion.div variants={fadeUp} className="mt-8 grid items-end gap-8 lg:grid-cols-[1fr_auto]">
            <div>
              <p className="max-w-xl text-base leading-relaxed font-light text-ivory/80 sm:text-lg">
                Bespoke luxury environments where architectural proportion, tactile materiality and atmospheric light converge.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Magnetic className="flex sm:inline-flex">
                  <a href="#portfolio" className="btn btn-gold w-full">
                    Explore works <ArrowRight size={15} />
                  </a>
                </Magnetic>
                <Magnetic className="flex sm:inline-flex">
                  <button type="button" onClick={onOpenContact} className="btn btn-line w-full">
                    Book a consultation
                  </button>
                </Magnetic>
              </div>
            </div>

            <div className="hidden items-center gap-5 border border-ivory/20 bg-ink/40 px-7 py-5 backdrop-blur-md lg:flex">
              <span className="font-heading text-6xl font-light text-gold">
                {STATS.years.value}{STATS.years.suffix}
              </span>
              <span className="max-w-28 text-[0.68rem] leading-relaxed tracking-[0.22em] uppercase">
                Years of design experience
              </span>
            </div>
          </motion.div>
        </motion.div>

        <div className="mt-10 flex flex-col gap-5 border-t border-ivory/20 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-h-11" aria-live={paused ? "polite" : "off"}>
            <p className="text-sm font-medium tracking-wide">{slide.title} · {slide.place}</p>
            <p className="text-xs text-ivory/60">{slide.caption}{SAMPLE.projects && " · Concept study"}</p>
          </div>

          <div className="flex items-center justify-between gap-5">
            <div className="flex">
              {HERO_SLIDES.map((s, i) => (
                <button
                  key={s.image}
                  type="button"
                  onClick={() => jump(i)}
                  aria-label={`Show ${s.title}`}
                  aria-current={i === index ? "true" : undefined}
                  className="px-1.5 py-4"
                >
                  <span className="block h-px w-6 overflow-hidden bg-ivory/30 sm:w-10">
                    {i === index && (
                      <motion.span
                        key={`${index}-${paused}`}
                        className="block h-full origin-left bg-gold"
                        initial={{ scaleX: paused || reduced ? 1 : 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: DELAY / 1000, ease: "linear" }}
                      />
                    )}
                  </span>
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <button type="button" className="icon-btn" onClick={() => go(-1)} aria-label="Previous slide">
                <ArrowLeft size={16} />
              </button>
              <button type="button" className="icon-btn" onClick={() => setPaused((p) => !p)} aria-label={paused ? "Play slideshow" : "Pause slideshow"}>
                {paused ? <Play size={15} /> : <Pause size={15} />}
              </button>
              <button type="button" className="icon-btn" onClick={() => go(1)} aria-label="Next slide">
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.a
        href="#about"
        aria-label="Scroll to About"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, ease: EASE }}
        className="absolute top-1/2 right-6 hidden -translate-y-1/2 flex-col items-center gap-3 text-[0.62rem] tracking-[0.35em] uppercase hover:text-gold 2xl:flex"
      >
        <span className="[writing-mode:vertical-rl]">Scroll</span>
        <ArrowDown size={14} />
      </motion.a>
    </section>
  );
}
