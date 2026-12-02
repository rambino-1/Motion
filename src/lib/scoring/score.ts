/**
 * Isolated tier scorer. Pure function: answers in, tier + three tile values out.
 * Runs in the browser. Uses only SCORING_CONFIG (PLACEHOLDER numbers).
 */
import type { TierId } from "@/design/tokens";
import type { Answers, Dependents, SendSave, Spend } from "@/lib/quiz/types";
import { SCORING_CONFIG as C } from "./config";

export type ScoreInput = {
  /** null when not working right now. */
  pay: number | null;
  housingCost: number;
  companyProvides: boolean;
  sharedRoom: boolean;
  dependents: Dependents;
  sendSave: SendSave;
  biggestSpend: Spend;
};

export type ScoreResult = {
  tier: TierId;
  /** AED per month. Can be negative. null when there is no income. */
  moneyLeft: number | null;
  /** Housing as a PERCENTAGE of pay, 0–100 (stored this way in quiz_results.housing_share). */
  housingShare: number | null;
  /** Debug only, never shown to users. */
  reason: string;
};

export function toScoreInput(a: Answers): ScoreInput | null {
  const noIncome = a.workStatus === "not_working";
  if ((!noIncome && (!a.pay || a.pay <= 0)) || !a.dependents || !a.sendSave || !a.biggestSpend) return null;
  return {
    pay: noIncome ? null : a.pay,
    housingCost: a.housingCost ?? 0,
    companyProvides: a.housingChips.includes("company_provides"),
    sharedRoom: a.housingChips.includes("shared_room"),
    dependents: a.dependents,
    sendSave: a.sendSave,
    biggestSpend: a.biggestSpend,
  };
}

export function score(input: ScoreInput): ScoreResult {
  const { pay, dependents, sendSave, biggestSpend } = input;
  const flashy = (C.flashySpend as readonly Spend[]).includes(biggestSpend);
  if (pay === null) {
    // No income right now: no ratios to compute. PLACEHOLDER rule in SCORING_CONFIG.noIncomeTier.
    return { tier: C.noIncomeTier[flashy ? "flashy" : "other"], moneyLeft: null, housingShare: null, reason: "no_income" };
  }
  // Company housing: count only what the user says they contribute (0 if none).
  const housing = Math.max(0, input.housingCost);
  const moneyLeft = Math.round(pay - housing - C.baselineLiving[dependents]);
  const housingShare = Math.round((housing / pay) * 1000) / 10;
  const leftRatio = moneyLeft / pay;
  const strongSaver = (C.strongSendSave as readonly SendSave[]).includes(sendSave);
  const T = C.thresholds;

  const out = (tier: TierId, reason: string): ScoreResult => ({ tier, moneyLeft, housingShare, reason });

  // Rules are evaluated in order; first match wins. Ambiguous cases fall to Striver.
  if (pay >= T.quietWealthMinPay && leftRatio >= T.quietWealthLeftRatio && !flashy)
    return out("quiet_wealth", "high_pay_high_left_not_flashy");
  if (flashy && (pay < T.flexMinPay || leftRatio < T.dreamerLeftRatio)) return out("dreamer", "flashy_below_flex_line");
  if (flashy) return out("dubai_flex", "flashy_enough_left");
  if (leftRatio < T.survivorLeftRatio) return out("survivor", "very_low_left");
  if (strongSaver && leftRatio >= T.saverLeftRatio) return out("saver", "strong_saver");
  return out("striver", "default");
}
