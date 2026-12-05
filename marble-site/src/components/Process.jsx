/**
 * Process.jsx — "From Stone to Masterpiece" horizontal timeline.
 * A gold progress line draws itself as the section scrolls through the
 * viewport (useScroll + scaleX). Steps pop in with staggered animation.
 */
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { PROCESS } from "../data/site";
import { PROCESS_ICONS } from "./Icons";
import "./Process.css";

export default function Process() {
  const trackRef = useRef(null);

  /* Progress line fills 0→100% while the timeline is on screen */
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 78%", "end 55%"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="process" className="section process">
      <div className="container">
        <div className="section-head--center">
          <span className="eyebrow">How We Work</span>
          <h2 className="section-title">From Stone to Masterpiece</h2>
          <p className="section-subtitle">
            Five controlled stages stand between a raw quarry block and the
            surface your family will live with for decades.
          </p>
        </div>

        <div className="process__track" ref={trackRef}>
          {/* Base + animated progress rails */}
          <div className="process__rail" aria-hidden="true">
            <motion.div className="process__rail-fill" style={{ scaleX: lineScale }} />
          </div>

          <ol className="process__steps">
            {PROCESS.map(({ step, icon, title, description }, i) => {
              const Icon = PROCESS_ICONS[icon];
              return (
                <motion.li
                  key={step}
                  className="process__step"
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                >
                  {/* Node sits on the rail */}
                  <span className="process__node" aria-hidden="true">
                    <Icon size={22} />
                  </span>

                  <span className="process__index">{step}</span>
                  <h3 className="process__title">{title}</h3>
                  <p className="process__desc">{description}</p>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
