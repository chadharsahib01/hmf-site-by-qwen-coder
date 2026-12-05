/**
 * Testimonials.jsx — "What Our Clients Say" auto-playing carousel.
 * - 6s autoplay, pauses on hover/focus (accessibility).
 * - Prev/next arrows + clickable dot indicators.
 * - AnimatePresence crossfade/slide between quotes.
 */
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { TESTIMONIALS } from "../data/site";
import { ChevronLeft, ChevronRight, Quote, Star } from "./Icons";
import "./Testimonials.css";

const AUTOPLAY_MS = 6000;

export default function Testimonials() {
  const [[index, direction], setState] = useState([0, 1]);
  const [paused, setPaused] = useState(false);
  const timer = useRef(null);

  const paginate = useCallback(
    (dir) =>
      setState(([i]) => [(i + dir + TESTIMONIALS.length) % TESTIMONIALS.length, dir]),
    []
  );

  /* Autoplay interval, reset whenever index/paused changes */
  useEffect(() => {
    if (paused) return undefined;
    timer.current = setInterval(() => paginate(1), AUTOPLAY_MS);
    return () => clearInterval(timer.current);
  }, [paused, index, paginate]);

  const t = TESTIMONIALS[index];

  /* Slide variants depend on navigation direction */
  const variants = {
    enter: (d) => ({ opacity: 0, x: d > 0 ? 90 : -90 }),
    center: { opacity: 1, x: 0 },
    exit: (d) => ({ opacity: 0, x: d > 0 ? -90 : 90 }),
  };

  return (
    <section id="testimonials" className="section testimonials">
      <div className="container">
        <div className="section-head--center">
          <span className="eyebrow">Client Voices</span>
          <h2 className="section-title">What Our Clients Say</h2>
        </div>

        <div
          className="testimonials__stage"
          onMouseEnter={() => setPaused(true)}   /* pause for reading */
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
        >
          {/* Arrow (desktop) */}
          <button
            className="testimonials__arrow"
            onClick={() => paginate(-1)}
            aria-label="Previous testimonial"
          >
            <ChevronLeft />
          </button>

          {/* Active quote card */}
          <div className="testimonials__viewport" aria-live="polite">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.figure
                key={index}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="testimonials__card"
              >
                <Quote className="testimonials__quote-mark" />

                {/* Star rating */}
                <div className="testimonials__stars" role="img" aria-label={`${t.rating} out of 5 stars`}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} filled={i < t.rating} size={17} />
                  ))}
                </div>

                <blockquote className="testimonials__quote">{t.quote}</blockquote>

                <figcaption className="testimonials__author">
                  <img src={t.avatar} alt="" loading="lazy" width="64" height="64" />
                  <div>
                    <strong>{t.name}</strong>
                    <span>{t.role}</span>
                  </div>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          {/* Arrow (desktop) */}
          <button
            className="testimonials__arrow"
            onClick={() => paginate(1)}
            aria-label="Next testimonial"
          >
            <ChevronRight />
          </button>
        </div>

        {/* Dot indicators */}
        <div className="testimonials__dots" role="tablist" aria-label="Choose testimonial">
          {TESTIMONIALS.map(({ name }, i) => (
            <button
              key={name}
              role="tab"
              aria-selected={i === index}
              aria-label={`Show testimonial ${i + 1}`}
              className={`testimonials__dot ${i === index ? "is-active" : ""}`}
              onClick={() => setState([i, i > index ? 1 : -1])}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
