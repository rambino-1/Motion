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
/**
 * When we know their income, send-home options are shown as amounts: this share of
 * monthly income, rounded to SEND_SAVE_ROUND_TO. The saved answer is still the bucket key.
 */
export const SEND_SAVE_SHARE: Record<SendSave, number> = { almost_nothing: 0.1, a_little: 0.3, a_good_chunk: 0.5, most: 0.7 };
export const SEND_SAVE_ROUND_TO = 100;
export function sendSaveAmount(pay: number, s: SendSave): number {
  return Math.max(SEND_SAVE_ROUND_TO, Math.round((pay * SEND_SAVE_SHARE[s]) / SEND_SAVE_ROUND_TO) * SEND_SAVE_ROUND_TO);
}
export type Spend = (typeof SPEND)[number];
export type WorkStatus = (typeof WORK_STATUS)[number];
/** Saved as weekly_hours. 10 means "10 or fewer", 60 means "60+". Not used in scoring yet. */
export const WEEKLY_HOURS = [10, 20, 40, 60] as const;
export type WeeklyHours = (typeof WEEKLY_HOURS)[number];

export type Answers = {
  workStatus: WorkStatus | null;
  pay: number | null; // AED / month; null when not working
  weeklyHours: WeeklyHours | null; // null when not working
  housingCost: number | null; // AED / month
  housingChips: HousingChip[];
  dependents: Dependents | null;
  sendSave: SendSave | null;
  biggestSpend: Spend | null;
};

export const EMPTY_ANSWERS: Answers = {
  workStatus: null,
  pay: null,
  weeklyHours: null,
  housingCost: null,
  housingChips: [],
  dependents: null,
  sendSave: null,
  biggestSpend: null,
};

/**
 * Quiz screens: work → income → hours → rent → household → sent home → spend.
 * "Not working right now" skips income and hours. Every step is on the progress bar.
 */
export const STEPS = ["work", "pay", "hours", "housing", "dependents", "sendSave", "spend"] as const;
export type StepId = (typeof STEPS)[number];
export const OPTIONAL_STEPS: readonly StepId[] = [];

/** The steps on this person's path. */
export function stepsFor(a: Pick<Answers, "workStatus">): StepId[] {
  return STEPS.filter((s) => !((s === "pay" || s === "hours") && a.workStatus === "not_working"));
}

/** Steps counted on the progress bar for this path. */
export function requiredCount(steps: readonly StepId[]) {
  return steps.filter((s) => !OPTIONAL_STEPS.includes(s)).length;
}
