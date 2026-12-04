/** Stable enums for quiz answers. Labels live in the i18n files; these values are saved with a plan. */
import { ARCHETYPES, type ArchetypeId } from "@/lib/vibe/archetypes";

export const HOUSING_CHIPS = ["company_provides", "shared_room"] as const;
export const DEPENDENTS = ["just_me", "partner", "kids", "family_home"] as const;
export const SEND_SAVE = ["almost_nothing", "a_little", "a_good_chunk", "most"] as const;

export type HousingChip = (typeof HOUSING_CHIPS)[number];
export type Dependents = (typeof DEPENDENTS)[number];
export type SendSave = (typeof SEND_SAVE)[number];

/** Q1 and Q2 tiles: one tile per archetype, shown in this order. Each tile's value is the archetype it maps to. */
export const FRIDAY_OPTIONS: readonly ArchetypeId[] = ARCHETYPES;
export const BONUS_OPTIONS: readonly ArchetypeId[] = ARCHETYPES;

export type Answers = {
  pay: number | null; // AED / month
  housingCost: number | null; // AED / month
  housingChips: HousingChip[];
  dependents: Dependents | null;
  sendSave: SendSave | null;
  friday: ArchetypeId | null; // Q1
  bonus: ArchetypeId | null; // Q2
  homeCountry: string | null; // ISO 3166 alpha-2; null if skipped
};

export const EMPTY_ANSWERS: Answers = {
  pay: null,
  housingCost: null,
  housingChips: [],
  dependents: null,
  sendSave: null,
  friday: null,
  bonus: null,
  homeCountry: null,
};

/** Seven screens, in the founder-approved order. Home country is optional (skippable). */
export const STEPS = ["pay", "housing", "dependents", "sendSave", "friday", "bonus", "home"] as const;
export type StepId = (typeof STEPS)[number];
export const MONEY_STEPS: readonly StepId[] = ["pay", "housing", "dependents", "sendSave"];

/** All required answers are in (home country is optional). */
export function isComplete(a: Answers) {
  return a.pay !== null && a.dependents !== null && a.sendSave !== null && a.friday !== null && a.bonus !== null;
}
