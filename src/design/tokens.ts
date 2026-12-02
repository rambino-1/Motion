/**
 * TEO design tokens (spec §4).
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

export const TIER_IDS = [
  "survivor",
  "striver",
  "saver",
  "quiet_wealth",
  "dubai_flex",
  "dreamer",
] as const;

export type TierId = (typeof TIER_IDS)[number];

type TierAccent = {
  /** PROPOSED — not approved. Awaiting founder confirmation (spec §4, open items). */
  status: "PROPOSED";
  hex: string;
  /** Text colour on a full-bleed accent field; chosen for ≥ 4.5:1 contrast. */
  on: "#FFFFFF" | "#111111";
  rationale: string;
};

/**
 * PROPOSED tier accents. Not final. Do not lock until approved.
 * Rules: vivid, distinct, work on white and as a full-bleed share-card field;
 * no gold, neon or near-black luxury; brand pink is never a tier colour.
 */
export const TIER_ACCENTS: Record<TierId, TierAccent> = {
  survivor: {
    status: "PROPOSED",
    hex: "#E8501F",
    on: "#111111",
    rationale: "Warm tomato: grit and warmth, never alarm-red.",
  },
  striver: {
    status: "PROPOSED",
    hex: "#2F5BFF",
    on: "#FFFFFF",
    rationale: "Electric blue: proud, energetic, forward.",
  },
  saver: {
    status: "PROPOSED",
    hex: "#12A05C",
    on: "#111111",
    rationale: "Fresh green: calm, quietly growing.",
  },
  quiet_wealth: {
    status: "PROPOSED",
    hex: "#6A3FE0",
    on: "#FFFFFF",
    rationale: "Deep violet: understated confidence without gold.",
  },
  dubai_flex: {
    status: "PROPOSED",
    hex: "#FFD43B",
    on: "#111111",
    rationale: "Sunshine lemon (flat, not metallic gold): playful postcard.",
  },
  dreamer: {
    status: "PROPOSED",
    hex: "#20B3E6",
    on: "#111111",
    rationale: "Open-sky cyan: hopeful, light.",
  },
};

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
