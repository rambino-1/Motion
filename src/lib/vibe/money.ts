/**
 * Private reality check. Runs in the browser only; nothing here ever reaches a card or link.
 * No benchmarks and no invented baselines: it only rearranges the user's own numbers.
 */
import type { Answers, SendSave } from "@/lib/quiz/types";

/**
 * "How much stays or goes home?" options are shown as amounts: this share of what's
 * left after rent, rounded to SEND_SAVE_ROUND_TO. The saved answer is the bucket key.
 */
export const SEND_SAVE_SHARE: Record<SendSave, number> = { almost_nothing: 0.1, a_little: 0.3, a_good_chunk: 0.5, most: 0.7 };
export const SEND_SAVE_ROUND_TO = 100;

export function housingOf(a: Pick<Answers, "housingCost">) {
  return Math.max(0, a.housingCost ?? 0);
}

/** What's left after rent, or null when there isn't anything to split. */
export function afterRent(a: Pick<Answers, "pay" | "housingCost">): number | null {
  if (a.pay === null || a.pay <= 0) return null;
  const left = a.pay - housingOf(a);
  return left > 0 ? left : null;
}

export function sendSaveAmount(base: number, s: SendSave): number {
  return Math.max(SEND_SAVE_ROUND_TO, Math.round((base * SEND_SAVE_SHARE[s]) / SEND_SAVE_ROUND_TO) * SEND_SAVE_ROUND_TO);
}

export type RealityCheck = {
  /** AED per month: pay − rent − the amount sent or saved. Can be negative. Not the chip itself. */
  moneyLeft: number;
  /** Rent as a percentage of pay, one decimal. null when pay is 0. */
  housingShare: number | null;
  pay: number;
};

export function realityCheck(a: Answers): RealityCheck | null {
  if (a.pay === null || !a.sendSave) return null;
  const housing = housingOf(a);
  const base = afterRent(a);
  const sent = base === null ? 0 : Math.min(base, sendSaveAmount(base, a.sendSave));
  return {
    pay: a.pay,
    moneyLeft: Math.round(a.pay - housing - sent),
    housingShare: a.pay > 0 ? Math.round((housing / a.pay) * 1000) / 10 : null,
  };
}
