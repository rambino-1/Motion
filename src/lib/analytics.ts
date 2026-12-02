/**
 * Analytics event stub (spec §10). Names are stable. The sink is chosen in Phase 8.
 * PRIVACY: never pass names, emails, phone numbers, salary, rent or other raw answers.
 * Allowed props: locale, tier, question id, method, booleans and similar metadata.
 */
export type EventName =
  | "landing_view"
  | "language_switch"
  | "quiz_start"
  | "question_complete"
  | "home_country_skip"
  | "reveal_start"
  | "reveal_skip"
  | "gate_view"
  | "gate_submit"
  | "recruiter_optin"
  | "gate_skip"
  | "result_view"
  | "share_tap"
  | "save_image"
  | "show_numbers_toggle"
  | "plan_optin"
  | "offer_expand"
  | "privacy_view";

type Props = Record<string, string | number | boolean | null>;

export function track(event: EventName, props: Props = {}) {
  if (process.env.NODE_ENV !== "production") console.debug("[track]", event, props);
  // TODO(Phase 8): send to the chosen first-party sink.
}
