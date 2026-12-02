/** Dev fixtures: one input per tier, so design/copy can be checked without guessing. */
import type { TierId } from "@/design/tokens";
import type { Answers } from "@/lib/quiz/types";

export const FIXTURES: Record<TierId, Answers> = {
  survivor: { workStatus: "employed", pay: 4500, housingCost: 1500, housingChips: ["shared_room"], dependents: "family_home", sendSave: "most", biggestSpend: "family", homeCountry: "PH" },
  striver: { workStatus: "employed", pay: 12000, housingCost: 4500, housingChips: [], dependents: "partner", sendSave: "a_little", biggestSpend: "rent", homeCountry: "IN" },
  saver: { workStatus: "employed", pay: 15000, housingCost: 3000, housingChips: [], dependents: "just_me", sendSave: "most", biggestSpend: "family", homeCountry: "PK" },
  quiet_wealth: { workStatus: "employed", pay: 60000, housingCost: 12000, housingChips: [], dependents: "kids", sendSave: "a_good_chunk", biggestSpend: "school", homeCountry: "GB" },
  dubai_flex: { workStatus: "employed", pay: 30000, housingCost: 9000, housingChips: [], dependents: "just_me", sendSave: "a_little", biggestSpend: "going_out", homeCountry: "EG" },
  dreamer: { workStatus: "employed", pay: 9000, housingCost: 4000, housingChips: [], dependents: "just_me", sendSave: "almost_nothing", biggestSpend: "shopping", homeCountry: null },
};
