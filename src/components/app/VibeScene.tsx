import { VIBE_COLORS, type ArchetypeId } from "@/lib/vibe/archetypes";

/**
 * Abstract scene for the circular slot. Shapes only, in the vibe's own colours.
 * Swappable later for a photo. No people, no bottles, no skyline.
 */
export function VibeScene({ id }: { id: ArchetypeId }) {
  const { bg, accent } = VIBE_COLORS[id];
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden="true">
      <circle cx="100" cy="100" r="100" fill={bg} />
      <Scene id={id} accent={accent} />
    </svg>
  );
}

function Scene({ id, accent }: { id: ArchetypeId; accent: string }) {
  const ink = accent;
  if (id === "operator")
    return (
      <g fill="none" stroke={ink} strokeWidth="7" strokeLinecap="round">
        <circle cx="100" cy="100" r="46" />
        <path d="M100 100 L100 68" />
        <path d="M100 100 L128 112" />
        <path d="M28 100 H52M148 100 H172M100 28 V52M100 148 V172" />
      </g>
    );
  if (id === "rainmaker")
    return (
      <g fill={ink}>
        <circle cx="100" cy="96" r="16" />
        <circle cx="52" cy="64" r="9" />
        <circle cx="150" cy="58" r="9" />
        <circle cx="46" cy="140" r="9" />
        <circle cx="156" cy="146" r="9" />
        <g fill="none" stroke={ink} strokeWidth="4" strokeLinecap="round">
          <path d="M86 88 L60 72M114 86 L142 66M84 108 L54 132M118 110 L148 136" />
        </g>
      </g>
    );
  if (id === "tastemaker")
    return (
      <g fill={ink} opacity="0.95">
        <circle cx="78" cy="88" r="36" />
        <circle cx="124" cy="80" r="28" fillOpacity="0.55" />
        <circle cx="108" cy="128" r="24" fillOpacity="0.4" />
      </g>
    );
  if (id === "insider")
    return (
      <g fill="none" stroke={ink} strokeWidth="8" strokeLinecap="round">
        <path d="M48 156 V92 C48 60 152 60 152 92 V156" />
        <circle cx="100" cy="104" r="12" fill={ink} stroke="none" />
      </g>
    );
  if (id === "anchor")
    return (
      <g fill={ink}>
        <circle cx="100" cy="100" r="18" />
        <circle cx="100" cy="48" r="8" />
        <circle cx="148" cy="74" r="8" />
        <circle cx="148" cy="126" r="8" />
        <circle cx="100" cy="152" r="8" />
        <circle cx="52" cy="126" r="8" />
        <circle cx="52" cy="74" r="8" />
      </g>
    );
  if (id === "night_owl")
    return (
      <g fill={ink}>
        <path d="M118 48 A52 52 0 1 0 150 118 A34 34 0 1 1 118 48Z" />
        <circle cx="58" cy="64" r="4" />
        <circle cx="46" cy="108" r="3" />
        <circle cx="70" cy="150" r="3.5" />
        <circle cx="150" cy="156" r="3" />
      </g>
    );
  if (id === "sun_seeker")
    return (
      <g fill="none" stroke={ink} strokeWidth="7" strokeLinecap="round">
        <circle cx="100" cy="100" r="28" fill={ink} stroke="none" />
        <path d="M100 40 V58M100 142 V160M40 100 H58M142 100 H160M56 56 L68 68M144 56 L132 68M56 144 L68 132M144 144 L132 132" />
      </g>
    );
  return (
    <g fill="none" stroke={ink} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M46 150 C70 120 60 90 88 78 C112 68 108 110 132 100 C156 90 150 60 168 48" />
      <circle cx="168" cy="48" r="7" fill={ink} stroke="none" />
    </g>
  );
}
