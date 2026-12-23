"use client";

import { m } from "framer-motion";
import { LuPower } from "react-icons/lu";
import { useTheme } from "@/components/ThemeProvider";

/**
 * Interactive lamp. Clicking the lamp cycles the spotlight through the 12
 * colours in order; the small switch turns the light on / off.
 */
export default function Lamp({ compact = false }) {
  const { cycleLamp, toggleLamp, lampOn } = useTheme();

  return (
    <div className={`lamp ${compact ? "lamp--compact" : ""}`} data-on={lampOn}>
      <m.button
        type="button"
        className="lamp__bulb"
        onClick={cycleLamp}
        whileTap={{ scale: 0.88, rotate: -8 }}
        aria-label={lampOn ? "Change spotlight colour" : "Turn the lamp on"}
        title={lampOn ? "Change colour" : "Turn the lamp on"}
      >
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path className="lamp__cord" d="M16 0v6" />
          <path className="lamp__shade" d="M8.5 15.5 11 7.5h10l2.5 8z" />
          <ellipse className="lamp__glow" cx="16" cy="17" rx="7" ry="2.2" />
          <path className="lamp__beam" d="M9 16.5 4 31h24l-5-14.5z" />
        </svg>
      </m.button>
      <button
        type="button"
        className="lamp__switch"
        onClick={toggleLamp}
        aria-pressed={lampOn}
        aria-label={lampOn ? "Turn spotlight off" : "Turn spotlight on"}
        title={lampOn ? "Lamp off" : "Lamp on"}
      >
        <LuPower aria-hidden="true" />
      </button>
    </div>
  );
}
