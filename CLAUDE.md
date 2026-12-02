# TEO — Salary Reality Check

You are building TEO, a ~40-second, six-question quiz for expats in Dubai (and people weighing a move). After a short reveal, the user gets one of six identity-style tiers, three headline numbers, and a shareable card. It is built to be shared, not to feel like a calculator or a bank form. Feel: fast, warm, a little cheeky, never preachy.

## Founder override — 2 Dec 2026 (supersedes rules 1–3 below where they conflict)

- No sign-up before the quiz. Flow: landing → 6 questions (no account) → 3-beat reveal → **email gate** → full result → share.
- Email gate: first name + email; required consent "Send me my result and interview guide" (unticked; button disabled until ticked); optional recruiter consent (UNTICKED by default, never pre-ticked); a "Skip" link shows the tier only (no numbers, no guide).
- Store first name, email, answers, tier, consent_result (true + timestamp) and consent_recruiters (true/false + timestamp) in Supabase. Recruiter consent is withdrawable from /preferences (email link with a private token).

## Non-negotiable rules

1. Sign-up is required before the quiz. Collect name and email via Supabase Auth (magic link or email+password). Then the quiz.
2. Calculation of the result runs in the browser. Also persist quiz answers, derived metrics and the assigned tier to the database against the authenticated user.
3. Two consents at sign-up (UAE PDPL, Federal Decree-Law 45/2021):
   - Required: use of name, email and answers to provide the result and plan.
   - Optional, unticked by default, separate checkbox: sharing data with partners. Store both flags with timestamps and the wording version the user saw. Users can withdraw later from an account/privacy page.
4. English + Arabic (full RTL) from day one. Language switch is one tap and is remembered. i18n must be ready for Hindi, Urdu and Tagalog without a redesign.
5. Mobile-first. One question per screen. Fast on mid-range phones and mobile data. Light assets.
6. Results are indicative, not financial advice. Show the disclaimer on the result and plan screens in both languages.
7. Partner offers are always labelled "Ad" / "إعلان" (or "إعلانات" in a group heading), sit below the result and share actions, and are collapsed by default.
8. Never use words like poor, broke or failing. Tight budgets are resourceful, not sad. Tiers are personalities, not a ladder of worth.
9. Reveal honesty: say "based on published benchmarks". Never invent "thousands like you" or any other fake social proof.
10. No salary or rent on the share card unless the user turns on "Show my numbers" (off by default). The toggle may add the three result stats, not a raw payslip dump.
11. The dirham symbol comes from official Central Bank of the UAE artwork, placed to the left of the number, same height, baseline and stroke weight as the numerals, not smaller than 12 px. Do not rely on the Unicode glyph (U+20C3) being present in system fonts. Do not reproduce banknote designs or national symbols decoratively.
12. Visual direction: Spotify Wrapped energy on a clean white base. Brand pink ~#FF3D8B. No dark mode, no gold/black luxury, no neon, no Burj Khalifa / supercar / influencer-penthouse clichés.
13. Use the Hallmark skill for design-system setup and visual quality.
14. Do not invent final tier-assignment thresholds. Implement the scorer as one isolated, configurable module with clearly marked PLACEHOLDER thresholds to be tuned later. No magic numbers in components.
15. Culturally respectful imagery and copy for a mixed UAE audience: no alcohol or revealing imagery; no religious phrases used as jokes; no stereotyped national dress or caricatures.
16. Accessibility: strong contrast, large tap targets, readable at small sizes, reduce-motion support, screen-reader labels for tier names and form controls.
17. Where this file conflicts with older briefs (browser-only storage, "nothing leaves your phone", sand/ink-blue palette), this file wins.

## Stack

Next.js (App Router, TypeScript) + Tailwind. Supabase Auth + Postgres with row-level security. Deploy via GitHub to Vercel. Secrets only in env vars.
