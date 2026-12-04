import assert from "node:assert/strict";
import { describe, it } from "node:test";
import type { Answers } from "../quiz/types.ts";
import { afterRent, realityCheck, sendSaveAmount } from "./money.ts";
import { resolveVibe } from "./resolve.ts";

function answers(patch: Partial<Answers>): Answers {
  return {
    pay: null,
    housingCost: null,
    housingChips: [],
    dependents: "just_me",
    sendSave: null,
    friday: "anchor",
    bonus: "anchor",
    homeCountry: null,
    ...patch,
  };
}

describe("realityCheck", () => {
  it("left each month is pay minus rent minus the amount sent or saved", () => {
    // Review case: chips 1,700 / 5,100 / 8,500 / 11,900 are 10/30/50/70% of 17,000.
    // "Most" sends 11,900, so 25,000 − 8,000 − 11,900 = 5,100.
    const a = answers({ pay: 25000, housingCost: 8000, sendSave: "most" });
    const sent = sendSaveAmount(afterRent(a)!, "most");
    assert.equal(sent, 11900);
    const r = realityCheck(a)!;
    assert.equal(r.moneyLeft, 25000 - 8000 - sent);
    assert.equal(r.moneyLeft, 5100);
    assert.equal(r.housingShare, 32);
  });

  it("uses the same rounded amount the question chips show", () => {
    const cases: { pay: number; rent: number; send: "almost_nothing" | "a_little" | "a_good_chunk" | "most" }[] = [
      { pay: 25000, rent: 8000, send: "almost_nothing" },
      { pay: 25000, rent: 8000, send: "a_little" },
      { pay: 18000, rent: 4500, send: "a_good_chunk" },
      { pay: 9000, rent: 3000, send: "most" },
      { pay: 20000, rent: 3333, send: "a_little" },
    ];
    for (const c of cases) {
      const a = answers({ pay: c.pay, housingCost: c.rent, sendSave: c.send });
      const base = afterRent(a)!;
      const sent = Math.min(base, sendSaveAmount(base, c.send));
      const r = realityCheck(a)!;
      assert.equal(r.moneyLeft, Math.round(c.pay - c.rent - sent), JSON.stringify(c));
    }
  });

  it("treats company-provided housing as rent 0", () => {
    const a = answers({
      pay: 12000,
      housingCost: 0,
      housingChips: ["company_provides"],
      sendSave: "a_good_chunk",
    });
    const sent = sendSaveAmount(12000, "a_good_chunk");
    assert.equal(sent, 6000);
    const r = realityCheck(a)!;
    assert.equal(r.moneyLeft, 12000 - 0 - sent);
    assert.equal(r.housingShare, 0);
  });

  it("treats a blank rent as 0, including when housing was never typed", () => {
    const a = answers({ pay: 10000, housingCost: null, sendSave: "almost_nothing" });
    const sent = sendSaveAmount(10000, "almost_nothing");
    assert.equal(realityCheck(a)!.moneyLeft, 10000 - sent);
  });

  it("does not subtract a send when rent already uses the whole pay", () => {
    const r = realityCheck(answers({ pay: 8000, housingCost: 8000, sendSave: "most" }))!;
    assert.equal(r.moneyLeft, 0);
  });

  it("can go negative when rent is higher than pay", () => {
    const r = realityCheck(answers({ pay: 5000, housingCost: 8000, sendSave: "most" }))!;
    assert.equal(r.moneyLeft, 5000 - 8000);
    assert.equal(r.housingShare, 160);
  });

  it("returns null until pay and a send-or-save choice exist", () => {
    assert.equal(realityCheck(answers({ pay: 10000, housingCost: 0, sendSave: null })), null);
    assert.equal(realityCheck(answers({ pay: null, housingCost: 0, sendSave: "most" })), null);
  });
});

describe("resolveVibe", () => {
  it("reads only the two lifestyle answers, so money cannot change the result", () => {
    assert.equal(resolveVibe({ friday: "anchor", bonus: "sun_seeker" }), "anchor");
    assert.equal(resolveVibe({ friday: "night_owl", bonus: "night_owl" }), "night_owl");
    assert.equal(resolveVibe({ friday: null, bonus: "anchor" }), null);
  });
});
