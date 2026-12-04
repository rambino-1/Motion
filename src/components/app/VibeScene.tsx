import { VIBE_COLORS, type ArchetypeId } from "@/lib/vibe/archetypes";

/** Approved scene photo, circle-cropped by the parent. A light wash of the vibe colour sits on top. */
export function VibeScene({ id }: { id: ArchetypeId }) {
  const { bg } = VIBE_COLORS[id];
  return (
    <span className="relative block h-full w-full">
      <picture>
        <source srcSet={`/vibes/${id}.webp`} type="image/webp" />
        <img src={`/vibes/${id}.jpg`} alt="" className="h-full w-full object-cover" />
      </picture>
      <span className="absolute inset-0" style={{ background: bg, opacity: 0.22 }} aria-hidden="true" />
    </span>
  );
}
