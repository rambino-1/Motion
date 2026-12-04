"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AppShell } from "@/components/app/AppShell";
import { AmountField, AnswerRows, Backdrop, Button, Chip, ProgressBar } from "@/components/ui";
import { cx } from "@/components/ui/cx";
import { DirhamAmount, formatAmount } from "@/components/ui/Dirham";
import { RowIcon, type RowIconName } from "@/components/ui/RowIcon";
import { useI18n } from "@/i18n/I18nProvider";
import { useQuiz } from "@/lib/quiz/QuizProvider";
import { COUNTRIES } from "@/lib/quiz/countries";
import { BONUS_OPTIONS, DEPENDENTS, FRIDAY_OPTIONS, HOUSING_CHIPS, MONEY_STEPS, SEND_SAVE, STEPS, type StepId } from "@/lib/quiz/types";
import type { ArchetypeId } from "@/lib/vibe/archetypes";
import { afterRent, sendSaveAmount } from "@/lib/vibe/money";
import { track } from "@/lib/analytics";

const AUTO_ADVANCE_MS = 250; // show the selected state briefly, then move on

export default function QuizPage() {
  const { m, locale } = useI18n();
  const { answers, update, hydrated } = useQuiz();
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const [error, setError] = useState<string>();
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const step: StepId = STEPS[index];
  const q = m.quiz;

  useEffect(() => {
    track("quiz_start", { locale });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => () => clearTimeout(timer.current), []);
  // "Add your home country" on the result screen jumps straight to that question.
  useEffect(() => {
    if (hydrated && new URLSearchParams(window.location.search).get("step") === "home") setIndex(STEPS.indexOf("home"));
  }, [hydrated]);

  function next() {
    setError(undefined);
    track("question_complete", { question_id: step });
    if (index < STEPS.length - 1) setIndex(index + 1);
    else router.push("/result");
  }
  function back() {
    clearTimeout(timer.current);
    setError(undefined);
    if (index === 0) router.push("/");
    else setIndex(index - 1);
  }
  function pickAndAdvance(patch: Parameters<typeof update>[0]) {
    update(patch);
    clearTimeout(timer.current);
    timer.current = setTimeout(next, AUTO_ADVANCE_MS);
  }

  if (!hydrated) return <AppShell footer={false}>{null}</AppShell>;

  const label = q.progress(index + 1, STEPS.length) + (step === "home" ? ` · ${q.optional}` : "");
  const base = afterRent(answers);

  return (
    <div className="relative overflow-hidden">
      <Backdrop className="opacity-70" />
      <div className="relative">
        <AppShell footer={false}>
          <div className="flex items-center gap-3 pt-5 pb-2">
            <button
              type="button"
              onClick={back}
              aria-label={m.common.back}
              className="glass grid size-11 shrink-0 place-items-center rounded-full focus-visible:outline-3 focus-visible:outline-ink"
            >
              <svg viewBox="0 0 20 20" className="size-5 rtl:-scale-x-100" aria-hidden="true">
                <path d="M16 10H4m5-5-5 5 5 5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <div className="min-w-0 flex-1">
              <ProgressBar step={index + 1} total={STEPS.length} label={label} />
            </div>
          </div>
          <p className="t-small mb-6 font-semibold text-grey" aria-live="polite">
            {label}
          </p>

          <section key={step} className="teo-enter flex flex-1 flex-col">
            {step === "pay" && (
              <Numeric
                prompt={q.pay.prompt}
                hint={q.pay.hint}
                value={answers.pay}
                onChange={(v) => update({ pay: v })}
                error={error}
                onSubmit={() => (answers.pay !== null ? next() : setError(q.pay.error))}
                cta={m.common.continue}
              />
            )}

            {step === "housing" && (
              <Numeric
                prompt={q.housing.prompt}
                hint={answers.housingChips.includes("company_provides") ? q.housing.companyHint : q.housing.hint}
                value={answers.housingCost}
                onChange={(v) => update({ housingCost: v })}
                error={error}
                onSubmit={() =>
                  answers.housingCost !== null || answers.housingChips.includes("company_provides") ? next() : setError(q.housing.error)
                }
                cta={m.common.continue}
              >
                <div className="mt-5 flex flex-wrap gap-2">
                  {HOUSING_CHIPS.map((c) => (
                    <Chip
                      key={c}
                      selected={answers.housingChips.includes(c)}
                      onToggle={() => {
                        setError(undefined);
                        update({
                          housingChips: answers.housingChips.includes(c)
                            ? answers.housingChips.filter((x) => x !== c)
                            : [...answers.housingChips, c],
                        });
                      }}
                    >
                      {q.housing.chips[c]}
                    </Chip>
                  ))}
                </div>
              </Numeric>
            )}

            {step === "dependents" && (
              <>
                <h1 className="t-h1 mb-6">{q.dependents.prompt}</h1>
                <AnswerRows
                  label={q.dependents.prompt}
                  value={answers.dependents}
                  onChange={(v) => pickAndAdvance({ dependents: v as (typeof DEPENDENTS)[number] })}
                  options={DEPENDENTS.map((d) => ({ value: d, label: q.dependents.options[d], icon: <RowIcon name={DEPENDENT_ICON[d]} /> }))}
                />
              </>
            )}

            {step === "sendSave" && (
              <>
                <h1 className="t-h1 mb-2">{q.sendSave.prompt}</h1>
                <p className="t-small mb-6 text-grey">{base !== null ? q.sendSave.hintAmounts : " "}</p>
                <AnswerRows
                  label={q.sendSave.prompt}
                  value={answers.sendSave}
                  onChange={(v) => pickAndAdvance({ sendSave: v as (typeof SEND_SAVE)[number] })}
                  options={SEND_SAVE.map((s) => {
                    const icon = <RowIcon name={SEND_ICON[s]} />;
                    // Amounts worked out from what's left after rent; word options when nothing's left.
                    if (base === null) return { value: s, label: q.sendSave.options[s], icon };
                    const amount = sendSaveAmount(base, s);
                    return {
                      value: s,
                      icon,
                      ariaLabel: q.sendSave.about(formatAmount(amount)),
                      label: (
                        <span className="inline-flex items-baseline gap-[0.35em]">
                          <span>{q.sendSave.aboutPrefix}</span>
                          <DirhamAmount value={amount} />
                        </span>
                      ),
                    };
                  })}
                />
              </>
            )}

            {step === "friday" && (
              <VibeTiles
                prompt={q.friday.prompt}
                options={FRIDAY_OPTIONS}
                tile={(id) => m.vibes[id].friday}
                value={answers.friday}
                onPick={(friday) => pickAndAdvance({ friday })}
              />
            )}

            {step === "bonus" && (
              <VibeTiles
                prompt={q.bonus.prompt}
                options={BONUS_OPTIONS}
                tile={(id) => m.vibes[id].bonus}
                value={answers.bonus}
                onPick={(bonus) => pickAndAdvance({ bonus })}
              />
            )}

            {step === "home" && (
              <>
                <h1 className="t-h1 mb-2">{q.home.prompt}</h1>
                <p className="t-small mb-6 text-grey">{q.home.hint}</p>
                <div role="radiogroup" aria-label={q.home.prompt} className="grid grid-cols-2 gap-2">
                  {COUNTRIES.map((c) => {
                    const selected = answers.homeCountry === c.code;
                    return (
                      <button
                        key={c.code}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => pickAndAdvance({ homeCountry: c.code })}
                        className={cx(
                          "glass min-h-12 rounded-[16px] px-3 text-start text-base font-semibold",
                          "focus-visible:outline-3 focus-visible:outline-ink",
                          selected ? "bg-pink! text-ink" : "hover:bg-white/75",
                        )}
                      >
                        {c[locale]}
                      </button>
                    );
                  })}
                </div>
                <div className="mt-auto flex justify-center pt-6 pb-6">
                  <Button
                    variant="ghost"
                    fullWidth={false}
                    className="min-h-12 px-5 text-base underline"
                    onClick={() => {
                      track("home_country_skip");
                      update({ homeCountry: null });
                      next();
                    }}
                  >
                    {q.home.skip}
                  </Button>
                </div>
              </>
            )}

            {MONEY_STEPS.includes(step) && <LockLine text={q.lock} />}
          </section>
        </AppShell>
      </div>
    </div>
  );
}

