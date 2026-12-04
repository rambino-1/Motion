/**
 * Share-card images, drawn in the browser so Arabic shaping and RTL come from the
 * phone's own text engine. Content: archetype name, first-person line, three place
 * types, MyVibe wordmark + myvibe.ae. Never money (CLAUDE.md rule 5).
 *
 * Story 1080×1920: all text sits between y = 269 and y = 1536 (Instagram safe zone).
 * Portrait 4:5 1080×1350.
 */
import { VIBE_COLORS, VIBE_GLYPH, type ArchetypeId } from "./archetypes";

export const CARD_FORMATS = {
  story: { w: 1080, h: 1920, top: 269, bottom: 1536 },
  portrait: { w: 1080, h: 1350, top: 110, bottom: 1240 },
} as const;
export type CardFormat = keyof typeof CARD_FORMATS;

export const SITE_DOMAIN = "myvibe.ae";

export type CardText = { label: string; name: string; line: string; places: readonly string[] };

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

/** Largest font size (≤ max) at which `text` fits in `maxLines` lines. */
function fit(ctx: CanvasRenderingContext2D, text: string, font: (px: number) => string, max: number, min: number, width: number, maxLines: number) {
  for (let px = max; px >= min; px -= 4) {
    ctx.font = font(px);
    const lines = wrap(ctx, text, width);
    if (lines.length <= maxLines && lines.every((l) => ctx.measureText(l).width <= width)) return { px, lines };
  }
  ctx.font = font(min);
  return { px: min, lines: wrap(ctx, text, width) };
}

export async function renderCard(id: ArchetypeId, text: CardText, format: CardFormat, rtl: boolean): Promise<Blob> {
  const f = CARD_FORMATS[format];
  const c = VIBE_COLORS[id];
  const canvas = document.createElement("canvas");
  canvas.width = f.w;
  canvas.height = f.h;
  const ctx = canvas.getContext("2d")!;
  try {
    await document.fonts.ready;
  } catch {}

  // Fonts loaded by next/font: Latin display + body, Arabic fallback.
  const display = [cssVar("--font-inter-tight"), cssVar("--font-arabic"), "system-ui", "sans-serif"].filter(Boolean).join(", ");
  const body = [cssVar("--font-inter"), cssVar("--font-arabic"), "system-ui", "sans-serif"].filter(Boolean).join(", ");

  // Background + the same two-shape badge as the on-screen card.
  ctx.fillStyle = c.bg;
  ctx.fillRect(0, 0, f.w, f.h);
  ctx.fillStyle = c.accent;
  ctx.globalAlpha = 0.9;
  ctx.beginPath();
  ctx.arc(rtl ? 120 : f.w - 120, f.top + 40, 260, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 0.55;
  ctx.lineWidth = 70;
  ctx.strokeStyle = c.accent;
  ctx.beginPath();
  ctx.arc(rtl ? f.w - 60 : 60, f.bottom - 120, 260, 0, Math.PI * 2);
  ctx.stroke();
  ctx.globalAlpha = 1;

  const pad = 96;
  const width = f.w - pad * 2;
  const x = rtl ? f.w - pad : pad;
  ctx.direction = rtl ? "rtl" : "ltr";
  ctx.textAlign = rtl ? "right" : "left";
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = c.on;

  // Glyph badge
  ctx.font = `150px ${body}`;
  ctx.textAlign = rtl ? "left" : "right";
  ctx.fillText(VIBE_GLYPH[id], rtl ? pad : f.w - pad, f.top + 160);
  ctx.textAlign = rtl ? "right" : "left";

  // Content block, vertically centred inside the safe zone.
  ctx.font = `700 44px ${body}`;
  const nameFit = fit(ctx, text.name, (px) => `900 ${px}px ${display}`, format === "story" ? 168 : 150, 84, width - 40, 3);
  ctx.font = `700 60px ${body}`;
  const lineFit = fit(ctx, text.line, (px) => `700 ${px}px ${body}`, 64, 40, width, 3);
  const lh = rtl ? 1.35 : 1.02;
  const nameH = nameFit.lines.length * nameFit.px * lh;
  const lineH = lineFit.lines.length * lineFit.px * 1.3;
  const chipH = 84;
  const blockH = 60 + 30 + nameH + 40 + lineH + 70 + chipH * text.places.length + 16 * (text.places.length - 1);
  let y = f.top + Math.max(240, (f.bottom - 140 - f.top - blockH) / 2 + 120);

  ctx.font = `700 44px ${body}`;
  ctx.globalAlpha = 0.85;
  ctx.fillText(text.label, x, y);
  ctx.globalAlpha = 1;
  y += 30;

  ctx.font = `900 ${nameFit.px}px ${display}`;
  for (const l of nameFit.lines) {
    y += nameFit.px * lh;
    ctx.fillText(l, x, y);
  }
  y += 40;

  ctx.font = `700 ${lineFit.px}px ${body}`;
  for (const l of lineFit.lines) {
    y += lineFit.px * 1.3;
    ctx.fillText(l, x, y);
  }
  y += 70;

  // Place chips, one per row so long Arabic names never collide.
  ctx.font = `600 40px ${body}`;
  for (const p of text.places) {
    const w = Math.min(width, ctx.measureText(p).width + 88);
    const cx0 = rtl ? x - w : x;
    ctx.fillStyle = c.on === "#FFFFFF" ? "rgba(255,255,255,0.18)" : "rgba(17,17,17,0.1)";
    roundRect(ctx, cx0, y, w, chipH - 14, (chipH - 14) / 2);
    ctx.fill();
    ctx.fillStyle = c.on;
    ctx.fillText(p, rtl ? x - 44 : x + 44, y + 48);
    y += chipH + 2;
  }

  // Wordmark + domain at the bottom of the safe zone (always LTR).
  ctx.direction = "ltr";
  ctx.textAlign = "left";
  ctx.font = `900 64px ${display}`;
  ctx.fillText("MyVibe", pad, f.bottom - 40);
  const mw = ctx.measureText("MyVibe").width;
  ctx.fillStyle = "#FF3D8B";
  ctx.beginPath();
  ctx.arc(pad + mw + 16, f.bottom - 52, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = c.on;
  ctx.textAlign = "right";
  ctx.font = `700 44px ${body}`;
  ctx.fillText(SITE_DOMAIN, f.w - pad, f.bottom - 44);

  return new Promise((resolve, reject) => canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("toBlob failed"))), "image/png"));
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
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
