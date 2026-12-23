"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { LuPalette, LuCheck } from "react-icons/lu";
import { useTheme } from "@/components/ThemeProvider";
import { palettes, defaultTheme } from "@/config/theme";

export default function ThemePicker({ inline = false }) {
  const { index, selectColor } = useTheme();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const close = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const esc = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  const grid = (
    <div className="swatches">
      <button
        type="button"
        className="swatch-row"
        onClick={() => selectColor(-1)}
        aria-pressed={index === -1}
      >
        <span
          className="swatch swatch--signature"
          style={{ "--sw": defaultTheme.hex, "--sw2": defaultTheme.secondary }}
        >
          {index === -1 && <LuCheck aria-hidden="true" />}
        </span>
        <span>Default</span>
      </button>
      {palettes.map((p, pi) => (
        <div key={p.label} className="swatch-group">
          <p className="swatch-group__label">{p.label}</p>
          <div className="swatch-group__grid">
            {p.colors.map((c, ci) => {
              const i = palettes.slice(0, pi).reduce((n, g) => n + g.colors.length, 0) + ci;
              const active = i === index;
              return (
                <button
                  key={c.hex}
                  type="button"
                  className={`swatch ${c.hex.toLowerCase() === "#ffffff" ? "swatch--light" : ""}`}
                  style={{ "--sw": c.hex }}
                  onClick={() => selectColor(i)}
                  aria-pressed={active}
                  aria-label={`Colour ${i + 1}`}
                >
                  {active && <LuCheck aria-hidden="true" />}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );

  if (inline) return grid;

  return (
    <div className="theme-picker" ref={ref}>
      <button
        type="button"
        className="icon-btn"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label="Choose site colour"
        title="Choose site colour"
      >
        <LuPalette aria-hidden="true" />
      </button>
      <AnimatePresence>
        {open && (
          <m.div
            className="theme-picker__panel glass"
            role="dialog"
            aria-label="Site colour"
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            {grid}
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
