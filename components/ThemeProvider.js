"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { LazyMotion, MotionConfig } from "framer-motion";

const loadFeatures = () => import("@/lib/motion-features").then((mod) => mod.default);
import { defaultTheme, themeColors, STORAGE_KEYS } from "@/config/theme";
import { themeVars } from "@/lib/color";

const ThemeContext = createContext(null);

export function useTheme() {
  return useContext(ThemeContext);
}

/** Colour at a given index (-1 = signature purple/cyan default). */
export function colorAt(index) {
  if (index < 0 || index >= themeColors.length) return { ...defaultTheme, index: -1 };
  return { ...themeColors[index], index };
}

function readStorage(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}
function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    /* storage unavailable (private mode etc.) — the theme still works for this visit */
  }
}

export default function ThemeProvider({ children, cvAvailable }) {
  // Starts at the signature default; the real saved value is read on mount.
  // (The inline script in <head> has already painted the saved colours.)
  const [index, setIndex] = useState(-1);
  const [lampOn, setLampOn] = useState(true);
  const ready = useRef(false);

  useEffect(() => {
    const saved = parseInt(readStorage(STORAGE_KEYS.color) ?? "-1", 10);
    if (!Number.isNaN(saved) && saved >= -1 && saved < themeColors.length) setIndex(saved);
    setLampOn(readStorage(STORAGE_KEYS.lamp) !== "0");
    ready.current = true;
  }, []);

  // Apply colour variables whenever the selection changes
  useEffect(() => {
    const c = colorAt(index);
    const vars = themeVars(c.hex, c.secondary);
    const root = document.documentElement;
    Object.entries(vars).forEach(([k, v]) => root.style.setProperty(k, v));
    root.dataset.theme = c.index === -1 ? "signature" : "luxury";
    root.dataset.mode = String(c.hex).toLowerCase() === "#ffffff" ? "light" : "dark";
    if (ready.current) writeStorage(STORAGE_KEYS.color, String(index));
  }, [index]);

  useEffect(() => {
    document.documentElement.dataset.lamp = lampOn ? "on" : "off";
    if (ready.current) writeStorage(STORAGE_KEYS.lamp, lampOn ? "1" : "0");
  }, [lampOn]);

  /** Lamp click: next colour in fixed order. Forest Green first, wraps after Burnt Orange. */
  const cycleLamp = useCallback(() => {
    if (!lampOn) {
      setLampOn(true); // first click while off just turns the light back on
      return;
    }
    const next = (index + 1) % themeColors.length; // -1 → 0 (Forest Green), 11 → 0
    setIndex(next);
  }, [index, lampOn]);

  const toggleLamp = useCallback(() => {
    const on = !lampOn;
    setLampOn(on);
  }, [lampOn]);

  const selectColor = useCallback(
    (i) => {
      setIndex(i);
    },
    []
  );

  const value = {
    index,
    color: colorAt(index),
    lampOn,
    cycleLamp,
    toggleLamp,
    selectColor,
    cvAvailable,
  };

  return (
    <ThemeContext.Provider value={value}>
      <LazyMotion features={loadFeatures} strict>
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </LazyMotion>
    </ThemeContext.Provider>
  );
}
