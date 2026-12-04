import { ImageResponse } from "next/og";
import { en } from "@/i18n/messages/en";
import { fromCode, VIBE_COLORS, type ArchetypeId } from "@/lib/vibe/archetypes";

export const runtime = "edge";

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
  const headers = {
    "content-type": "image/png",
    "cache-control": "public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800",
  };

  if (a && b) {
    return new ImageResponse(
      (
        <div style={{ display: "flex", width: "100%", height: "100%", background: "#FFFFFF", padding: 48, gap: 32 }}>
          <Half id={a} />
          <Half id={b} />
        </div>
      ),
      { ...size, headers },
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
      { ...size, headers },
    );
  }

  const c = VIBE_COLORS[a];
  const v = en.vibes[a];
  return new ImageResponse(
    (
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", background: c.bg, color: c.on, padding: 72, position: "relative" }}>
        <div style={{ position: "absolute", right: -80, top: -80, width: 360, height: 360, borderRadius: 999, background: c.accent, opacity: 0.9, display: "flex" }} />
        <div style={{ display: "flex", fontSize: 34, fontWeight: 700, opacity: 0.85 }}>{en.result.yourVibe}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 120, fontWeight: 900, lineHeight: 1, letterSpacing: -4 }}>{v.name}</div>
          <div style={{ display: "flex", fontSize: 44, fontWeight: 700, marginTop: 20 }}>{v.line}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div style={{ display: "flex", gap: 12 }}>
            {v.places.map((p) => (
              <div key={p} style={{ display: "flex", borderRadius: 999, padding: "8px 20px", fontSize: 26, fontWeight: 600, background: c.on === "#FFFFFF" ? "rgba(255,255,255,0.18)" : "rgba(17,17,17,0.1)" }}>
                {p}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", fontSize: 30, fontWeight: 800 }}>myvibe.ae</div>
        </div>
      </div>
    ),
    { ...size, headers },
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
