/**
 * About.jsx — Split layout: parallax factory image + legacy copy +
 * animated stat counters (count up when scrolled into view).
 */
import { useEffect, useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { ABOUT } from "../data/site";
import "./About.css";

/* ---------- Animated counter ---------- */
function Counter({ value, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [display, setDisplay] = useState(0);

  // Ease-out count-up over ~1.6s once visible
  useEffect(() => {
    if (!inView) return;
    let raf;
    const start = performance.now();
    const duration = 1600;
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3); // cubic ease-out
      setDisplay(Math.round(eased * value));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {display.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function About() {
  const imgWrap = useRef(null);

  /* Subtle parallax on the image as the section passes through viewport */
  const { scrollYProgress } = useScroll({
    target: imgWrap,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);

  return (
    <section id="about" className="section about">
      <div className="container about__grid">
        {/* Left: framed image with parallax + floating badge */}
        <motion.div
          className="about__media"
          ref={imgWrap}
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="about__frame">
            <motion.img
              style={{ y }}
              src={ABOUT.image}
              alt="StoneCraft artisan hand-polishing a marble slab inside the factory workshop"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="about__badge" aria-hidden="true">
            <strong>Est.</strong>
            <span>1998</span>
          </div>
          {/* Decorative gold outline offset behind the photo */}
          <div className="about__outline" aria-hidden="true" />
        </motion.div>

        {/* Right: story copy */}
        <motion.div
          className="about__copy"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="eyebrow">Our Legacy</span>
          <h2 className="section-title">{ABOUT.heading}</h2>

          {ABOUT.paragraphs.map((p, i) => (
            <p key={i} className="about__text">
              {p}
            </p>
          ))}

          {/* Stats row */}
          <dl className="about__stats">
            {ABOUT.stats.map(({ value, suffix, label }) => (
              <div className="about__stat" key={label}>
                <dt className="sr-only">{label}</dt>
                <dd>
                  <span className="about__stat-value">
                    <Counter value={value} suffix={suffix} />
                  </span>
                  <span className="about__stat-label">{label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>
    </section>
  );
}
