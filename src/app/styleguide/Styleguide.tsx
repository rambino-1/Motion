"use client";

import { useEffect, useState } from "react";
import {
  AmountField,
  AnswerRows,
  Backdrop,
  Button,
  Chip,
  DirhamAmount,
  GlassCard,
  LanguageSwitch,
  ProgressBar,
  TextField,
  type Locale,
} from "@/components/ui";
import { COLORS, TIER_ACCENTS, TIER_IDS, contrastRatio } from "@/design/tokens";
import { COPY, TIER_COPY } from "./copy";

function Section({ id, title, children, soft }: { id: string; title: string; children: React.ReactNode; soft?: boolean }) {
  return (
    <section aria-labelledby={id} className={soft ? "bg-soft" : "bg-background"}>
      <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
        <h2 id={id} className="t-h2 mb-6">
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}

export function Styleguide() {
  const [locale, setLocale] = useState<Locale>("en");
  const [reduceMotion, setReduceMotion] = useState(false);
  const [who, setWho] = useState<string | null>("partner");
  const [housing, setHousing] = useState<string[]>(["Company provides"]);
  const [spend, setSpend] = useState<number | null>(2);
  const [pay, setPay] = useState<number | null>(14500);
  const [step, setStep] = useState(2);
  const [demoKey, setDemoKey] = useState(0);
  const t = COPY[locale];
  const dir = locale === "ar" ? "rtl" : "ltr";

  // Flip the whole document (Phase 3 makes this app-wide and persistent).
  useEffect(() => {
    const html = document.documentElement;
    html.lang = locale;
    html.dir = dir;
    return () => {
      html.lang = "en";
      html.dir = "ltr";
    };
  }, [locale, dir]);

  // Keep chip selection stable across languages by index.
  const housingIdx = housing.map((h) => (COPY.en.housingChips as readonly string[]).indexOf(h));

  const palette = [
    { key: "background", hex: COLORS.background },
    { key: "soft", hex: COLORS.soft },
    { key: "ink", hex: COLORS.ink },
    { key: "grey", hex: COLORS.grey },
    { key: "pink", hex: COLORS.pink },
    { key: "glass", hex: "#FFFFFF · 60%" },
  ] as const;

  return (
    <div lang={locale} dir={dir} data-reduce-motion={reduceMotion} className="min-h-dvh">
      {/* Sticky header */}
      <header className="glass sticky top-0 z-20 border-x-0 border-t-0">
        <div className="mx-auto flex max-w-2xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2">
            <span className="t-h3" lang="en">
              TEO
            </span>
            <span className="h-4 w-px bg-ink/20" aria-hidden="true" />
            <span className="t-small font-semibold">{t.title}</span>
          </div>
          <LanguageSwitch locale={locale} onChange={setLocale} />
        </div>
      </header>

      {/* Hero */}
      <div className="relative overflow-hidden">
        <Backdrop />
        <div className="relative mx-auto max-w-2xl px-4 pt-10 pb-12 sm:px-6">
          <div className="mb-6 h-1.5 w-12 rounded-full bg-pink" aria-hidden="true" />
          <p className="t-label mb-3 text-grey">{t.subtitle}</p>
          <h1 className="t-h1 mb-4">{t.headline}</h1>
          <p className="t-body mb-8 text-ink/80">{t.subline}</p>
          <label className="glass inline-flex min-h-11 cursor-pointer items-center gap-3 rounded-full px-4 text-sm font-semibold">
            <input
              type="checkbox"
              checked={reduceMotion}
              onChange={(e) => setReduceMotion(e.target.checked)}
              className="size-5 accent-pink"
            />
            {t.reduceMotion}
          </label>
        </div>
      </div>

      {/* Colour */}
      <Section id="colour" title={t.sections.colour} soft>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {palette.map((p) => (
            <li key={p.key} className="overflow-hidden rounded-[20px] border border-ink/10 bg-white">
              <div
                className="h-20 border-b border-ink/10"
                style={
                  p.key === "glass"
                    ? { background: "linear-gradient(135deg,#FF3D8B55,#20B3E655)" }
                    : { background: p.hex }
                }
              >
                {p.key === "glass" && <div className="glass m-3 h-14 rounded-[14px]" />}
              </div>
              <div className="p-3">
                <p className="t-small font-semibold">{t.palette[p.key]}</p>
                <p className="t-small font-mono text-grey" dir="ltr">
                  {p.hex}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      {/* Tier accents */}
      <Section id="tiers" title={t.sections.tiers}>
        <p className="t-small mb-5 rounded-[16px] border-2 border-dashed border-pink/60 bg-pink/5 p-4">
          <span className="t-label me-2 rounded-full bg-pink px-2 py-0.5 text-ink">{t.proposed}</span>
          {t.proposedNote}
        </p>
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {TIER_IDS.map((id) => {
            const a = TIER_ACCENTS[id];
            const c = TIER_COPY[id][locale];
            return (
              <li key={id}>
                <div
                  className="relative flex min-h-64 flex-col justify-between gap-10 overflow-hidden rounded-[24px] p-5 sm:aspect-[4/5]"
                  style={{ background: a.hex, color: a.on }}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="t-label rounded-full bg-white/85 px-2.5 py-1 text-ink">{t.proposed}</span>
                    <span className="t-small font-mono font-semibold" dir="ltr">
                      {a.hex}
                    </span>
                  </div>
                  <div>
                    <p className="t-mega !text-[clamp(3rem,15vw,4.5rem)]" role="heading" aria-level={3}>
                      {c.name}
                    </p>
                    <p className="t-body mt-3 font-semibold">{c.verdict}</p>
                  </div>
                </div>
                <p className="t-small mt-2 text-grey">
                  <span className="font-mono" dir="ltr">
                    {id}
                  </span>{" "}
                  · {t.contrast}{" "}
                  <span dir="ltr">{contrastRatio(a.hex, a.on).toFixed(1)}:1</span>
                  {locale === "en" && <> · {a.rationale}</>}
                </p>
              </li>
            );
          })}
        </ul>
      </Section>

      {/* Type */}
      <Section id="type" title={t.sections.type} soft>
        <div className="flex flex-col gap-6">
          <div>
            <p className="t-label mb-1 text-grey">Mega · numbers</p>
            <p className="t-mega">
              <DirhamAmount value={4250} />
            </p>
          </div>
          <div>
            <p className="t-label mb-1 text-grey">H1</p>
            <p className="t-h1">{t.headline}</p>
          </div>
          <div>
            <p className="t-label mb-1 text-grey">H2</p>
            <p className="t-h2">{t.whoPrompt}</p>
          </div>
          <div>
            <p className="t-label mb-1 text-grey">Body</p>
            <p className="t-body">{t.bodySample}</p>
          </div>
          <div>
            <p className="t-label mb-1 text-grey">Small</p>
            <p className="t-small text-grey">{t.subline}</p>
          </div>
          <div>
            <p className="t-label mb-1 text-grey">{t.longName}</p>
            <p className="t-h1">{TIER_COPY.quiet_wealth[locale].name}</p>
          </div>
          <p className="t-small text-grey" lang="en" dir="ltr">
            Latin: Inter Tight 900 (display) · Inter (body). Arabic: IBM Plex Sans Arabic (OFL), line height 1.75,
            never letter-spaced. Western digits in both languages.
          </p>
        </div>
      </Section>

      {/* Buttons */}
      <Section id="buttons" title={t.sections.buttons}>
        <div className="flex flex-col gap-3">
          <Button>{t.start}</Button>
          <Button variant="secondary">{t.continue}</Button>
          <Button variant="ghost">{t.skip}</Button>
          <Button disabled>{t.disabled}</Button>
        </div>
      </Section>

      {/* Glass */}
      <Section id="glass" title={t.sections.glass} soft>
        <div className="relative overflow-hidden rounded-[28px] p-5">
          <Backdrop />
          <div className="relative flex flex-col gap-4">
            <GlassCard>
              <p className="t-h3 mb-1">{t.glassTitle}</p>
              <p className="t-small text-ink/75">{t.glassBody}</p>
            </GlassCard>
            <GlassCard className="flex flex-wrap items-end justify-between gap-3">
              <span className="t-small font-semibold">{t.beats[0]}</span>
              <span className="t-h2">
                <DirhamAmount value={3200} />
              </span>
            </GlassCard>
          </div>
        </div>
      </Section>

      {/* Answer rows */}
      <Section id="answers" title={t.sections.answers}>
        <div className="relative overflow-hidden rounded-[28px] p-5">
          <Backdrop />
          <div className="relative">
            <p className="t-h2 mb-5">{t.whoPrompt}</p>
            <AnswerRows label={t.whoPrompt} options={[...t.who]} value={who} onChange={setWho} />
          </div>
        </div>
      </Section>

      {/* Chips */}
      <Section id="chips" title={t.sections.chips} soft>
        <p className="t-h3 mb-3">{t.housingPrompt}</p>
        <div className="mb-8 flex flex-wrap gap-2">
          {t.housingChips.map((label, i) => (
            <Chip
              key={i}
              selected={housingIdx.includes(i)}
              onToggle={() => {
                const en = COPY.en.housingChips[i];
                setHousing((h) => (h.includes(en) ? h.filter((x) => x !== en) : [...h, en]));
              }}
            >
              {label}
            </Chip>
          ))}
        </div>
        <p className="t-h3 mb-3">{t.spendPrompt}</p>
        <div className="flex flex-wrap gap-2">
          {t.spendChips.map((label, i) => (
            <Chip key={i} selected={spend === i} onToggle={() => setSpend(spend === i ? null : i)}>
              {label}
            </Chip>
          ))}
        </div>
      </Section>

      {/* Fields */}
      <Section id="fields" title={t.sections.fields}>
        <div className="flex flex-col gap-5">
          <TextField label={t.name} autoComplete="name" defaultValue={locale === "ar" ? "سارة" : "Priya"} />
          <TextField label={t.email} type="email" dir="ltr" defaultValue="priya@example" error={t.emailError} />
          <AmountField label={t.payPrompt} hint={t.payHint} value={pay} onValueChange={setPay} />
        </div>
      </Section>

      {/* Dirham */}
      <Section id="dirham" title={t.sections.dirham} soft>
        <div className="flex flex-col gap-4">
          {[12, 16, 24, 40, 64].map((px) => (
            <div key={px} className="flex items-baseline justify-between gap-4 border-b border-ink/10 pb-3">
              <span className="font-bold" style={{ fontSize: px, lineHeight: 1 }}>
                <DirhamAmount value={12500} />
              </span>
              <span className="t-small font-mono text-grey" dir="ltr">
                {px}px
              </span>
            </div>
          ))}
          <p className="t-small">
            <DirhamAmount value={850} className="font-semibold" /> — {t.payHint}
          </p>
          <p className="t-small rounded-[16px] border-2 border-dashed border-pink/60 bg-pink/5 p-4">
            <span className="t-label me-2 rounded-full bg-pink px-2 py-0.5">PLACEHOLDER</span>
            {t.dirhamNote}
          </p>
        </div>
      </Section>

      {/* Progress */}
      <Section id="progress" title={t.sections.progress}>
        <ProgressBar step={step} total={6} label={`${t.question} ${step} ${t.of} 6`} />
        <p className="t-small mt-3 text-grey">
          {t.question} <span dir="ltr">{step}</span> {t.of} <span dir="ltr">6</span>
        </p>
        <div className="mt-5 flex gap-3">
          <Button variant="secondary" onClick={() => setStep((s) => Math.max(0, s - 1))}>
            <Arrow back /> {t.back}
          </Button>
          <Button onClick={() => setStep((s) => Math.min(6, s + 1))}>
            {t.next} <Arrow />
          </Button>
        </div>
      </Section>

      {/* Motion */}
      <Section id="motion" title={t.sections.motion} soft>
        <div className="relative overflow-hidden rounded-[28px] p-5">
          <Backdrop />
          <div className="relative">
            <GlassCard key={demoKey} className="teo-enter mb-4 min-h-28">
              <p className="t-small mb-1 text-grey">
                {t.question} <span dir="ltr">{(demoKey % 6) + 1}</span>
              </p>
              <p className="t-h3">{t.beats[demoKey % 3]}</p>
            </GlassCard>
            <Button onClick={() => setDemoKey((k) => k + 1)}>
              {t.next} <Arrow />
            </Button>
          </div>
        </div>
        <p className="t-small mt-4 text-ink/80">{t.motionNote}</p>
      </Section>

      <footer className="mx-auto max-w-2xl px-4 py-8 text-center sm:px-6">
        <p className="t-small text-grey" lang="en" dir="ltr">
          TEO · Phase 2 styleguide · Arabic drafts need native Gulf-Arabic review
        </p>
      </footer>
    </div>
  );
}

/** Directional arrow; mirrors in RTL (spec §8). */
function Arrow({ back = false }: { back?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className={`size-5 rtl:-scale-x-100 ${back ? "-scale-x-100 rtl:scale-x-100" : ""}`}>
      <path d="M4 10h12m-5-5 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
