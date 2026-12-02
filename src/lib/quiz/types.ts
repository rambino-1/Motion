/** Stable enums for quiz answers. Labels live in the i18n files; these values go to the DB. */
export const HOUSING_CHIPS = ["company_provides", "shared_room"] as const;
export const DEPENDENTS = ["just_me", "partner", "kids", "family_home"] as const;
export const SEND_SAVE = ["almost_nothing", "a_little", "a_good_chunk", "most"] as const;
export const SPEND = ["rent", "school", "car", "going_out", "family", "shopping"] as const;

export type HousingChip = (typeof HOUSING_CHIPS)[number];
export type Dependents = (typeof DEPENDENTS)[number];
export type SendSave = (typeof SEND_SAVE)[number];
export type Spend = (typeof SPEND)[number];

export type Answers = {
  pay: number | null; // AED / month
  housingCost: number | null; // AED / month
  housingChips: HousingChip[];
  dependents: Dependents | null;
  sendSave: SendSave | null;
  biggestSpend: Spend | null;
  homeCountry: string | null; // ISO 3166 alpha-2, null if skipped
};

export const EMPTY_ANSWERS: Answers = {
  pay: null,
  housingCost: null,
  housingChips: [],
  dependents: null,
  sendSave: null,
  biggestSpend: null,
  homeCountry: null,
};

/** Quiz screens. The progress bar covers Pay → Biggest spend (5 screens); Home country is the optional sixth question, shown after the bar completes (spec §5). */
export const STEPS = ["pay", "housing", "dependents", "sendSave", "spend", "home"] as const;
export type StepId = (typeof STEPS)[number];
export const REQUIRED_STEPS = 5;
export const TOTAL_QUESTIONS = 6;
