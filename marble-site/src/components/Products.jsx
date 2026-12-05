/**
 * Products.jsx — "Our Craftsmanship" masonry-style card grid.
 * Hover: image zoom + overlay darkens + text slides up. Skeleton loader while
 * each image decodes. Cards stagger in on scroll (IntersectionObserver via FM).
 */
import { useState } from "react";
import { motion } from "framer-motion";
import { PRODUCTS } from "../data/site";
import { ArrowRight } from "./Icons";
import { scrollToSection } from "../hooks/useLenis";
import "./Products.css";

/* Single product card with skeleton-load state */
function ProductCard({ product, index }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <motion.article
      className={`product-card ${product.tall ? "product-card--tall" : ""}`}
      initial={{ opacity: 0, y: 46 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.75, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Media layer */}
      <div className={`product-card__media ${loaded ? "" : "skeleton"}`}>
        <img
          src={product.image}
          alt={`${product.name} — sample finish by StoneCraft`}
          loading="lazy"
          decoding="async"
          onLoad={() => setLoaded(true)}
        />
        <div className="product-card__shade" aria-hidden="true" />
      </div>

      {/* Content slides up over the image on hover */}
      <div className="product-card__body">
        <span className="product-card__num" aria-hidden="true">
          0{index + 1}
        </span>
        <h3 className="product-card__title">{product.name}</h3>
        <p className="product-card__desc">{product.description}</p>
        <button
          className="link-arrow product-card__link"
          onClick={() => scrollToSection("contact")}
          aria-label={`Learn more about ${product.name}`}
        >
          Learn More <ArrowRight />
        </button>
      </div>
    </motion.article>
  );
}

export default function Products() {
  return (
    <section id="products" className="section products marble-noise">
      <div className="container">
        <div className="section-head--center">
          <span className="eyebrow">What We Create</span>
          <h2 className="section-title">Our Craftsmanship</h2>
          <p className="section-subtitle">
            Four disciplines, one obsession — turning raw stone and steel framing
            into surfaces that outlive trends.
          </p>
        </div>

        <div className="products__grid">
          {PRODUCTS.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
