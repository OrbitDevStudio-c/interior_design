import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play, Quote } from "lucide-react";
import { Reveal } from "./ui/Reveal";
import { useCarousel } from "../hooks/useCarousel";
import { CONFIG, SAMPLE, TESTIMONIALS } from "../data/content";
import { slide, swipeDirection } from "../lib/motion";

export default function Testimonials() {
  const [stopped, setStopped] = useState(false);
  const [engaged, setEngaged] = useState(false);
  const paused = stopped || engaged;
  const { index, direction, go, jump } = useCarousel(TESTIMONIALS.length, { delay: 8000, paused });
  const item = TESTIMONIALS[index];

  return (
    <section id="testimonials" className="section" aria-labelledby="testimonials-title">
      <div
        className="shell"
        aria-roledescription="carousel"
        onPointerEnter={(e) => e.pointerType === "mouse" && setEngaged(true)}
        onPointerLeave={() => setEngaged(false)}
        onFocus={() => setEngaged(true)}
        onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setEngaged(false)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
      >
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <h2 id="testimonials-title" className="eyebrow text-gold-ink">Client voices</h2>
            <Quote aria-hidden="true" size={72} strokeWidth={0.75} className="mt-10 text-gold" />
            {SAMPLE.testimonials && (
              <p className="mt-6 max-w-xs text-sm text-body/70">
                Illustrative testimonials, written to show the experience we design for.
              </p>
            )}
            {CONFIG.googleReviewsUrl && (
              <a href={CONFIG.googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line mt-8 text-ink">
                Read our Google reviews <ArrowUpRight size={15} />
              </a>
            )}
          </Reveal>

          <div className="lg:col-span-8">
            <div className="grid min-h-[24rem] overflow-hidden sm:min-h-[20rem]" aria-live={paused ? "polite" : "off"}>
              <AnimatePresence initial={false} custom={direction}>
                <motion.figure
                  key={index}
                  custom={direction}
                  variants={slide}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.2}
                  onDragEnd={(_, info) => {
                    const step = swipeDirection(info);
                    if (step) go(step);
                  }}
                  className="cursor-grab touch-pan-y [grid-area:1/1] active:cursor-grabbing"
                >
                  <blockquote className="font-heading text-2xl leading-relaxed font-light text-ink sm:text-3xl lg:text-4xl lg:leading-snug">
                    {item.quote}
                  </blockquote>
                  <figcaption className="mt-8 border-l-2 border-gold pl-5">
                    <p className="font-heading font-medium text-ink">{item.name}</p>
                    <p className="text-sm text-body/70">{item.role} · {item.place}</p>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-5 border-t border-ink/15 pt-6">
              <div className="flex">
                {TESTIMONIALS.map((t, i) => (
                  <button key={t.name} type="button" onClick={() => jump(i)} aria-label={`Show testimonial ${i + 1}`} aria-current={i === index ? "true" : undefined} className="group px-1.5 py-4">
                    <span className="block h-0.5 w-5 bg-ink/20 transition-all duration-500 ease-luxe group-aria-[current=true]:w-12 group-aria-[current=true]:bg-gold" />
                  </button>
                ))}
              </div>
              <div className="flex gap-2 text-ink">
                <button type="button" className="icon-btn" onClick={() => go(-1)} aria-label="Previous testimonial"><ArrowLeft size={16} /></button>
                <button type="button" className="icon-btn" onClick={() => setStopped((s) => !s)} aria-label={stopped ? "Play testimonials" : "Pause testimonials"}>
                  {stopped ? <Play size={15} /> : <Pause size={15} />}
                </button>
                <button type="button" className="icon-btn" onClick={() => go(1)} aria-label="Next testimonial"><ArrowRight size={16} /></button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
