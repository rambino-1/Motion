"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { AppShell } from "@/components/app/AppShell";
import { AmountField, AnswerRows, Backdrop, Button, Chip, ProgressBar } from "@/components/ui";
import { cx } from "@/components/ui/cx";
import { useI18n } from "@/i18n/I18nProvider";
import { useQuiz } from "@/lib/quiz/QuizProvider";
import { COUNTRIES } from "@/lib/quiz/countries";
import {
  DEPENDENTS,
  HOUSING_CHIPS,
  SEND_SAVE,
  SPEND,
  WORK_STATUS,
  requiredCount,
  stepsFor,
  type StepId,
} from "@/lib/quiz/types";
import { track } from "@/lib/analytics";

const AUTO_ADVANCE_MS = 250; // research: show the selected state briefly, then move on

export default function QuizPage() {
  const { m, locale } = useI18n();
  const { answers, update, hydrated } = useQuiz();
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const [error, setError] = useState<string>();
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  // "Not working right now" removes the income question from this person's path.
  const steps = stepsFor(answers);
  const step: StepId = steps[Math.min(index, steps.length - 1)];
  const q = m.quiz;

  // No account needed: the email gate comes after the reveal (founder override, 2 Dec 2026).
  useEffect(() => {
    track("quiz_start", { locale });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => () => clearTimeout(timer.current), []);
  // "Add your home country" from the result screen jumps straight to that question.
  useEffect(() => {
    if (hydrated && new URLSearchParams(window.location.search).get("step") === "home") setIndex(stepsFor(answers).indexOf("home"));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated]);

  function next() {
    setError(undefined);
    track("question_complete", { question_id: step });
    if (index < steps.length - 1) setIndex(index + 1);
    else router.push("/result");
  }
  function back() {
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

  const onHome = step === "home";
  const required = requiredCount(steps);
  const label = q.progress(index + 1, steps.length);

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
            <div className="flex-1">
              <ProgressBar step={onHome ? required : index + 1} total={required} label={label} />
            </div>
          </div>
          <p className="t-small mb-6 font-semibold text-grey" aria-live="polite">
            {label}
          </p>

          <section key={step} className="teo-enter flex flex-1 flex-col">
            {step === "work" && <WorkStatusPills value={answers.workStatus} onPick={(v) => pickAndAdvance({ workStatus: v, ...(v === "not_working" ? { pay: null } : {}) })} />}

            {step === "pay" && (
              <Numeric
                prompt={answers.workStatus === "self_employed" ? q.pay.promptSelf : q.pay.prompt}
                hint={q.pay.hint}
                value={answers.pay}
                onChange={(v) => update({ pay: v })}
                error={error}
                onSubmit={() => (answers.pay && answers.pay > 0 ? next() : setError(q.pay.error))}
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
                  (answers.housingCost ?? 0) > 0 || answers.housingChips.includes("company_provides") ? next() : setError(q.housing.error)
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
                  options={DEPENDENTS.map((d) => ({ value: d, label: q.dependents.options[d], emoji: EMOJI[d] }))}
                />
              </>
            )}

            {step === "sendSave" && (
              <>
                <h1 className="t-h1 mb-6">{q.sendSave.prompt}</h1>
                <AnswerRows
                  label={q.sendSave.prompt}
                  value={answers.sendSave}
                  onChange={(v) => pickAndAdvance({ sendSave: v as (typeof SEND_SAVE)[number] })}
                  options={SEND_SAVE.map((s, i) => ({ value: s, label: q.sendSave.options[s], emoji: ["🪙", "💰", "💸", "🏦"][i] }))}
                />
              </>
            )}

            {step === "spend" && (
              <>
                <h1 className="t-h1 mb-6">{q.spend.prompt}</h1>
                <div role="radiogroup" aria-label={q.spend.prompt} className="grid grid-cols-2 gap-3">
                  {SPEND.map((s) => {
                    const selected = answers.biggestSpend === s;
                    return (
                      <button
                        key={s}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => pickAndAdvance({ biggestSpend: s })}
                        className={cx(
                          "glass flex min-h-24 flex-col items-start justify-between rounded-[20px] p-4 text-start text-lg font-semibold",
                          "transition-[transform,background-color,box-shadow] duration-200 focus-visible:outline-3 focus-visible:outline-ink",
                          selected ? "-translate-y-0.5 bg-white/95! shadow-[0_12px_32px_rgb(255_61_139/0.22)] ring-2 ring-pink" : "hover:bg-white/75",
                        )}
                      >
                        <span aria-hidden="true" className="text-2xl">
                          {EMOJI[s]}
                        </span>
                        {q.spend.options[s]}
                      </button>
                    );
                  })}
                </div>
              </>
            )}

            {step === "home" && <HomeCountry onDone={next} />}
          </section>
        </AppShell>
      </div>
    </div>
  );
}

