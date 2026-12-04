/**
 * How a phone can hand a card to Instagram or WhatsApp.
 *
 * Web Share Level 2 (files) is the only way a website can offer the image to
 * Instagram Stories or WhatsApp. The OS sheet is what actually opens the app.
 *
 * wa.me and whatsapp://send carry text only. Instagram's Stories URL
 * (instagram-stories://share) needs a Facebook App ID plus a native pasteboard
 * to attach a background or a sticker link. A page cannot set that pasteboard.
 * Without an App ID the URL only opens Instagram. An App ID would unlock that
 * native handoff inside an iOS or Android app. It would not let this website
 * attach the card by itself.
 */

export function isMobileUa(ua: string): boolean {
  return /Android|iPhone|iPad|iPod/i.test(ua);
}

export function shareCaption(text: string, url: string): string {
  return `${text} ${url}`.trim();
}

export function whatsappWebUrl(text: string): string {
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

export function whatsappAppUrl(text: string): string {
  return `whatsapp://send?text=${encodeURIComponent(text)}`;
}

/** Phones open the app. Other browsers use the universal link (WhatsApp Web). */
export function whatsappOpenUrl(text: string, mobile: boolean): string {
  return mobile ? whatsappAppUrl(text) : whatsappWebUrl(text);
}

/** Opens Instagram. Does not attach an image. See the file comment. */
export const INSTAGRAM_STORIES_URL = "instagram-stories://share";

/** Two display lines: "The Anchor" → ["The", "Anchor"]. */
export function splitDisplayName(name: string): string[] {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length <= 1) return [name.trim() || name];
  if (parts.length === 2) return parts;
  return [parts[0], parts.slice(1).join(" ")];
}
