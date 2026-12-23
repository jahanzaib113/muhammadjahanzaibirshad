"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { LuMenu, LuX } from "react-icons/lu";
import { navLinks, site } from "@/config/site";
import Lamp from "@/components/ui/Lamp";
import ThemePicker from "@/components/ui/ThemePicker";
import CvButton from "@/components/ui/CvButton";

function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [ids]);
  return active;
}

const ids = navLinks.map((l) => l.id);

export default function Navbar() {
  const active = useActiveSection(ids);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
    <header className={`nav ${scrolled ? "is-scrolled" : ""}`}>
      <nav className="nav__inner container" aria-label="Main">
        <a href="#home" className="logo" onClick={close}>
          <span className="logo__mark" aria-hidden="true">J</span>
          <span className="logo__text">
            {site.logo.text}
            <em>{site.logo.suffix}</em>
          </span>
        </a>

        <ul className="nav__links">
          {navLinks.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                className={active === l.id ? "is-active" : ""}
                aria-current={active === l.id ? "true" : undefined}
              >
                {active === l.id && (
                  <m.span
                    layoutId="nav-pill"
                    className="nav__pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="nav__label">{l.label}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="nav__actions">
          <Lamp />
          <div className="hide-mobile">
            <ThemePicker />
          </div>
          <CvButton className="btn btn--ghost btn--sm hide-tablet" />
          <a href="#contact" className="btn btn--primary btn--sm hide-mobile">
            Let&apos;s Talk
          </a>
          <button
            type="button"
            className="icon-btn nav__burger"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <LuX aria-hidden="true" /> : <LuMenu aria-hidden="true" />}
          </button>
        </div>
      </nav>
    </header>

      {/* Outside <header>: its backdrop-filter would otherwise trap this fixed panel */}
      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            className="mobile-menu"
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
          >
            <ul>
              {navLinks.map((l, i) => (
                <m.li
                  key={l.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.04 }}
                >
                  <a
                    href={`#${l.id}`}
                    onClick={close}
                    className={active === l.id ? "is-active" : ""}
                  >
                    {l.label}
                  </a>
                </m.li>
              ))}
            </ul>
            <div className="mobile-menu__theme">
              <p>Site colour</p>
              <ThemePicker inline />
            </div>
            <div className="mobile-menu__cta">
              <CvButton className="btn btn--ghost" onNavigate={close} />
              <a href="#contact" className="btn btn--primary" onClick={close}>
                Let&apos;s Talk
              </a>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
