/**
 * Share-card images, drawn in the browser so Arabic shaping and RTL come from the
 * phone's own text engine. Story 1080×1920 keeps text between y = 269 and y = 1536.
 * Portrait is 1080×1350. Never money, prices, or counts.
 */
import { cardPalette } from "./cardPalette";
import { splitDisplayName } from "./shareTargets";
import type { ArchetypeId } from "./archetypes";
import { VIBE_COLORS } from "./archetypes";

export const CARD_FORMATS = {
  story: { w: 1080, h: 1920, top: 269, bottom: 1536 },
  portrait: { w: 1080, h: 1350, top: 80, bottom: 1280 },
} as const;
export type CardFormat = keyof typeof CARD_FORMATS;

export const SITE_DOMAIN = "myvibe.ae";

export type CardText = {
  label: string;
  name: string;
  line: string;
  places: readonly string[];
  fridayLabel: string;
  fridayValue: string;
  bonusLabel: string;
  bonusValue: string;
  firstName?: string | null;
  tab: string;
};

function cssVar(name: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

function wrap(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let cur = "";
  for (const w of words) {
    const next = cur ? `${cur} ${w}` : w;
    if (ctx.measureText(next).width <= maxWidth || !cur) cur = next;
    else {
      lines.push(cur);
      cur = w;
    }
  }
  if (cur) lines.push(cur);
  return lines;
}

function fit(ctx: CanvasRenderingContext2D, text: string, font: (px: number) => string, max: number, min: number, width: number, maxLines: number) {
  for (let px = max; px >= min; px -= 4) {
    ctx.font = font(px);
    const lines = wrap(ctx, text, width);
    if (lines.length <= maxLines && lines.every((l) => ctx.measureText(l).width <= width)) return { px, lines };
  }
  ctx.font = font(min);
  return { px: min, lines: wrap(ctx, text, width) };
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

function grain(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const n = document.createElement("canvas");
  n.width = 140;
  n.height = 140;
  const g = n.getContext("2d");
  if (!g) return;
  const img = g.createImageData(140, 140);
  let seed = 2026;
  for (let i = 0; i < img.data.length; i += 4) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const v = ((seed >>> 6) & 3) * 80;
    img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
    img.data[i + 3] = 36;
  }
  g.putImageData(img, 0, 0);
  const pat = ctx.createPattern(n, "repeat");
  if (!pat) return;
  ctx.save();
  ctx.globalAlpha = 0.45;
  ctx.fillStyle = pat;
  ctx.fillRect(0, 0, w, h);
  ctx.restore();
}

function loadPhoto(id: ArchetypeId): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = `/vibes/${id}.jpg`;
  });
}

/** Circle-cropped scene photo, with a light wash of the vibe colour. */
function paintScene(ctx: CanvasRenderingContext2D, id: ArchetypeId, cx: number, cy: number, r: number, photo: HTMLImageElement | null) {
  const { bg } = VIBE_COLORS[id];
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.clip();
  if (photo) {
    const side = r * 2;
    const scale = Math.max(side / photo.width, side / photo.height);
    const dw = photo.width * scale;
    const dh = photo.height * scale;
    ctx.drawImage(photo, cx - dw / 2, cy - dh / 2, dw, dh);
  } else {
    ctx.fillStyle = bg;
    ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  }
  ctx.fillStyle = bg;
  ctx.globalAlpha = 0.22;
  ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  ctx.restore();
}

function spark(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, color: string) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x - s, y);
  ctx.lineTo(x + s, y);
  ctx.moveTo(x, y - s);
  ctx.lineTo(x, y + s);
  ctx.stroke();
  ctx.restore();
}

