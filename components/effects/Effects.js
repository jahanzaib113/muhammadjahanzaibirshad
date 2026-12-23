"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m, useScroll, useSpring } from "framer-motion";
import { LuArrowUp } from "react-icons/lu";

/*
 * Decorative effects. ScrollProgress ships with the page; BackToTop, Cursor
 * and Particles are loaded lazily after the page is interactive
 * (see ClientEffects.js), so they never delay the hero.
 */

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  return <m.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />;
}

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    let ticking = false;
    const on = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setVisible(window.scrollY > 700);
        ticking = false;
      });
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <AnimatePresence>
      {visible && (
        <m.button
          type="button"
          className="back-to-top glass"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          aria-label="Back to top"
        >
          <LuArrowUp aria-hidden="true" />
        </m.button>
      )}
    </AnimatePresence>
  );
}

/** Custom cursor: a dot plus a trailing ring. Desktop (fine pointer) only.
 *  The animation loop sleeps when the ring has caught up with the pointer. */
export function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
    setEnabled(mq.matches);
    const on = () => setEnabled(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add("has-cursor");
    let x = -100, y = -100, rx = -100, ry = -100, raf = 0, running = false;
    const loop = () => {
      rx += (x - rx) * 0.2;
      ry += (y - ry) * 0.2;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      if (Math.abs(x - rx) + Math.abs(y - ry) > 0.3) raf = requestAnimationFrame(loop);
      else running = false;
    };
    const wake = () => {
      if (!running) {
        running = true;
        raf = requestAnimationFrame(loop);
      }
    };
    const move = (e) => {
      x = e.clientX;
      y = e.clientY;
      if (dot.current) dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      const t = e.target;
      const interactive = t.closest && t.closest("a, button, [role='button'], [role='tab'], input, textarea, select, label");
      ring.current?.classList.toggle("is-hover", !!interactive);
      wake();
    };
    const down = () => ring.current?.classList.add("is-down");
    const up = () => ring.current?.classList.remove("is-down");
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    return () => {
      document.documentElement.classList.remove("has-cursor");
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <>
      <div className="cursor-ring" ref={ring} aria-hidden="true" />
      <div className="cursor-dot" ref={dot} aria-hidden="true" />
    </>
  );
}

/**
 * Drifting dust particles caught in the light.
 * Optimised: capped at 30 fps, fewer particles on small screens, paused when
 * the tab is hidden or the hero is scrolled out of view, colour updated only
 * when the theme changes, and disabled for reduced motion / data saver.
 */
export function Particles() {
  const ref = useRef(null);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = navigator.connection && navigator.connection.saveData;
    // Skip on low-end devices (few CPU cores or little memory) so nothing feels laggy there
    const lowEnd = (navigator.hardwareConcurrency || 8) < 4 || (navigator.deviceMemory || 8) < 4;
    if (reduce || saveData || lowEnd) return;
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    let w, h, raf = 0, last = 0, visible = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let color = "255,255,255";
    const count = window.innerWidth < 768 ? 18 : 40;
    const parts = Array.from({ length: count }, () => ({
      x: Math.random(), y: Math.random(),
      r: Math.random() * 1.4 + 0.3,
      vx: (Math.random() - 0.5) * 0.00024,
      vy: -Math.random() * 0.00044 - 0.00008,
      a: Math.random() * 0.5 + 0.15,
      tw: Math.random() * Math.PI * 2,
    }));
    const readColor = () => {
      const probe = document.createElement("span");
      probe.style.color = "var(--accent)";
      document.body.appendChild(probe);
      const m = getComputedStyle(probe).color.match(/\d+(\.\d+)?/g);
      probe.remove();
      if (m) color = `${Math.round(m[0])},${Math.round(m[1])},${Math.round(m[2])}`;
    };
    const resize = () => {
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const tick = (t) => {
      raf = requestAnimationFrame(tick);
      if (t - last < 33) return; // ~30 fps is plenty for slow drifting dust
      last = t;
      ctx.clearRect(0, 0, w, h);
      for (const p of parts) {
        p.x += p.vx; p.y += p.vy; p.tw += 0.04;
        if (p.y < -0.02) { p.y = 1.02; p.x = Math.random(); }
        if (p.x < -0.02) p.x = 1.02; else if (p.x > 1.02) p.x = -0.02;
        ctx.beginPath();
        ctx.fillStyle = `rgba(${color},${p.a * (0.6 + 0.4 * Math.sin(p.tw))})`;
        ctx.arc(p.x * w, p.y * h, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };
    const start = () => { cancelAnimationFrame(raf); if (!document.hidden && visible) raf = requestAnimationFrame(tick); };
    resize(); readColor();
    // Recolour only when the theme actually changes (after its colour transition)
    let colorTimer;
    const mo = new MutationObserver(() => { clearTimeout(colorTimer); colorTimer = setTimeout(readColor, 950); });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["style"] });
    // Only animate while the hero is on screen
    const hero = document.getElementById("home");
    const io = hero && new IntersectionObserver(([e]) => { visible = e.isIntersecting; start(); });
    io?.observe(hero);
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", start);
    start();
    return () => {
      cancelAnimationFrame(raf); clearTimeout(colorTimer); mo.disconnect(); io?.disconnect();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", start);
    };
  }, []);
  return <canvas ref={ref} className="particles" aria-hidden="true" />;
}
