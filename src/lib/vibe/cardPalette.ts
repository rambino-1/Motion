/**
 * Colours for the share card. Built only from the brand pink and each vibe's
 * pair in archetypes.ts. No outside palette.
 */
import { COLORS, contrastRatio } from "../../design/tokens";
import { VIBE_COLORS, type ArchetypeId } from "./archetypes";

export function hexToRgb(hex: string): [number, number, number] {
  return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as [number, number, number];
}

/** t = 0 keeps `a`, t = 1 is fully `b`. */
export function mixHex(a: string, b: string, t: number): string {
  const pa = hexToRgb(a);
  const pb = hexToRgb(b);
  const m = pa.map((v, i) => Math.round(v + (pb[i] - v) * t));
  return "#" + m.map((v) => v.toString(16).padStart(2, "0")).join("");
}

export type CardPalette = {
  bg: string;
  accent: string;
  on: "#111111" | "#FFFFFF";
  card: string;
  ink: string;
  muted: string;
  line: string;
  gradientTop: string;
  gradientBottom: string;
  sticker: string;
  stickerInk: string;
  tabInk: string;
};

export function cardPalette(id: ArchetypeId): CardPalette {
  const { bg, accent, on } = VIBE_COLORS[id];
  const card = mixHex(bg, "#120814", 0.74);
  const stickerInk = contrastRatio(accent, COLORS.ink) >= 4.5 ? COLORS.ink : "#FFFFFF";
  const tabInk = contrastRatio("#FFFFFF", bg) >= 3 && contrastRatio("#FFFFFF", accent) >= 2.6 ? "#FFFFFF" : COLORS.ink;
  return {
    bg,
    accent,
    on,
    card,
    ink: "#F4F1EE",
    muted: "rgba(244,241,238,0.68)",
    line: "rgba(244,241,238,0.28)",
    gradientTop: mixHex(bg, "#1A1024", 0.42),
    gradientBottom: mixHex(COLORS.pink, mixHex(bg, "#140810", 0.55), 0.5),
    sticker: accent,
    stickerInk,
    tabInk,
  };
}