export async function renderCard(id: ArchetypeId, text: CardText, format: CardFormat, rtl: boolean): Promise<Blob> {
  const f = CARD_FORMATS[format];
  const p = cardPalette(id);
  const canvas = document.createElement("canvas");
  canvas.width = f.w;
  canvas.height = f.h;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("canvas");
  try {
    await document.fonts.ready;
  } catch {}
  const photo = await loadPhoto(id);

  const condensed = [cssVar("--font-condensed"), cssVar("--font-arabic"), "sans-serif"].filter(Boolean).join(", ");
  const body = [cssVar("--font-inter"), cssVar("--font-arabic"), "sans-serif"].filter(Boolean).join(", ");

  const g = ctx.createLinearGradient(0, 0, f.w * 0.2, f.h);
  g.addColorStop(0, p.gradientTop);
  g.addColorStop(1, p.gradientBottom);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, f.w, f.h);
  grain(ctx, f.w, f.h);

  const story = format === "story";
  const card = story
    ? { x: 78, y: 390, w: 924, h: 1060, r: 52 }
    : { x: 64, y: 118, w: 952, h: 1100, r: 48 };
  const tabW = 56;

  ctx.fillStyle = "#F4F1EE";
  ctx.font = `800 ${story ? 42 : 34}px ${condensed}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  ctx.fillText(text.label, f.w / 2, story ? 330 : 78);

  ctx.fillStyle = p.card;
  roundRect(ctx, card.x, card.y, card.w, card.h, card.r);
  ctx.fill();

  const tabX = rtl ? card.x : card.x + card.w - tabW;
  const tabG = ctx.createLinearGradient(0, card.y + 40, 0, card.y + card.h - 40);
  tabG.addColorStop(0, p.bg);
  tabG.addColorStop(1, p.accent);
  ctx.fillStyle = tabG;
  roundRect(ctx, tabX, card.y + 36, tabW, card.h - 72, 18);
  ctx.fill();
  ctx.save();
  ctx.translate(tabX + tabW / 2, card.y + card.h / 2);
  ctx.rotate(rtl ? Math.PI / 2 : -Math.PI / 2);
  ctx.fillStyle = p.tabInk;
  ctx.font = `800 26px ${condensed}`;
  ctx.textAlign = "center";
  ctx.direction = rtl ? "rtl" : "ltr";
  ctx.fillText(text.tab, 0, 8);
  ctx.restore();

  const innerW = card.w - tabW - 48;
  const cx = rtl ? card.x + tabW + innerW / 2 + 16 : card.x + innerW / 2 + 8;
  const radius = story ? 176 : 150;
  const cy = card.y + (story ? 250 : 210);

  ctx.beginPath();
  ctx.arc(cx, cy, radius + 14, 0, Math.PI * 2);
  ctx.strokeStyle = p.accent;
  ctx.lineWidth = 6;
  ctx.stroke();
  paintScene(ctx, id, cx, cy, radius, photo);
  const sparks: [number, number, number][] = [
    [cx - radius - 8, cy - radius * 0.2, 14],
    [cx + radius * 0.15, cy - radius - 18, 12],
    [cx + radius + 10, cy + radius * 0.15, 11],
    [cx - radius * 0.85, cy + radius + 6, 10],
  ];
  for (const [sx, sy, ss] of sparks) spark(ctx, sx, sy, ss, p.accent);

  ctx.save();
  ctx.translate(rtl ? cx + radius * 0.15 : cx - radius * 0.55, cy + radius * 0.72);
  ctx.rotate(rtl ? 0.1 : -0.12);
  ctx.font = `800 ${story ? 32 : 28}px ${body}`;
  ctx.direction = rtl ? "rtl" : "ltr";
  const sticker = fit(ctx, text.line, (px) => `800 ${px}px ${body}`, story ? 34 : 28, 20, 420, 2);
  const sw = Math.min(460, Math.max(...sticker.lines.map((l) => ctx.measureText(l).width)) + 48);
  const sh = sticker.lines.length * (sticker.px + 8) + 28;
  ctx.fillStyle = p.sticker;
  roundRect(ctx, rtl ? -sw : 0, -sh / 2, sw, sh, sh / 2);
  ctx.fill();
  ctx.fillStyle = p.stickerInk;
  ctx.textAlign = rtl ? "right" : "left";
  ctx.textBaseline = "middle";
  let sy = -sh / 2 + (sticker.px + 8) / 2 + 14;
  for (const l of sticker.lines) {
    ctx.fillText(l, rtl ? -24 : 24, sy);
    sy += sticker.px + 8;
  }
  ctx.restore();

  const nameX = rtl ? card.x + card.w - tabW - 36 : card.x + 40;
  const nameW = innerW - 24;
  ctx.fillStyle = p.ink;
  ctx.textAlign = rtl ? "right" : "left";
  ctx.textBaseline = "alphabetic";
  ctx.direction = rtl ? "rtl" : "ltr";
  const nameParts = splitDisplayName(text.name);
  let namePx = story ? 132 : 112;
  ctx.font = `800 ${namePx}px ${condensed}`;
  while (namePx > 64 && nameParts.some((part) => ctx.measureText(part).width > nameW)) {
    namePx -= 4;
    ctx.font = `800 ${namePx}px ${condensed}`;
  }
  let ny = cy + radius + (story ? 120 : 100);
  for (const part of nameParts) {
    ctx.fillText(part, nameX, ny);
    ny += namePx * 0.9;
  }

  const divY = ny + 16;
  ctx.strokeStyle = p.line;
  ctx.lineWidth = 2;
  ctx.beginPath();
  const divL = rtl ? card.x + 36 : card.x + 40;
  const divR = rtl ? card.x + card.w - tabW - 36 : card.x + innerW;
  ctx.moveTo(divL, divY);
  ctx.lineTo(divR, divY);
  ctx.stroke();

  const colW = (innerW - 40) / 2;
  const cols = [
    { label: text.fridayLabel, value: text.fridayValue },
    { label: text.bonusLabel, value: text.bonusValue },
  ];
  cols.forEach((col, i) => {
    const x = rtl ? nameX - i * (colW + 20) : nameX + i * (colW + 20);
    ctx.globalAlpha = 0.7;
    ctx.font = `700 ${story ? 22 : 20}px ${body}`;
    ctx.fillStyle = p.ink;
    ctx.fillText(col.label, x, divY + 40);
    ctx.globalAlpha = 1;
    ctx.font = `800 ${story ? 40 : 34}px ${condensed}`;
    const value = fit(ctx, col.value, (px) => `800 ${px}px ${condensed}`, story ? 42 : 36, 22, colW - 8, 2);
    let vy = divY + 40 + value.px + 8;
    for (const l of value.lines) {
      ctx.fillText(l, x, vy);
      vy += value.px * 0.95;
    }
  });

  if (text.firstName) {
    ctx.font = `800 28px ${body}`;
    const pw = ctx.measureText(text.firstName).width + 36;
    const px = rtl ? nameX - pw : nameX;
    const py = card.y + card.h - 78;
    ctx.fillStyle = p.bg;
    roundRect(ctx, px, py, pw, 44, 22);
    ctx.fill();
    ctx.fillStyle = p.on;
    ctx.textBaseline = "middle";
    ctx.fillText(text.firstName, rtl ? px + pw - 18 : px + 18, py + 22);
  }

  ctx.direction = "ltr";
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = "#F4F1EE";
  ctx.font = `800 ${story ? 42 : 36}px ${body}`;
  ctx.textAlign = "left";
  const brand = "MyVibe";
  const brandW = ctx.measureText(brand).width;
  const foot = story ? 1516 : 1308;
  const left = f.w / 2 - 200;
  ctx.fillText(brand, left, foot);
  ctx.fillStyle = "#FF3D8B";
  ctx.beginPath();
  ctx.arc(left + brandW + 16, foot - 14, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#F4F1EE";
  ctx.font = `700 ${story ? 32 : 28}px ${body}`;
  ctx.textAlign = "right";
  ctx.fillText(SITE_DOMAIN, f.w / 2 + 220, foot);

  return new Promise((resolve, reject) => canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("toBlob failed"))), "image/png"));
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
