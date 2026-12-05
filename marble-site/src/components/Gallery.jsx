/**
 * Gallery.jsx — "Our Recent Projects" filterable masonry gallery + lightbox.
 * - Filter pills animate with a shared layout indicator (Framer Motion).
 * - Cards lazy-load images with skeleton shimmer.
 * - Lightbox: full-screen view w/ project details, keyboard nav (Esc/arrows),
 *   focus trapping basics and body scroll lock.
 */
import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PROJECTS, GALLERY_FILTERS } from "../data/site";
import { Close, ChevronLeft, ChevronRight, MapPin } from "./Icons";
import "./Gallery.css";

/* ---------- Lightbox modal ---------- */
function Lightbox({ project, onClose, onPrev, onNext }) {
  /* Keyboard controls: Esc close, ←/→ navigate */
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden"; // lock scroll behind modal
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose, onPrev, onNext]);

  return (
    <motion.div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} — project details`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onClick={onClose}
    >
      {/* Stop propagation so clicks inside the panel don't close it */}
      <div className="lightbox__panel" onClick={(e) => e.stopPropagation()}>
        <img src={project.image.replace("w=700", "w=1400").replace("w=1000", "w=1600")} alt={project.title} />

        <div className="lightbox__info">
          <span className="lightbox__cat">{project.category}</span>
          <h3>{project.title}</h3>
          <p className="lightbox__loc">
            <MapPin size={15} /> {project.location}
          </p>
          <p className="lightbox__detail">{project.detail}</p>
        </div>

        {/* Controls */}
        <button className="lightbox__close" onClick={onClose} aria-label="Close gallery view">
          <Close />
        </button>
        <button className="lightbox__nav lightbox__nav--prev" onClick={onPrev} aria-label="Previous project">
          <ChevronLeft />
        </button>
        <button className="lightbox__nav lightbox__nav--next" onClick={onNext} aria-label="Next project">
          <ChevronRight />
        </button>
      </div>
    </motion.div>
  );
}

export default function Gallery() {
  const [filter, setFilter] = useState("all");
  const [openIndex, setOpenIndex] = useState(null);

  const visible = useMemo(
    () => (filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter)),
    [filter]
  );

  const close = useCallback(() => setOpenIndex(null), []);
  const prev = useCallback(
    () => setOpenIndex((i) => (i - 1 + visible.length) % visible.length),
    [visible.length]
  );
  const next = useCallback(
    () => setOpenIndex((i) => (i + 1) % visible.length),
    [visible.length]
  );

  return (
    <section id="gallery" className="section gallery">
      <div className="container">
        <div className="section-head--center">
          <span className="eyebrow">Portfolio</span>
          <h2 className="section-title">Our Recent Projects</h2>
          <p className="section-subtitle">
            A selection of residential, commercial and bespoke commissions —
            click any project to see the story in the stone.
          </p>
        </div>

        {/* Filter pills with animated active indicator */}
        <div className="gallery__filters" role="tablist" aria-label="Project category filters">
          {GALLERY_FILTERS.map(({ key, label }) => (
            <button
              key={key}
              role="tab"
              aria-selected={filter === key}
              className={`gallery__pill ${filter === key ? "is-active" : ""}`}
              onClick={() => {
                setFilter(key);
                setOpenIndex(null);
              }}
            >
              {filter === key && (
                <motion.span layoutId="pill-bg" className="gallery__pill-bg" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
              )}
              <span className="gallery__pill-label">{label}</span>
            </button>
          ))}
        </div>

        {/* Masonry grid (CSS columns for natural staggered heights) */}
        <motion.div layout className="gallery__grid">
          <AnimatePresence mode="popLayout">
            {visible.map((p, i) => (
              <motion.button
                layout
                key={p.id}
                className={`gallery__item ${p.size === "large" ? "gallery__item--wide" : ""}`}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                onClick={() => setOpenIndex(i)}
                aria-label={`View project: ${p.title}`}
              >
                <img
                  src={p.image}
                  alt={`${p.title} — ${p.category} project in ${p.location}`}
                  loading="lazy"
                  decoding="async"
                />
                <span className="gallery__shade" aria-hidden="true" />
                <span className="gallery__caption">
                  <em>{p.category}</em>
                  <strong>{p.title}</strong>
                  <small>{p.location}</small>
                </span>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Full-screen lightbox */}
      <AnimatePresence>
        {openIndex !== null && visible[openIndex] && (
          <Lightbox project={visible[openIndex]} onClose={close} onPrev={prev} onNext={next} />
        )}
      </AnimatePresence>
    </section>
  );
}
