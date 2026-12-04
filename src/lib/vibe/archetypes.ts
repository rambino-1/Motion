/**
 * MyVibe archetypes: ids, colours, link codes and the "ways in" place data.
 * Copy (names, lines, tiles, places) lives in the i18n files, keyed by these ids.
 * Source: docs/MyVibe-Creative-Brief.md, 3 Dec 2026.
 */

export const ARCHETYPES = [
  "operator",
  "rainmaker",
  "tastemaker",
  "insider",
  "anchor",
  "night_owl",
  "sun_seeker",
  "pathfinder",
] as const;
export type ArchetypeId = (typeof ARCHETYPES)[number];

export function isArchetype(v: unknown): v is ArchetypeId {
  return typeof v === "string" && (ARCHETYPES as readonly string[]).includes(v);
}

/**
 * One equally saturated colour pair per archetype (founder: white base + pink chrome,
 * per-archetype pairs). `bg` fills the card, `accent` is the second colour for shapes,
 * `on` is the text colour on `bg` (every pair checked at ≥ 4.5:1, most ≥ 6:1).
 * PROPOSED: awaiting design sign-off. Brand pink is never an archetype colour.
 */
export const VIBE_COLORS: Record<ArchetypeId, { bg: string; accent: string; on: "#111111" | "#FFFFFF" }> = {
  operator: { bg: "#2A4BF0", accent: "#9FB4FF", on: "#FFFFFF" },
  rainmaker: { bg: "#FFB21A", accent: "#7A3D00", on: "#111111" },
  tastemaker: { bg: "#C4F02E", accent: "#1E5C2A", on: "#111111" },
  insider: { bg: "#00796B", accent: "#7FF0DC", on: "#FFFFFF" },
  anchor: { bg: "#1FB45E", accent: "#FFE45C", on: "#111111" },
  night_owl: { bg: "#6A2BE6", accent: "#FFB3F0", on: "#FFFFFF" },
  sun_seeker: { bg: "#FF6A4A", accent: "#FFF1A8", on: "#111111" },
  pathfinder: { bg: "#31C3FF", accent: "#B5481E", on: "#111111" },
};

/** Badge glyph for each card. Simple and light; to be replaced by the illustrated scenes. */
export const VIBE_GLYPH: Record<ArchetypeId, string> = {
  operator: "⏱️",
  rainmaker: "☕",
  tastemaker: "🎨",
  insider: "🔑",
  anchor: "🍽️",
  night_owl: "🌙",
  sun_seeker: "☀️",
  pathfinder: "🧭",
};

/** Short, stable codes used in friend / compare / crew links. Never change a code once shipped. */
export const VIBE_CODE: Record<ArchetypeId, string> = {
  operator: "op",
  rainmaker: "rm",
  tastemaker: "tm",
  insider: "in",
  anchor: "an",
  night_owl: "no",
  sun_seeker: "ss",
  pathfinder: "pf",
};
const BY_CODE = Object.fromEntries(Object.entries(VIBE_CODE).map(([id, c]) => [c, id])) as Record<string, ArchetypeId>;

/** Accepts a link code ("tm") or a full id ("tastemaker"). */
export function fromCode(v: string | null | undefined): ArchetypeId | null {
  if (!v) return null;
  const s = v.trim().toLowerCase();
  return BY_CODE[s] ?? (isArchetype(s) ? s : null);
}

// ───────────────────────── Ways in ─────────────────────────

/** Date every place fact below was checked against its source. */
export const PLACES_CHECKED_ON = "2026-12-03";

export type Price =
  | { kind: "free" }
  /** Entry fee or a typical spend range per person, AED. */
  | { kind: "aed"; min: number; max?: number };

