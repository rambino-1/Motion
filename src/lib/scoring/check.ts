// Quick self-check: every fixture must reach its own tier. Run: npx tsx src/lib/scoring/check.ts
import { FIXTURES } from "./fixtures";
import { score, toScoreInput } from "./score";

let ok = true;
for (const [tier, answers] of Object.entries(FIXTURES)) {
  const r = score(toScoreInput(answers)!);
  const pass = r.tier === tier;
  ok &&= pass;
  console.log(`${pass ? "PASS" : "FAIL"} ${tier.padEnd(13)} → ${r.tier} (${r.reason}) left=${r.moneyLeft} housing=${r.housingShare}%`);
}
// Not working right now: no income → no money-left / housing share, PLACEHOLDER tier.
const ni = score(toScoreInput({ ...FIXTURES.saver, workStatus: "not_working", pay: null, weeklyHours: null })!);
const niPass = ni.moneyLeft === null && ni.housingShare === null && ni.reason === "no_income";
ok &&= niPass;
console.log(`${niPass ? "PASS" : "FAIL"} not_working   → ${ni.tier} (${ni.reason})`);
process.exit(ok ? 0 : 1);