const DEPENDENT_ICON: Record<(typeof DEPENDENTS)[number], RowIconName> = {
  just_me: "person",
  partner: "people",
  kids: "child",
  family_home: "home",
};

const SEND_ICON: Record<(typeof SEND_SAVE)[number], RowIconName> = {
  almost_nothing: "coin",
  a_little: "coins",
  a_good_chunk: "pile",
  most: "stack",
};

function LockLine({ text }: { text: string }) {
  return (
    <p className="t-small order-first mb-4 flex items-center gap-2 font-semibold text-grey">
      <svg viewBox="0 0 16 16" className="size-4 shrink-0" aria-hidden="true">
        <rect x="3" y="7" width="10" height="7" rx="1.5" fill="currentColor" />
        <path d="M5 7V5a3 3 0 0 1 6 0v2" fill="none" stroke="currentColor" strokeWidth="1.6" />
      </svg>
      {text}
    </p>
  );
}

function Numeric({
  prompt,
  hint,
  value,
  onChange,
  onSubmit,
  error,
  cta,
  children,
}: {
  prompt: string;
  hint: string;
  value: number | null;
  onChange: (v: number | null) => void;
  onSubmit: () => void;
  error?: string;
  cta: string;
  children?: React.ReactNode;
}) {
  return (
    <form
      className="flex flex-1 flex-col"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
    >
      <h1 className="t-h1 mb-6">{prompt}</h1>
      <AmountField label={prompt} hint={hint} value={value} onValueChange={onChange} hideLabel autoFocus />
      {error && (
        <p className="t-small mt-2 font-semibold text-[#C4302B]" role="alert">
          {error}
        </p>
      )}
      {children}
      <div className="mt-auto pt-8 pb-6">
        <Button type="submit">{cta}</Button>
      </div>
    </form>
  );
}