export type WayIn = {
  /** null = no published price found; shown as "Price not confirmed". */
  price: Price | null;
  /** false = published but may change or may not be regular (brief marks it UNCONFIRMED). */
  confirmed: boolean;
  /**
   * Source name and date in both languages. Arabic names are a draft for
   * native Gulf Arabic review. Dates use Western digits in both.
   */
  source?: { name: { en: string; ar: string }; url: string; date: { en: string; ar: string } };
};

/**
 * Free (or low-cost) way in, then the treat, per archetype. Text lives in i18n
 * (`ways.<id>.free` / `.treat`). Prices only ever appear on the private result screen.
 */
export const WAYS_IN: Record<ArchetypeId, { free: WayIn; treat: WayIn }> = {
  operator: {
    free: {
      price: { kind: "free" },
      confirmed: true,
      source: {
        name: { en: "Do Dubai", ar: "دو دبي" },
        url: "https://dodubai.ae/article/mohammed-bin-rashid-library-visitor-guide",
        date: { en: "29 Nov 2026", ar: "29 نوفمبر 2026" },
      },
    },
    treat: { price: null, confirmed: false },
  },
  rainmaker: {
    free: { price: { kind: "free" }, confirmed: false },
    treat: { price: null, confirmed: false },
  },
  tastemaker: {
    free: {
      price: { kind: "free" },
      confirmed: false,
      source: {
        name: { en: "Gulf News", ar: "الخليج" },
        url: "https://gulfnews.com/lifestyle/alserkal-art-month-2026-the-ultimate-opening-weekend-guide-1.500510364",
        date: { en: "17 Apr 2026", ar: "17 أبريل 2026" },
      },
    },
    treat: { price: null, confirmed: false },
  },
  insider: {
    free: { price: { kind: "free" }, confirmed: false },
    treat: { price: null, confirmed: false },
  },
  anchor: {
    free: {
      price: { kind: "aed", min: 5 },
      confirmed: true,
      source: {
        name: { en: "Dubai Public Parks", ar: "حدائق دبي العامة" },
        url: "https://dubaipublicparks.ae/",
        date: { en: "3 Dec 2026", ar: "3 ديسمبر 2026" },
      },
    },
    treat: { price: { kind: "aed", min: 169, max: 550 }, confirmed: false },
  },
  night_owl: {
    free: { price: { kind: "free" }, confirmed: false },
    treat: { price: null, confirmed: false },
  },
  sun_seeker: {
    free: { price: { kind: "free" }, confirmed: false },
    treat: {
      price: { kind: "aed", min: 150, max: 500 },
      confirmed: false,
      source: {
        name: { en: "BeachClubDXB", ar: "بيتش كلوب دبي" },
        url: "https://beachclubdxb.com/blog/beach-club-brunch-deals-dubai-2026",
        date: { en: "Mar 2026", ar: "مارس 2026" },
      },
    },
  },
  pathfinder: {
    free: {
      price: { kind: "free" },
      confirmed: true,
      source: {
        name: { en: "Time Out Dubai", ar: "تايم أوت دبي" },
        url: "https://www.timeoutdubai.com/things-to-do/free-activitives-dubai-2026",
        date: { en: "14 Jan 2026", ar: "14 يناير 2026" },
      },
    },
    treat: {
      price: { kind: "aed", min: 999, max: 1695 },
      confirmed: false,
      source: {
        name: { en: "Bloomtopia", ar: "بلومتوبيا" },
        url: "https://bloomtopia.ae/answers/how-much-is-a-hot-air-balloon-ride-in-dubai",
        date: { en: "30 Nov 2026", ar: "30 نوفمبر 2026" },
      },
    },
  },
};

// ───────────────────────── Partner offers ─────────────────────────

/**
 * Partner placements per archetype. Always rendered as "Ad", collapsed, below the
 * result and share actions, and never change the archetype or its order.
 * Empty until real partners are signed (no placeholder offers in production).
 */
export type Offer = { id: string; archetypes: ArchetypeId[]; url: string; title: { en: string; ar: string }; partner: string };
export const OFFERS: Offer[] = [];
