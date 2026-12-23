import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowRight, ArrowUpRight, X } from "lucide-react";
import Logo from "./ui/Logo";
import { useDialog } from "../hooks/useDialog";
import { useActiveSection } from "../hooks/useActiveSection";
import { NAV, SOCIALS, STUDIO } from "../data/content";
import { EASE, fadeUp, stagger } from "../lib/motion";

// Sections without a nav link are watched too, so the highlight clears on them
const NAV_IDS = [...NAV.map((n) => n.id), "transformations", "why-choose-us", "testimonials", "stats", "faq"];

export default function Header({ onOpenContact }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(NAV_IDS);
  const menuRef = useDialog(open, () => setOpen(false));
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 40));

  // Scroll only after the dialog has unlocked the page and handed focus back:
  // either of those would cancel a smooth scroll already in flight.
  const followLink = (e, id) => {
    e.preventDefault();
    setOpen(false);
    setTimeout(() => {
      history.pushState(null, "", `#${id}`);
      document.getElementById(id)?.scrollIntoView();
    }, 50);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 text-ivory transition-[padding,background-color] duration-500 ${
          scrolled ? "glass py-3" : "bg-transparent py-6"
        }`}
      >
        <div className="shell flex items-center justify-between gap-6">
          <a href="#top" aria-label="AURA Design Studio, back to top">
            <Logo />
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-9 xl:flex">
            {NAV.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={active === id ? "true" : undefined}
                className="link-line text-[0.72rem] font-medium tracking-[0.22em] uppercase hover:text-gold aria-[current=true]:text-gold"
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <button type="button" onClick={onOpenContact} className="btn btn-line hidden sm:inline-flex">
              Get in touch
            </button>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              className="group flex h-12 w-12 flex-col items-end justify-center gap-2 xl:hidden"
            >
              <span className="h-px w-8 bg-current" />
              <span className="h-px w-5 bg-gold transition-all group-hover:w-8" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={menuRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.7, ease: EASE }}
            className="fixed inset-0 z-[80] overflow-y-auto bg-ink text-ivory outline-none"
          >
            <div className="shell flex min-h-full flex-col gap-10 py-6">
              <div className="flex items-center justify-between">
                <Logo />
                <button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="icon-btn">
                  <X size={20} />
                </button>
              </div>

              <motion.nav
                aria-label="Mobile"
                variants={stagger(0.07, 0.2)}
                initial="hidden"
                animate="show"
                className="my-auto flex flex-col"
              >
                {NAV.map(({ id, label }, i) => (
                  <motion.a
                    key={id}
                    variants={fadeUp}
                    href={`#${id}`}
                    onClick={(e) => followLink(e, id)}
                    className="flex items-baseline gap-5 border-b border-ivory/10 py-4 font-heading text-4xl font-light tracking-tight hover:text-gold sm:text-5xl"
                  >
                    <span className="text-xs text-gold">0{i + 1}</span>
                    {label}
                  </motion.a>
                ))}
              </motion.nav>

              <div className="flex flex-col gap-6 pb-4">
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    onOpenContact();
                  }}
                  className="btn btn-gold w-full sm:w-auto sm:self-start"
                >
                  Start a project <ArrowRight size={15} />
                </button>
                <div className="flex flex-wrap gap-x-7 gap-y-3 text-sm text-ivory/70">
                  <a className="link-line" href={`mailto:${STUDIO.email}`}>{STUDIO.email}</a>
                  <a className="link-line" href={STUDIO.phoneHref}>{STUDIO.phone}</a>
                </div>
                <div className="flex gap-6 text-xs tracking-[0.2em] uppercase">
                  {SOCIALS.map((s) => (
                    <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-gold">
                      {s.name} <ArrowUpRight size={12} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
