/**
 * Hero.jsx — Full-screen cinematic hero.
 * Video background (with poster + image fallback), dark overlay, staggered
 * fade-in headline, dual CTAs and an animated scroll indicator.
 */
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { HERO, COMPANY } from "../data/site";
import { scrollToSection } from "../hooks/useLenis";
import { ArrowRight } from "./Icons";
import ripple from "../utils/ripple";
import "./Hero.css";

/* Reusable fade-up variants with stagger */
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.16, delayChildren: 0.25 } },
};

const item = {
  hidden: { opacity: 0, y: 34 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  const ref = useRef(null);

  /* Subtle parallax: content drifts up while video scales as you scroll */
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  return (
    <section id="home" className="hero marble-noise" ref={ref}>
      {/* Background media layer */}
      <motion.div className="hero__media" style={{ scale: videoScale }} aria-hidden="true">
        <video
          className="hero__video"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={HERO.poster}
        >
          <source src={HERO.video} type="video/mp4" />
        </video>
        {/* If the remote video fails, the poster image keeps the hero beautiful */}
        <img className="hero__fallback" src={HERO.poster} alt="" loading="eager" />
        <div className="hero__overlay" />
        <div className="hero__vignette" />
      </motion.div>

      {/* Foreground copy */}
      <motion.div className="hero__content container" style={{ y: textY, opacity: textOpacity }}>
        <motion.p variants={container} initial="hidden" animate="show" className="hero__eyebrow-wrap">
          <motion.span variants={item} className="hero__eyebrow">
            Marble &amp; Ceiling Manufacturing Since {COMPANY.since}
          </motion.span>
        </motion.p>

        <motion.h1
          variants={container}
          initial="hidden"
          animate="show"
          className="hero__title"
        >
          {HERO.title.split(" ").map((word, i) => (
            <motion.span key={i} variants={item} className="hero__word">
              {word === "Elegance" ? <em>{word}</em> : word}&nbsp;
            </motion.span>
          ))}
        </motion.h1>

        <motion.p variants={container} initial="hidden" animate="show">
          <motion.span variants={item} className="hero__subtitle">
            {HERO.subtitle}
          </motion.span>
        </motion.p>

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="hero__ctas"
        >
          <motion.span variants={item}>
            <button
              className="btn btn-primary"
              onPointerDown={ripple}
              onClick={() => scrollToSection("products")}
            >
              Explore Our Work <ArrowRight />
            </button>
          </motion.span>
          <motion.span variants={item}>
            <button className="btn btn-outline" onClick={() => scrollToSection("contact")}>
              Contact Us
            </button>
          </motion.span>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.button
        className="hero__scroll"
        onClick={() => scrollToSection("about")}
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
      >
        <span className="hero__scroll-line" aria-hidden="true">
          <span className="hero__scroll-dot" />
        </span>
        <span className="hero__scroll-text">Scroll</span>
      </motion.button>
    </section>
  );
}
