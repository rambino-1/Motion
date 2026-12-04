import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { absoluteUrl, siteOrigin } from "./site.ts";

describe("siteOrigin", () => {
  it("uses the launch domain when the env var is missing", () => {
    assert.equal(siteOrigin(undefined), "https://myvibe.ae");
    assert.equal(siteOrigin(""), "https://myvibe.ae");
    assert.equal(siteOrigin("   "), "https://myvibe.ae");
  });

  it("strips a trailing slash from NEXT_PUBLIC_SITE_URL", () => {
    assert.equal(siteOrigin("https://myvibe.ae/"), "https://myvibe.ae");
  });

  it("builds absolute share links on that origin", () => {
    assert.equal(absoluteUrl("/v/an", undefined), "https://myvibe.ae/v/an");
    assert.equal(absoluteUrl("/compare?a=an&b=tm", "https://myvibe.ae/"), "https://myvibe.ae/compare?a=an&b=tm");
  });
});
