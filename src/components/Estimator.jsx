import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Clock } from "lucide-react";
import { Heading, Reveal } from "./ui/Reveal";
import { BUDGETS, ESTIMATOR, SAMPLE } from "../data/content";
import { EASE } from "../lib/motion";

const { area: AREA, types: TYPES, finishes: FINISHES, split: SPLIT } = ESTIMATOR;

const inr = (n) => {
  if (n >= 1e7) return `₹${(n / 1e7).toFixed(2).replace(/\.?0+$/, "")} Cr`;
  return `₹${(n / 1e5).toFixed(n >= 1e6 ? 0 : 1).replace(/\.0$/, "")} L`;
};

// Closest band in the consultation form's budget pills
const budgetBand = (mid) => {
  const i = [1e6, 2.5e6, 5e6, 1e7].findIndex((limit) => mid < limit);
  return BUDGETS[i === -1 ? BUDGETS.length - 1 : i];
};

const clampArea = (v) => Math.min(AREA.max, Math.max(AREA.min, Math.round(v / AREA.step) * AREA.step || AREA.min));

export default function Estimator({ onQuote }) {
  const id = useId();
  const [type, setType] = useState(TYPES[0]);
  const [finish, setFinish] = useState(FINISHES[1]);
  const [area, setArea] = useState(AREA.initial);
  const [draft, setDraft] = useState(String(AREA.initial));

  const total = area * finish.rate * type.factor;
  const low = Math.round((total * 0.9) / 1e4) * 1e4;
  const high = Math.round((total * 1.15) / 1e4) * 1e4;
  const weeks = Math.round(Math.min(32, Math.max(6, 6 + area / 300)) * finish.weeks);
  const range = `${inr(low)} – ${inr(high)}`;
  const fill = ((area - AREA.min) / (AREA.max - AREA.min)) * 100;

  const commitDraft = () => {
    const next = clampArea(Number(draft.replace(/\D/g, "")));
    setArea(next);
    setDraft(String(next));
  };

  const quote = () =>
    onQuote({
      projectType: type.label,
      budget: budgetBand((low + high) / 2),
      message: `Estimator: ${type.label}, ${area.toLocaleString("en-IN")} sq. ft., ${finish.label} finish. Indicative ${range}, about ${weeks} weeks.`,
    });

  return (
    <section id="estimate" className="section">
      <div className="shell">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal as="p" className="eyebrow mb-8 text-gold-ink">Cost estimator</Reveal>
            <Heading className="text-ink" lines={["What will your", <em key="em">space cost?</em>]} />
          </div>
          <Reveal as="p" className="text-lg font-light lg:col-span-5">
            A quick, indicative range for design and execution. Your detailed quote follows the free consultation.
          </Reveal>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="space-y-11 lg:col-span-7">
            <fieldset>
              <legend className="mb-4 text-[0.68rem] font-medium tracking-[0.22em] uppercase">1 · Property type</legend>
              <div className="flex flex-wrap gap-2">
                {TYPES.map((t) => (
                  <label key={t.label} className="cursor-pointer">
                    <input type="radio" name={`${id}-type`} checked={type === t} onChange={() => setType(t)} className="peer sr-only" />
                    <span className="block border border-ink/20 px-4 py-2.5 text-sm transition-colors peer-checked:border-ink peer-checked:bg-ink peer-checked:text-ivory peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-gold hover:border-gold">
                      {t.label}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div>
              <div className="mb-4 flex items-end justify-between gap-4">
                <label htmlFor={`${id}-area`} className="text-[0.68rem] font-medium tracking-[0.22em] uppercase">2 · Carpet area</label>
                <span className="flex items-baseline gap-2">
                  <input
                    aria-label="Carpet area in square feet"
                    inputMode="numeric"
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    onBlur={commitDraft}
                    onKeyDown={(e) => e.key === "Enter" && commitDraft()}
                    className="w-24 border-b border-ink/25 bg-transparent text-right font-heading text-3xl font-light text-ink outline-none focus:border-gold"
                  />
                  <span className="text-sm">sq. ft.</span>
                </span>
              </div>
              <input
                id={`${id}-area`}
                type="range"
                min={AREA.min}
                max={AREA.max}
                step={AREA.step}
                value={area}
                onChange={(e) => {
                  setArea(Number(e.target.value));
                  setDraft(e.target.value);
                }}
                style={{ "--fill": `${fill}%` }}
                className="range w-full"
              />
              <div className="mt-2 flex justify-between text-xs text-body/60">
                <span>{AREA.min.toLocaleString("en-IN")}</span>
                <span>{AREA.max.toLocaleString("en-IN")}</span>
              </div>
            </div>

            <fieldset>
              <legend className="mb-4 text-[0.68rem] font-medium tracking-[0.22em] uppercase">3 · Finish level</legend>
              <div className="grid gap-3 sm:grid-cols-3">
                {FINISHES.map((f) => (
                  <label key={f.label} className="cursor-pointer">
                    <input type="radio" name={`${id}-finish`} checked={finish === f} onChange={() => setFinish(f)} className="peer sr-only" />
                    <span className="flex h-full flex-col border border-ink/20 p-5 transition-colors peer-checked:border-gold peer-checked:bg-gold/15 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-gold hover:border-gold">
                      <span className="font-heading text-lg text-ink">{f.label}</span>
                      <span className="mt-1 text-xs tracking-[0.15em] text-gold-ink uppercase">₹{f.rate.toLocaleString("en-IN")} / sq. ft.</span>
                      <span className="mt-3 text-sm leading-relaxed">{f.desc}</span>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
          </Reveal>

          <Reveal delay={0.15} className="lg:col-span-5">
            <div className="on-dark bg-ink p-7 text-ivory sm:p-10 lg:sticky lg:top-28" aria-live="polite">
              <p className="text-[0.68rem] tracking-[0.24em] text-gold uppercase">Indicative investment</p>
              <div className="mt-4 min-h-[3.5rem] overflow-hidden sm:min-h-[4.5rem]">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.p
                    key={range}
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: "-100%", opacity: 0 }}
                    transition={{ duration: 0.45, ease: EASE }}
                    className="font-heading text-[clamp(2rem,1.4rem+2.4vw,3.25rem)] leading-tight font-light tracking-[-0.03em]"
                  >
                    {range}
                  </motion.p>
                </AnimatePresence>
              </div>
              <p className="mt-3 flex items-center gap-2 text-ivory/75">
                <Clock size={16} className="text-gold" /> About {weeks} weeks from approved design to handover
              </p>

              <dl className="mt-8 space-y-4 border-t border-ivory/15 pt-6">
                {SPLIT.map((s) => (
                  <div key={s.label}>
                    <div className="flex justify-between gap-4 text-sm">
                      <dt className="text-ivory/75">{s.label}</dt>
                      <dd>{inr(((low + high) / 2) * s.share)}</dd>
                    </div>
                    <div className="mt-2 h-px bg-ivory/15">
                      <motion.div className="h-full origin-left bg-gold" initial={{ scaleX: 0 }} whileInView={{ scaleX: s.share }} viewport={{ once: true }} transition={{ duration: 1.2, ease: EASE }} />
                    </div>
                  </div>
                ))}
              </dl>

              <button type="button" onClick={quote} className="btn btn-gold mt-10 w-full">
                Get my detailed quote <ArrowRight size={15} />
              </button>
              <p className="mt-4 text-xs leading-relaxed text-ivory/55">
                {SAMPLE.rates ? "Sample rates for illustration. " : ""}Excludes civil and structural work, appliances and taxes. Final pricing depends on site conditions and selections.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
