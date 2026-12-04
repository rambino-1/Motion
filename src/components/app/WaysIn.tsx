"use client";

import { DirhamAmount } from "@/components/ui";
import { useI18n } from "@/i18n/I18nProvider";
import { PLACES_CHECKED_ON, VIBE_COLORS, WAYS_IN, type ArchetypeId, type WayIn } from "@/lib/vibe/archetypes";

export function formatDate(iso: string, locale: string) {
  // Western digits in both languages (founder decision).
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-AE-u-nu-latn" : "en-GB", { day: "numeric", month: "short", year: "numeric" }).format(
    new Date(iso + "T12:00:00Z"),
  );
}

/** Private list from the free option to the treat, with published prices and a checked-on date. */
export function WaysIn({ vibe }: { vibe: ArchetypeId }) {
  const { m, locale } = useI18n();
  const t = m.result.ways;
  const ways = WAYS_IN[vibe];
  const text = m.vibes[vibe].ways;
  const c = VIBE_COLORS[vibe];

  return (
    <section aria-labelledby="ways-title">
      <h2 id="ways-title" className="t-h2 mb-1">
        {t.title}
      </h2>
      <p className="t-small mb-4 text-grey">{t.sub}</p>
      <ol className="flex flex-col gap-3">
        {(["free", "treat"] as const).map((k, i) => (
          <li key={k} className="flex items-start gap-3 rounded-[20px] border border-ink/10 bg-white p-4">
            <span
              aria-hidden="true"
              className="grid size-9 shrink-0 place-items-center rounded-full text-sm font-black"
              style={{ background: c.bg, color: c.on }}
            >
              {i + 1}
            </span>
            <div className="min-w-0 flex-1">
              <p className="t-label mb-0.5 text-grey">{t[k]}</p>
              <p className="font-semibold leading-snug text-balance">{text[k]}</p>
              <Price way={ways[k]} />
            </div>
          </li>
        ))}
      </ol>
      <p className="t-small mt-3 text-grey">{t.checked(formatDate(PLACES_CHECKED_ON, locale))}</p>
    </section>
  );
}

function Price({ way }: { way: WayIn }) {
  const { m, locale } = useI18n();
  const t = m.result.ways;
  const p = way.price;
  const sep = locale === "ar" ? "، " : ", ";
  return (
    <p className="t-small mt-1.5 flex flex-wrap items-baseline gap-x-2 gap-y-0.5 text-ink/80">
      <span className="font-bold">
        {!p ? (
          t.priceUnknown
        ) : p.kind === "free" ? (
          t.priceFree
        ) : (
          <span dir="ltr" className="inline-flex items-baseline gap-1">
            <DirhamAmount value={p.min} />
            {p.max !== undefined && (
              <span dir="ltr" className="tabular-nums">
                – {p.max.toLocaleString("en-US")}
              </span>
            )}
          </span>
        )}
      </span>
      {p && p.kind === "aed" && !way.confirmed && <span className="text-grey">· {t.pricesVary}</span>}
      {way.source && (
        <a href={way.source.url} target="_blank" rel="noopener noreferrer" className="text-grey underline underline-offset-2">
          {t.source}: {way.source.name[locale]}
          {sep}
          {way.source.date[locale]}
        </a>
      )}
    </p>
  );
}
