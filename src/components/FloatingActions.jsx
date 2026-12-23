import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { MessageCircle, Pause, Phone, Play } from "lucide-react";
import { STUDIO, whatsappLink } from "../data/content";
import { EASE } from "../lib/motion";

const SPEED = 60; // px per second

// Opt-in hands-free tour of the page. Any interaction from the visitor ends it.
function useTour() {
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    let frame;
    let last = performance.now();
    let y = window.scrollY;

    const step = (now) => {
      y += (SPEED * Math.min(now - last, 50)) / 1000;
      last = now;
      window.scrollTo({ top: y, behavior: "instant" });
      if (y >= document.documentElement.scrollHeight - window.innerHeight) setRunning(false);
      else frame = requestAnimationFrame(step);
    };

    const stop = (e) => {
      if (!e.target.closest?.("[data-tour]")) setRunning(false);
    };
    const events = ["wheel", "touchstart", "pointerdown", "keydown"];
    events.forEach((name) => window.addEventListener(name, stop, { passive: true }));
    frame = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(frame);
      events.forEach((name) => window.removeEventListener(name, stop));
    };
  }, [running]);

  return [running, setRunning];
}

export default function FloatingActions({ onOpenContact }) {
  const [visible, setVisible] = useState(false);
  const [touring, setTouring] = useTour();
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => setVisible(y > window.innerHeight * 0.7));

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="fixed inset-x-3 bottom-3 z-40 flex gap-2 text-ivory md:inset-x-auto md:right-5 md:bottom-5"
        >
          {!reduced && (
            <button type="button" data-tour onClick={() => setTouring((t) => !t)} aria-pressed={touring} aria-label={touring ? "Stop auto tour" : "Start auto tour"} className="icon-btn glass">
              {touring ? <Pause size={16} /> : <Play size={16} />}
            </button>
          )}
          <a href={STUDIO.phoneHref} aria-label="Call the studio" className="icon-btn glass md:hidden">
            <Phone size={17} />
          </a>
          <a href={whatsappLink("Hi AURA Design Studio, I would like a consultation.")} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp the studio" className="icon-btn glass">
            <MessageCircle size={17} />
          </a>
          <button type="button" onClick={onOpenContact} className="btn btn-gold flex-1 md:hidden">
            Enquire
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
