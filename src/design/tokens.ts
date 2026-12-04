/**
 * MyVibe design tokens.
 * CSS custom properties live in src/app/globals.css; this file mirrors them for
 * TypeScript use (share cards, styleguide, contrast checks).
 */

export const COLORS = {
  background: "#FFFFFF",
  soft: "#FAFAFA",
  ink: "#111111",
  grey: "#6B6B6B",
  pink: "#FF3D8B",
} as const;

/** Archetype colour pairs live in src/lib/vibe/archetypes.ts (VIBE_COLORS). */

/** WCAG 2.x contrast ratio between two #RRGGBB colours. */
export function contrastRatio(a: string, b: string): number {
  const lum = (hex: string) => {
    const [r, g, bl] = [1, 3, 5]
      .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
      .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}
