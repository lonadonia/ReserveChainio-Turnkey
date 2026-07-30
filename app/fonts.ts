import { Inter, JetBrains_Mono, Source_Serif_4 } from "next/font/google";

/**
 * Self-hosted variable families. The stacks documented in DESIGN_SYSTEM.md remain
 * the fallbacks, so the institutional character survives a font-load failure.
 */

export const displaySerif = Source_Serif_4({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display-family",
  axes: ["opsz"],
  fallback: [
    "Iowan Old Style",
    "Palatino Linotype",
    "Book Antiqua",
    "URW Palladio L",
    "Georgia",
    "serif",
  ],
});

export const interfaceSans = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans-family",
  fallback: ["Segoe UI", "Roboto", "Helvetica", "Arial", "sans-serif"],
});

export const dataMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono-family",
  fallback: ["SFMono-Regular", "Consolas", "Liberation Mono", "monospace"],
});

export const fontVariables = [
  displaySerif.variable,
  interfaceSans.variable,
  dataMono.variable,
].join(" ");
