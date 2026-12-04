/**
 * Friend, compare and crew links. Only archetype codes and an optional first name
 * ever travel in a link (CLAUDE.md rule 8).
 */
import { fromCode, VIBE_CODE, type ArchetypeId } from "./archetypes";

export const MAX_NAME = 20;
export const MAX_CREW = 12;

/** Keep first names short and plain; strip anything that could break a URL list. */
export function cleanName(v: string | null | undefined): string | null {
  if (!v) return null;
  const s = v.replace(/[.,<>/\\"'`]/g, "").replace(/\s+/g, " ").trim().slice(0, MAX_NAME);
  return s || null;
}

export type Member = { id: ArchetypeId; name: string | null };

const enc = (m: Member) => VIBE_CODE[m.id] + (m.name ? "." + encodeURIComponent(m.name) : "");

/** "tm.Sara" → { id: "tastemaker", name: "Sara" } */
export function parseMember(s: string): Member | null {
  const dot = s.indexOf(".");
  const id = fromCode(dot < 0 ? s : s.slice(0, dot));
  if (!id) return null;
  let name: string | null = null;
  if (dot >= 0) {
    try {
      name = cleanName(decodeURIComponent(s.slice(dot + 1)));
    } catch {
      name = null;
    }
  }
  return { id, name };
}

export function parseCrew(v: string | null | undefined): Member[] {
  if (!v) return [];
  return v
    .split(",")
    .map(parseMember)
    .filter((m): m is Member => m !== null)
    .slice(0, MAX_CREW);
}

export function friendPath(id: ArchetypeId, name: string | null) {
  return `/v/${VIBE_CODE[id]}` + (name ? `?n=${encodeURIComponent(name)}` : "");
}

export function comparePath(a: Member, b: Member) {
  return `/compare?a=${enc(a)}&b=${enc(b)}`;
}

export function crewPath(members: Member[]) {
  return `/crew?m=${members.slice(0, MAX_CREW).map(enc).join(",")}`;
}
