import { ArrowRight, ArrowUp, ArrowUpRight } from "lucide-react";
import { Heading, Reveal } from "./ui/Reveal";
import Logo from "./ui/Logo";
import Magnetic from "./ui/Magnetic";
import { NAV, SAMPLE, SOCIALS, STUDIO } from "../data/content";

const SAMPLE_LABELS = { projects: "projects", testimonials: "testimonials", figures: "figures", transformations: "before/after photos", rates: "estimator rates" };
const sampled = Object.keys(SAMPLE_LABELS).filter((k) => SAMPLE[k]).map((k) => SAMPLE_LABELS[k]);
const sampleNote = sampled.length > 1 ? `${sampled.slice(0, -1).join(", ")} and ${sampled.at(-1)}` : sampled[0];

export default function Footer({ onOpenContact }) {
  return (
    <footer className="bg-ink-deep pb-28 text-ivory on-dark md:pb-24">
      <div className="shell">
        <div className="flex flex-col items-center border-b border-ivory/15 py-24 text-center">
          <Heading lines={["Let's design", <em key="em">your next chapter.</em>]} />
          <Reveal className="mt-10">
            <Magnetic>
              <button type="button" onClick={onOpenContact} className="btn btn-gold">
                Start a conversation <ArrowRight size={15} />
              </button>
            </Magnetic>
          </Reveal>
        </div>

        <div className="grid gap-12 py-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo stacked className="w-56 sm:w-64" />
          </div>

          <nav aria-label="Footer" className="md:col-span-2">
            <p className="mb-5 text-[0.65rem] tracking-[0.3em] text-gold uppercase">Explore</p>
            <ul className="space-y-3">
              {NAV.map(({ id, label }) => (
                <li key={id}>
                  <a href={`#${id}`} className="link-line font-light">{label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <p className="mb-5 text-[0.65rem] tracking-[0.3em] text-gold uppercase">Studio</p>
            <address className="space-y-3 font-light not-italic">
              <p className="text-ivory/70">
                {STUDIO.address[0]}
                <br />
                {STUDIO.address[1]}
              </p>
              <p><a href={`mailto:${STUDIO.email}`} className="link-line break-all">{STUDIO.email}</a></p>
              <p><a href={STUDIO.phoneHref} className="link-line">{STUDIO.phone}</a></p>
            </address>
          </div>

          <div className="md:col-span-2">
            <p className="mb-5 text-[0.65rem] tracking-[0.3em] text-gold uppercase">Follow</p>
            <ul className="space-y-3">
              {SOCIALS.map((s) => (
                <li key={s.name}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="link-line inline-flex items-center gap-1 font-light">
                    {s.name} <ArrowUpRight size={13} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-5 border-t border-ivory/15 pt-8 text-center text-xs text-ivory/60 md:flex-row md:text-left">
          <p>
            © {new Date().getFullYear()} AURA Design Studio.
            {sampleNote && ` ${sampleNote[0].toUpperCase()}${sampleNote.slice(1)} are illustrative.`}
          </p>
          <div className="flex items-center gap-6">
            <a href="https://orbit-dev-studio.vercel.app/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-gold">
              Handcrafted in India by OrbitDevStudio
              <img src="/brand/orbit-logo.png" alt="" loading="lazy" className="h-4 w-auto" />
            </a>
            <a href="#top" aria-label="Back to top" className="icon-btn text-ivory">
              <ArrowUp size={16} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
