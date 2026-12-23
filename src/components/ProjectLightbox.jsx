import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Share2, X } from "lucide-react";
import Picture from "./ui/Picture";
import { useDialog } from "../hooks/useDialog";
import { useCarousel } from "../hooks/useCarousel";
import { SAMPLE } from "../data/content";
import { photo } from "../lib/images";
import { EASE, slide, swipeDirection } from "../lib/motion";

export default function ProjectLightbox({ project, ...props }) {
  const ref = useDialog(Boolean(project), props.onClose);

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          key="lightbox"
          ref={ref}
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          aria-label={project.name}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-[90] bg-ink-deep text-ivory outline-none"
        >
          {/* Keyed so gallery position and scroll reset per project */}
          <Viewer key={project.id} project={project} {...props} />
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

function Viewer({ project, list, onClose, onSelect, onEnquire }) {
  const { images } = project;
  const { index, direction, go, jump } = useCarousel(images.length);
  const position = list.findIndex((p) => p.id === project.id);
  const next = list.length > 1 ? list[(position + 1) % list.length] : null;

  useEffect(() => {
    const onKey = (e) => {
      // Leave the arrows to the video's own seek controls
      if (e.target.tagName === "VIDEO") return;
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  const specs = [
    ["Location", project.location],
    ["Configuration", project.type],
    ["Built-up area", project.area],
    ["Timeline", project.timeline],
  ];

  const [copied, setCopied] = useState(false);
  const share = async () => {
    const url = `${location.origin}${location.pathname}#project/${project.slug}`;
    if (navigator.share) {
      // A dismissed share sheet rejects; nothing to do then
      await navigator.share({ title: `${project.name} | AURA Design Studio`, url }).catch(() => {});
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.prompt("Copy this link", url);
    }
  };

  return (
    <motion.div
      initial={{ y: 40 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.7, ease: EASE }}
      className="h-full overflow-y-auto overscroll-contain"
    >
      <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-ivory/10 bg-ink-deep/95 px-5 py-3 sm:px-8">
        <div>
          <p className="text-[0.65rem] tracking-[0.24em] text-gold uppercase">{project.category}{SAMPLE.projects && " · Concept study"}</p>
          <h2 className="text-lg font-light sm:text-2xl">{project.name}</h2>
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={share} className="btn btn-line min-h-12 px-4 sm:px-5">
            {copied ? <Check size={16} /> : <Share2 size={16} />}
            <span className="hidden sm:inline" aria-live="polite">{copied ? "Link copied" : "Share"}</span>
            <span className="sr-only sm:hidden">{copied ? "Link copied" : "Share project"}</span>
          </button>
          <button type="button" onClick={onClose} aria-label="Close project" className="icon-btn">
            <X size={18} />
          </button>
        </div>
      </div>

      <div className="relative h-[52svh] overflow-hidden sm:h-[72svh]">
        <AnimatePresence initial={false} custom={direction}>
          <motion.img
            key={index}
            custom={direction}
            variants={slide}
            initial="enter"
            animate="center"
            exit="exit"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.25}
            onDragEnd={(_, info) => {
              const step = swipeDirection(info);
              if (step) go(step);
            }}
            src={photo(images[index], 1800, 75)}
            alt={`${project.name}, view ${index + 1} of ${images.length}`}
            className="absolute inset-0 h-full w-full cursor-grab touch-pan-y object-contain active:cursor-grabbing"
          />
        </AnimatePresence>
        <button type="button" onClick={() => go(-1)} aria-label="Previous image" className="icon-btn absolute top-1/2 left-3 -translate-y-1/2 bg-ink/70 sm:left-6">
          <ArrowLeft size={18} />
        </button>
        <button type="button" onClick={() => go(1)} aria-label="Next image" className="icon-btn absolute top-1/2 right-3 -translate-y-1/2 bg-ink/70 sm:right-6">
          <ArrowRight size={18} />
        </button>
        <p aria-live="polite" className="absolute right-4 bottom-3 bg-ink/80 px-3 py-1 text-xs tracking-widest tabular-nums">
          {index + 1} / {images.length}
        </p>
      </div>

      <div className="no-scrollbar flex justify-start gap-3 overflow-x-auto p-4 sm:justify-center">
        {images.map((id, i) => (
          <button
            key={id}
            type="button"
            onClick={() => jump(i)}
            aria-label={`Show view ${i + 1}`}
            aria-current={i === index ? "true" : undefined}
            className="h-16 w-24 shrink-0 border border-transparent opacity-45 transition hover:opacity-90 aria-[current=true]:border-gold aria-[current=true]:opacity-100"
          >
            <Picture id={id} alt="" sizes="96px" />
          </button>
        ))}
      </div>

      <div className="shell grid gap-12 py-12 lg:grid-cols-2">
        <div>
          <p className="font-heading text-2xl leading-snug font-light">{project.desc}</p>
          {[
            ["The brief", project.brief],
            ["Our approach", project.approach],
          ].map(
            ([title, text]) =>
              text && (
                <div key={title} className="mt-8">
                  <h3 className="text-[0.65rem] tracking-[0.24em] text-gold uppercase">{title}</h3>
                  <p className="mt-2 text-lg leading-relaxed font-light text-ivory/80">{text}</p>
                </div>
              ),
          )}
          {project.materials?.length > 0 && (
            <div className="mt-8">
              <h3 className="text-[0.65rem] tracking-[0.24em] text-gold uppercase">Materials</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.materials.map((m) => (
                  <li key={m} className="border border-ivory/20 px-3 py-1.5 text-sm">{m}</li>
                ))}
              </ul>
            </div>
          )}
          <dl className="mt-10 grid grid-cols-2 border-t border-ivory/15">
            {specs.map(([label, value]) => (
              <div key={label} className="border-b border-ivory/15 py-5 pr-4">
                <dt className="text-[0.65rem] tracking-[0.24em] text-gold uppercase">{label}</dt>
                <dd className="mt-1">{value}</dd>
              </div>
            ))}
          </dl>
          <button type="button" onClick={onEnquire} className="btn btn-gold mt-8 w-full sm:w-auto">
            Plan a similar space <ArrowRight size={15} />
          </button>
        </div>

        <figure>
          <video controls playsInline preload="none" poster={photo(images[0], 960, 60)} className="aspect-video w-full bg-black object-cover">
            <source src={project.video} type="video/mp4" />
          </video>
          <figcaption className="mt-3 text-xs tracking-[0.24em] text-ivory/60 uppercase">Studio walkthrough film</figcaption>
        </figure>
      </div>

      {next && (
        <button type="button" onClick={() => onSelect(next)} className="group flex w-full items-center justify-between gap-4 border-t border-ivory/15 px-5 py-8 text-left -outline-offset-4 sm:px-8">
          <span>
            <span className="block text-[0.65rem] tracking-[0.24em] text-ivory/60 uppercase">Next project</span>
            <span className="mt-1 block font-heading text-2xl font-light group-hover:text-gold sm:text-4xl">{next.name}</span>
          </span>
          <ArrowRight className="shrink-0 transition-transform duration-500 group-hover:translate-x-2" />
        </button>
      )}
    </motion.div>
  );
}
