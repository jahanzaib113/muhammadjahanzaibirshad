/**
 * ─────────────────────────────────────────────────────────────
 *  THEME — the 12 luxury colours shared by the lamp spotlight
 *  and the global theme switcher (they are always in sync).
 * ─────────────────────────────────────────────────────────────
 *
 *  index -1  = the signature default (black + purple + cyan)
 *  index 0…15 = the luxury colours below, in lamp-cycle order
 */

export const defaultTheme = {
  name: "Signature",
  hex: "#8b5cf6", // purple
  secondary: "#22d3ee", // cyan
};

export const palettes = [
  {
    label: "Palette 1",
    colors: [
      { name: "Forest Green", hex: "#0e3b2e" },
      { name: "Deep Ocean", hex: "#0b2a3d" },
      { name: "Steel Blue", hex: "#104e6f" },
      { name: "Ocean Teal", hex: "#1e7ea0" },
      { name: "Midnight Navy", hex: "#091747" },
      { name: "Royal Blue", hex: "#0d2c8e" },
    ],
  },
  {
    label: "Palette 2",
    colors: [
      { name: "Bronze Gold", hex: "#a66b2e" },
      { name: "Burgundy", hex: "#6e2d40" },
      { name: "Olive Green", hex: "#4a7c0e" },
      { name: "Turquoise", hex: "#0fa3a8" },
      { name: "Royal Purple", hex: "#7038a5" },
      { name: "Burnt Orange", hex: "#a14e22" },
    ],
  },
  {
    label: "Palette 3",
    colors: [
      { name: "Oxblood", hex: "#540012" },
      { name: "Crimson", hex: "#8f001a" },
      { name: "Ruby", hex: "#d4193c" },
      // White studio light: neutral spotlight with silver accents
      { name: "White", hex: "#ffffff", secondary: "#c9ced8" },
    ],
  },
];

/** Flat list in lamp-cycle order: Forest Green → … → Burnt Orange */
export const themeColors = palettes.flatMap((p) => p.colors);

export const STORAGE_KEYS = {
  color: "jz-theme-index",
  lamp: "jz-lamp-on",
};
