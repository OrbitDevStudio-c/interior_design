import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import ConsultationForm from "./ConsultationForm";
import { useDialog } from "../hooks/useDialog";
import { EASE } from "../lib/motion";

// `preset` is null when closed, or the form's starting values when open.
export default function ContactModal({ preset, onClose }) {
  const isOpen = preset !== null;
  const ref = useDialog(isOpen, onClose);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex justify-end bg-ink-deep/75 backdrop-blur-sm"
          onClick={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            ref={ref}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-labelledby="enquiry-title"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.6, ease: EASE }}
            className="h-full w-full max-w-xl overflow-y-auto overscroll-contain bg-ivory p-6 outline-none sm:p-12"
          >
            <div className="mb-10 flex items-start justify-between gap-4 text-ink">
              <div>
                <p className="eyebrow text-gold-ink">Consultation</p>
                <h2 id="enquiry-title" className="mt-4 text-3xl font-light sm:text-4xl">Let ideas take shape</h2>
              </div>
              <button type="button" onClick={onClose} aria-label="Close enquiry form" className="icon-btn">
                <X size={18} />
              </button>
            </div>
            <ConsultationForm initial={preset} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
