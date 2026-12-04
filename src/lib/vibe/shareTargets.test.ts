import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  INSTAGRAM_STORIES_URL,
  isMobileUa,
  shareCaption,
  whatsappAppUrl,
  whatsappOpenUrl,
  whatsappWebUrl,
  splitDisplayName,
} from "./shareTargets.ts";

const text = "My Dubai vibe: The Anchor. What's yours? https://myvibe.ae/v/an";

describe("share targets", () => {
  it("puts the friend link in the caption and nowhere else", () => {
    const caption = shareCaption("My Dubai vibe: The Anchor. What's yours?", "https://myvibe.ae/v/an");
    assert.equal(caption, text);
    assert.equal(caption.includes("25000"), false);
    assert.equal(caption.includes("AED"), false);
  });

  it("opens WhatsApp Web with the message on wa.me", () => {
    const url = whatsappWebUrl(text);
    assert.equal(url.startsWith("https://wa.me/?text="), true);
    assert.equal(decodeURIComponent(url.split("text=")[1]), text);
  });

  it("opens the WhatsApp app on a phone and wa.me elsewhere", () => {
    assert.equal(whatsappOpenUrl(text, true).startsWith("whatsapp://send?text="), true);
    assert.equal(whatsappOpenUrl(text, false).startsWith("https://wa.me/?text="), true);
    assert.equal(decodeURIComponent(whatsappAppUrl(text).split("text=")[1]), text);
  });

  it("treats phones as mobile and desktop browsers as not", () => {
    assert.equal(isMobileUa("Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)"), true);
    assert.equal(isMobileUa("Mozilla/5.0 (Linux; Android 14; Pixel 7)"), true);
    assert.equal(isMobileUa("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)"), false);
  });

  it("does not pretend the Instagram URL can carry the image", () => {
    assert.equal(INSTAGRAM_STORIES_URL.includes("source_application"), false);
    assert.equal(INSTAGRAM_STORIES_URL, "instagram-stories://share");
  });

  it("splits a vibe name onto two lines without adding words", () => {
    assert.deepEqual(splitDisplayName("The Anchor"), ["The", "Anchor"]);
    assert.deepEqual(splitDisplayName("Night Owl"), ["Night", "Owl"]);
    assert.deepEqual(splitDisplayName("من أهل الدار"), ["من", "أهل الدار"]);
  });
});
