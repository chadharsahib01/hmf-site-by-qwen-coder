/**
 * Navbar.jsx — Fixed header. Transparent over hero, frosted charcoal on scroll.
 * Includes: logo, desktop links w/ active-section highlight, dark-mode toggle,
 * CTA button, and an animated hamburger menu for mobile.
 */
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { COMPANY } from "../data/site";
import { scrollToSection } from "../hooks/useLenis";
import { Menu, Close, Sun, Moon } from "./Icons";
import "./Navbar.css";

const LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "products", label: "Products" },
  { id: "process", label: "Process" },
  { id: "gallery", label: "Projects" },
  { id: "testimonials", label: "Reviews" },
  { id: "contact", label: "Contact" },
];

export default function Navbar({ theme, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  /* Background change after scrolling past 60px */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Active-section highlighting via IntersectionObserver */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    LINKS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  /* Lock body scroll while mobile menu is open */
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => (document.body.style.overflow = "");
  }, [open]);

  const go = (id) => {
    setOpen(false);
    scrollToSection(id);
  };

  /* Close menu with Escape key (accessibility) */
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className={`nav ${scrolled || open ? "nav--solid" : ""}`}>
      <nav className="nav__inner container" aria-label="Main navigation">
        {/* Logo */}
        <button className="nav__logo" onClick={() => go("home")} aria-label={`${COMPANY.name} — home`}>
          <span className="nav__logo-mark" aria-hidden="true">SC</span>
          <span className="nav__logo-text">
            {COMPANY.name}
            <small>Marble &amp; Ceilings</small>
          </span>
        </button>

        {/* Desktop links */}
        <ul className="nav__links">
          {LINKS.map(({ id, label }) => (
            <li key={id}>
              <button
                className={`nav__link ${active === id ? "is-active" : ""}`}
                onClick={() => go(id)}
                aria-current={active === id ? "page" : undefined}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>

        <div className="nav__actions">
          {/* Dark mode toggle */}
          <button
            className="nav__icon-btn"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          >
            {theme === "light" ? <Moon /> : <Sun />}
          </button>

          <button className="btn btn-primary nav__cta" onClick={() => go("contact")}>
            Get a Quote
          </button>

          {/* Hamburger (mobile only) */}
          <button
            className="nav__icon-btn nav__burger"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <Close /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile slide-down menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="nav__mobile"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            <ul>
              {LINKS.map(({ id, label }, i) => (
                <motion.li
                  key={id}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <button
                    className={`nav__mobile-link ${active === id ? "is-active" : ""}`}
                    onClick={() => go(id)}
                  >
                    {label}
                  </button>
                </motion.li>
              ))}
            </ul>
            <a className="btn btn-primary nav__mobile-cta" href={COMPANY.phoneHref}>
              Call {COMPANY.phone}
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
