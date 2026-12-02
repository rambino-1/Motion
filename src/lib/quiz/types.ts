/** Stable enums for quiz answers. Labels live in the i18n files; these values go to the DB. */
export const HOUSING_CHIPS = ["company_provides", "shared_room"] as const;
export const DEPENDENTS = ["just_me", "partner", "kids", "family_home"] as const;
export const SEND_SAVE = ["almost_nothing", "a_little", "a_good_chunk", "most"] as const;
export const SPEND = ["rent", "school", "car", "going_out", "family", "shopping"] as const;
/** Question 1. Saved as work_status. */
export const WORK_STATUS = ["employed", "self_employed", "not_working"] as const;

export type HousingChip = (typeof HOUSING_CHIPS)[number];
export type Dependents = (typeof DEPENDENTS)[number];
export type SendSave = (typeof SEND_SAVE)[number];
export type Spend = (typeof SPEND)[number];
export type WorkStatus = (typeof WORK_STATUS)[number];

export type Answers = {
  workStatus: WorkStatus | null;
  pay: number | null; // AED / month; null when not working
  housingCost: number | null; // AED / month
  housingChips: HousingChip[];
  dependents: Dependents | null;
  sendSave: SendSave | null;
  biggestSpend: Spend | null;
  homeCountry: string | null; // ISO 3166 alpha-2, null if skipped
};

export const EMPTY_ANSWERS: Answers = {
  workStatus: null,
  pay: null,
  housingCost: null,
  housingChips: [],
  dependents: null,
  sendSave: null,
  biggestSpend: null,
  homeCountry: null,
};

/**
 * Quiz screens. Work situation is question 1; "Not working right now" skips the income
 * question. The progress bar covers every required step; Home country is optional and
 * shown after the bar completes (spec §5).
 */
export const STEPS = ["work", "pay", "housing", "dependents", "sendSave", "spend", "home"] as const;
export type StepId = (typeof STEPS)[number];
export const OPTIONAL_STEPS: readonly StepId[] = ["home"];

/** The steps on this person's path. */
export function stepsFor(a: Pick<Answers, "workStatus">): StepId[] {
  return STEPS.filter((s) => !(s === "pay" && a.workStatus === "not_working"));
}

/** Steps counted on the progress bar for this path. */
export function requiredCount(steps: readonly StepId[]) {
  return steps.filter((s) => !OPTIONAL_STEPS.includes(s)).length;
}
