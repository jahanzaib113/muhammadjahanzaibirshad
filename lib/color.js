/**
 * Derives the full set of theme CSS variables from one base colour.
 *
 * The 12 luxury colours are deep, dark tones. Used raw on a black page they
 * would be almost invisible, so we keep each colour's hue and saturation and
 * lift the lightness for accents (readable on black) and for the spotlight
 * (visible behind the portrait). The raw hex is kept as --accent-deep.
 *
 * IMPORTANT: this function must stay self-contained (no imports, no outer
 * helpers) because its source is also inlined into <head> to apply the saved
 * theme before first paint (no colour flash).
 */
export function themeVars(hex, secondary) {
  // White turns the whole site to light mode (see html[data-mode="light"] in globals.css).
  // Accents become dark ink so buttons and links stay readable on white.
  if (String(hex).toLowerCase() === "#ffffff") {
    return { "--accent": "#23252f", "--accent-2": "#5d6372", "--accent-deep": "#e7e9ee", "--spot": "hsl(222 14% 74%)" };
  }
  function toHsl(h) {
    h = h.replace("#", "");
    var r = parseInt(h.slice(0, 2), 16) / 255,
      g = parseInt(h.slice(2, 4), 16) / 255,
      b = parseInt(h.slice(4, 6), 16) / 255;
    var max = Math.max(r, g, b), min = Math.min(r, g, b);
    var l = (max + min) / 2, s = 0, hue = 0;
    if (max !== min) {
      var d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      if (max === r) hue = (g - b) / d + (g < b ? 6 : 0);
      else if (max === g) hue = (b - r) / d + 2;
      else hue = (r - g) / d + 4;
      hue *= 60;
    }
    return [hue, s * 100, l * 100];
  }
  function hsl(h, s, l) {
    return "hsl(" + Math.round(((h % 360) + 360) % 360) + " " + Math.round(s) + "% " + Math.round(l) + "%)";
  }
  var c = toHsl(hex);
  var grey = c[1] < 5; // white / grey: no hue to keep
  var sat = grey ? 0 : Math.min(Math.max(c[1], 55), 90);
  var accent = c[2] >= 58 ? hex : hsl(c[0], sat, 64);
  var accent2 = secondary || hsl(c[0] + 38, sat, 62);
  var spot = grey ? "hsl(220 12% 78%)" : hsl(c[0], Math.min(sat + 5, 95), Math.min(Math.max(c[2], 42), 55));
  return {
    "--accent": accent,
    "--accent-2": accent2,
    "--accent-deep": hex,
    "--spot": spot,
  };
}
