import { ImageResponse } from "next/og";
import { en } from "@/i18n/messages/en";
import { cardPalette } from "@/lib/vibe/cardPalette";
import { fromCode, VIBE_COLORS, type ArchetypeId } from "@/lib/vibe/archetypes";

export const runtime = "nodejs";

const headers = {
  "content-type": "image/png",
  "cache-control": "public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800",
};

async function vibePhoto(req: Request, id: string): Promise<string | null> {
  try {
    const { readFile } = await import("node:fs/promises");
    const { join } = await import("node:path");
    const buf = await readFile(join(process.cwd(), "public", "vibes", `${id}.jpg`));
    return `data:image/jpeg;base64,${buf.toString("base64")}`;
  } catch {
    try {
      const res = await fetch(new URL(`/vibes/${id}.jpg`, req.url));
      if (!res.ok) return null;
      const bytes = new Uint8Array(await res.arrayBuffer());
      let binary = "";
      for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
      return `data:image/jpeg;base64,${btoa(binary)}`;
    } catch {
      return null;
    }
  }
}

async function condensedFont() {
  try {
    const css = await fetch("https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@800", {
      headers: { "user-agent": "Mozilla/5.0" },
    }).then((r) => r.text());
    const url = css.match(/src: url\(([^)]+)\) format\('(?:woff2|truetype)'\)/)?.[1];
    if (!url) return undefined;
    const data = await fetch(url).then((r) => r.arrayBuffer());
    return { name: "Barlow Condensed", data, weight: 800 as const, style: "normal" as const };
  } catch {
    return undefined;
  }
}

/**
 * 1200×630 link preview. Archetype name, line and place types only; never money.
 * English only: link previews are fetched by the messaging app, not the reader's phone,
 * and the built-in font has no Arabic shaping. (Share images are drawn on the phone in either language.)
 */
export async function GET(req: Request) {
  const sp = new URL(req.url).searchParams;
  const a = fromCode(sp.get("v"));
  const b = fromCode(sp.get("b"));
  const size = { width: 1200, height: 630 };
  const font = await condensedFont();
  const fonts = font ? [font] : undefined;

  if (a && b) {
    return new ImageResponse(
      (
        <div style={{ display: "flex", width: "100%", height: "100%", background: "#FFFFFF", padding: 48, gap: 32 }}>
          <Half id={a} />
          <Half id={b} />
        </div>
      ),
      { ...size, fonts, headers },
    );
  }

  if (!a) {
    return new ImageResponse(
      (
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", background: "#FFFFFF", padding: 72 }}>
          <div style={{ display: "flex", fontSize: 44, fontWeight: 800, color: "#111111" }}>
            MyVibe<span style={{ color: "#FF3D8B" }}>.</span>
          </div>
          <div style={{ display: "flex", fontSize: 96, fontWeight: 900, color: "#111111", lineHeight: 1, letterSpacing: -3 }}>{en.landing.headline}</div>
          <div style={{ display: "flex", gap: 16 }}>
            {(["sun_seeker", "tastemaker", "anchor", "night_owl"] as ArchetypeId[]).map((id) => (
              <div key={id} style={{ display: "flex", background: VIBE_COLORS[id].bg, color: VIBE_COLORS[id].on, borderRadius: 999, padding: "12px 24px", fontSize: 30, fontWeight: 700 }}>
                {en.vibes[id].name}
              </div>
            ))}
          </div>
        </div>
      ),
      { ...size, fonts, headers },
    );
  }

  const p = cardPalette(a);
  const v = en.vibes[a];
  const name = v.name;
  const photo = await vibePhoto(req, a);
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          background: `linear-gradient(160deg, ${p.gradientTop}, ${p.gradientBottom})`,
          padding: 36,
          color: p.ink,
          fontFamily: "Barlow Condensed",
        }}
      >
        <div
          style={{
            display: "flex",
            flex: 1,
            background: p.card,
            borderRadius: 36,
            padding: "36px 48px",
            position: "relative",
            alignItems: "center",
            gap: 36,
          }}
        >
          <div style={{ display: "flex", width: 250, height: 250, borderRadius: 999, overflow: "hidden", position: "relative", border: `8px solid ${p.accent}` }}>
            {photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={photo} width={250} height={250} alt="" style={{ objectFit: "cover", width: 250, height: 250 }} />
            ) : (
              <div style={{ display: "flex", width: 250, height: 250, background: p.bg }} />
            )}
            <div style={{ position: "absolute", top: 0, left: 0, width: 250, height: 250, background: p.bg, opacity: 0.22, display: "flex" }} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", flex: 1, paddingRight: 28 }}>
            <div style={{ display: "flex", fontSize: 22, letterSpacing: 3, opacity: 0.75 }}>{en.result.wrapped.kicker}</div>
            <div style={{ display: "flex", fontSize: 84, fontWeight: 800, lineHeight: 0.9, letterSpacing: -1 }}>{name}</div>
            <div style={{ display: "flex", marginTop: 14, background: p.sticker, color: p.stickerInk, borderRadius: 999, padding: "8px 18px", fontSize: 26, fontWeight: 700, alignSelf: "flex-start" }}>{v.line}</div>
            <div style={{ display: "flex", marginTop: 22, gap: 28 }}>
              <div style={{ display: "flex", flexDirection: "column" }}>
                <div style={{ display: "flex", fontSize: 16, letterSpacing: 2, opacity: 0.7 }}>{en.result.wrapped.friday}</div>
                <div style={{ display: "flex", fontSize: 28, fontWeight: 800 }}>{v.friday.label}</div>
              </div>
              <div style={{ display: "flex", flexDirection: "column" }}>
                <div style={{ display: "flex", fontSize: 16, letterSpacing: 2, opacity: 0.7 }}>{en.result.wrapped.bonus}</div>
                <div style={{ display: "flex", fontSize: 28, fontWeight: 800 }}>{v.bonus.label}</div>
              </div>
            </div>
          </div>
          <div style={{ position: "absolute", right: 0, top: 28, bottom: 28, width: 42, background: `linear-gradient(${p.bg}, ${p.accent})`, display: "flex" }} />
        </div>
      </div>
    ),
    { ...size, fonts, headers },
  );
}

function Half({ id }: { id: ArchetypeId }) {
  const c = VIBE_COLORS[id];
  const v = en.vibes[id];
  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "flex-end", flex: 1, background: c.bg, color: c.on, borderRadius: 40, padding: 48 }}>
      <div style={{ display: "flex", fontSize: 72, fontWeight: 900, lineHeight: 1, letterSpacing: -2 }}>{v.name}</div>
      <div style={{ display: "flex", fontSize: 30, fontWeight: 700, marginTop: 16 }}>{v.line}</div>
    </div>
  );
}
