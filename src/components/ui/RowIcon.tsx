/**
 * Flat line icons for the money questions. Same stroke as the lock and share icons.
 * Replaces emoji on "who's counting on you" and "how much stays or goes home".
 */
const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export type RowIconName = "person" | "people" | "child" | "home" | "coin" | "coins" | "pile" | "stack";

export function RowIcon({ name }: { name: RowIconName }) {
  return (
    <svg viewBox="0 0 24 24" className="size-7 shrink-0" aria-hidden="true">
      {name === "person" && (
        <>
          <circle cx="12" cy="8" r="3" {...stroke} />
          <path d="M5.5 19.5c1.2-3.2 3.4-4.8 6.5-4.8s5.3 1.6 6.5 4.8" {...stroke} />
        </>
      )}
      {name === "people" && (
        <>
          <circle cx="9" cy="8.5" r="2.4" {...stroke} />
          <circle cx="15.5" cy="8.5" r="2.4" {...stroke} />
          <path d="M3.8 19c.9-2.6 2.5-3.9 5.2-3.9 1.2 0 2.2.3 3 .8" {...stroke} />
          <path d="M12.2 15.9c.8-.5 1.8-.8 3-.8 2.6 0 4.2 1.3 5.1 3.9" {...stroke} />
        </>
      )}
      {name === "child" && (
        <>
          <circle cx="12" cy="9" r="2.6" {...stroke} />
          <path d="M7.2 19.2c.9-2.6 2.5-3.9 4.8-3.9s3.9 1.3 4.8 3.9" {...stroke} />
        </>
      )}
      {name === "home" && <path d="M4 11.5 12 5l8 6.5V19a1 1 0 0 1-1 1h-5.2v-5.2H10.2V20H5a1 1 0 0 1-1-1v-7.5z" {...stroke} />}
      {name === "coin" && <circle cx="12" cy="12" r="6.5" {...stroke} />}
      {name === "coins" && (
        <>
          <circle cx="9.5" cy="13" r="5" {...stroke} />
          <circle cx="14.5" cy="10.5" r="5" {...stroke} />
        </>
      )}
      {name === "pile" && (
        <>
          <circle cx="8.5" cy="14" r="4.2" {...stroke} />
          <circle cx="15.2" cy="14" r="4.2" {...stroke} />
          <circle cx="12" cy="9.2" r="4.2" {...stroke} />
        </>
      )}
      {name === "stack" && (
        <>
          <path d="M6 7.5h12" {...stroke} />
          <path d="M5 11.5h14" {...stroke} />
          <path d="M6 15.5h12" {...stroke} />
          <path d="M8 19h8" {...stroke} />
        </>
      )}
    </svg>
  );
}
