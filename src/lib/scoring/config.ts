/**
 * ⚠️ PLACEHOLDER scoring config — every number below will be tuned later.
 * Do not treat any cutoff as final (spec §6, CLAUDE.md rule 14).
 * All scoring numbers live here; components never hard-code thresholds.
 */
import type { Dependents, SendSave, Spend } from "@/lib/quiz/types";
import type { TierId } from "@/design/tokens";

export const SCORING_CONFIG = {
  /**
   * PLACEHOLDER: typical monthly non-housing spend (AED) by household, used to
   * estimate "money left". To be replaced with published benchmarks.
   */
  baselineLiving: {
    just_me: 2500,
    partner: 4000,
    kids: 6500,
    family_home: 3500,
  } satisfies Record<Dependents, number>,

  /**
   * Company housing rule: if "company_provides" is ticked, housing cost is the
   * amount the user entered (their contribution), or 0 if they left it empty.
   * We never invent a rent figure. "shared_room" is a signal only.
   */

  /** PLACEHOLDER: "lifestyle-forward" spends, used for Dubai Flex / Dreamer. */
  flashySpend: ["going_out", "shopping", "car"] satisfies Spend[],

  /** PLACEHOLDER: send/save answers that count as a strong saving habit. */
  strongSendSave: ["a_good_chunk", "most"] satisfies SendSave[],

  /**
   * PLACEHOLDER: tier when there's no income right now (work status "not_working").
   * There is no pay to compare against, so money left and housing share are not shown.
   */
  noIncomeTier: { flashy: "dreamer", other: "survivor" } satisfies Record<"flashy" | "other", TierId>,

  thresholds: {
    /** PLACEHOLDER: monthly pay (AED) at/above which Quiet Wealth is possible. */
    quietWealthMinPay: 40000,
    /** PLACEHOLDER: share of pay left over for Quiet Wealth. */
    quietWealthLeftRatio: 0.35,
    /** PLACEHOLDER: below this share of pay left over → Survivor. */
    survivorLeftRatio: 0.1,
    /** PLACEHOLDER: lifestyle-forward and below this share left (or below flexMinPay) → Dreamer. */
    dreamerLeftRatio: 0.25,
    /** PLACEHOLDER: monthly pay (AED) at/above which lifestyle-forward → Dubai Flex. */
    flexMinPay: 15000,
    /** PLACEHOLDER: share left at/above which (with a strong send/save habit) → Saver. */
    saverLeftRatio: 0.2,
  },
} as const;
