/**
 * "Your Dubai Guide" — free, personalised guide matched to the tier (lifestyle variant).
 * Content lives in data/guides.json (PLACEHOLDER items until real listings are researched).
 * Tone: never judgmental. "Free" means the best of Dubai costs nothing — never "because you're broke".
 */
import data from "../../data/guides.json";
import type { TierId } from "@/design/tokens";

type L10n = { en: string; ar: string };
export type GuideItem = { title: L10n; category: string; priceBand: string; area: string };
export type GuideLevel = "free" | "smart" | "comfortable" | "luxury";
export type Guide = { level: GuideLevel; name: L10n; intro: L10n; items: GuideItem[] };

const levels = data.levels as Record<GuideLevel, Omit<Guide, "level">>;
const tierToLevel = data.tierToLevel as Record<TierId, GuideLevel>;

export function guideForTier(tier: TierId): Guide {
  const level = tierToLevel[tier];
  return { level, ...levels[level] };
}