/**
 * Q1 / Q2: eight tiles, each mapping to one archetype. No prices, no income cues, and
 * deliberately neutral (no archetype colours or badges) so the tiles don't give the mapping away.
 */
function VibeTiles({
  prompt,
  options,
  tile,
  value,
  onPick,
}: {
  prompt: string;
  options: readonly ArchetypeId[];
  tile: (id: ArchetypeId) => { label: string; flavor: string };
  value: ArchetypeId | null;
  onPick: (v: ArchetypeId) => void;
}) {
  return (
    <>
      <h1 className="t-h1 mb-6 !text-[clamp(2rem,9vw,2.75rem)]">{prompt}</h1>
      <div role="radiogroup" aria-label={prompt} className="grid grid-cols-2 gap-3 pb-6">
        {options.map((id) => {
          const t = tile(id);
          const selected = value === id;
          return (
            <button
              key={id}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onPick(id)}
              className={cx(
                "glass flex min-h-32 flex-col items-start gap-1 rounded-[20px] p-3.5 text-start",
                "transition-[transform,background-color,box-shadow] duration-200 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ink",
                selected ? "-translate-y-0.5 bg-white/95! shadow-[0_12px_32px_rgb(255_61_139/0.22)] ring-2 ring-pink" : "hover:bg-white/75",
              )}
            >
              <span className="text-base leading-tight font-extrabold text-balance">{t.label}</span>
              <span className="text-[0.8125rem] leading-snug font-medium text-ink/75">{t.flavor}</span>
            </button>
          );
        })}
      </div>
    </>
  );
}