const EMOJI: Record<string, string> = {
  just_me: "🙋",
  partner: "🧑‍🤝‍🧑",
  kids: "🧒",
  family_home: "🏠",
  rent: "🔑",
  school: "🎒",
  car: "🚗",
  going_out: "🍽️",
  family: "👨‍👩‍👧",
  shopping: "🛍️",
};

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

function HomeCountry({ onDone }: { onDone: () => void }) {
  const { m, locale } = useI18n();
  const { answers, update } = useQuiz();
  const [query, setQuery] = useState("");
  const list = useMemo(() => {
    const qn = query.trim().toLowerCase();
    return COUNTRIES.filter((c) => !qn || c.en.toLowerCase().includes(qn) || c.ar.includes(query.trim())).sort((a, b) =>
      a[locale].localeCompare(b[locale], locale),
    );
  }, [query, locale]);

  return (
    <div className="flex flex-1 flex-col">
      <h1 className="t-h1 mb-6">{m.quiz.home.prompt}</h1>
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={m.quiz.home.search}
        aria-label={m.quiz.home.search}
        className="glass mb-3 min-h-14 w-full rounded-[18px] px-5 text-lg outline-none focus:ring-2 focus:ring-pink"
      />
      <div role="radiogroup" aria-label={m.quiz.home.prompt} className="flex max-h-[42dvh] flex-col gap-2 overflow-y-auto pb-2">
        {list.map((c) => {
          const selected = answers.homeCountry === c.code;
          return (
            <button
              key={c.code}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => update({ homeCountry: c.code })}
              className={cx(
                "glass flex min-h-14 shrink-0 items-center justify-between rounded-[16px] px-5 text-start font-semibold",
                "focus-visible:outline-3 focus-visible:outline-ink",
                selected ? "bg-white/95! ring-2 ring-pink" : "hover:bg-white/75",
              )}
            >
              <span>{c[locale]}</span>
              <span className="t-small font-mono text-grey" dir="ltr">
                {c.currency}
              </span>
            </button>
          );
        })}
      </div>
      <div className="mt-auto flex flex-col items-center gap-2 pt-6 pb-6">
        <Button onClick={onDone} disabled={!answers.homeCountry}>
          {m.quiz.home.cta}
        </Button>
        <Button
          variant="ghost"
          fullWidth={false}
          className="min-h-12 px-4 text-base"
          onClick={() => {
            update({ homeCountry: null });
            track("home_country_skip");
            onDone();
          }}
        >
          {m.quiz.home.skip}
        </Button>
      </div>
    </div>
  );
}

/** Question 1: three pill options, single choice, auto-advance. */
function WorkStatusPills({
  value,
  onPick,
}: {
  value: (typeof WORK_STATUS)[number] | null;
  onPick: (v: (typeof WORK_STATUS)[number]) => void;
}) {
  const { m } = useI18n();
  return (
    <>
      <h1 className="t-h1 mb-6">{m.quiz.work.prompt}</h1>
      <div role="radiogroup" aria-label={m.quiz.work.prompt} className="flex flex-col gap-3">
        {WORK_STATUS.map((w) => {
          const selected = value === w;
          return (
            <button
              key={w}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onPick(w)}
              className={cx(
                "glass flex min-h-16 w-full items-center justify-center rounded-full px-6 text-lg font-semibold",
                "transition-[transform,background-color,box-shadow] duration-200 focus-visible:outline-3 focus-visible:outline-ink",
                selected ? "-translate-y-0.5 bg-pink! text-ink shadow-[0_12px_32px_rgb(255_61_139/0.3)]" : "hover:bg-white/75",
              )}
            >
              {m.quiz.work.options[w]}
            </button>
          );
        })}
      </div>
    </>
  );
}
