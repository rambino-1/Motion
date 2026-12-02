"use client";

import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AppShell } from "@/components/app/AppShell";
import { Reveal } from "@/components/app/Reveal";
import { EmailGate, type GateInput } from "@/components/app/EmailGate";
import { ResultView, type ResultData } from "@/components/app/ResultView";
import { useI18n } from "@/i18n/I18nProvider";
import { useQuiz } from "@/lib/quiz/QuizProvider";
import { countryByCode } from "@/lib/quiz/countries";
import type { Answers } from "@/lib/quiz/types";
import { FIXTURES, score, toScoreInput } from "@/lib/scoring";
import { DEV_TOOLS } from "@/lib/devtools";
import { TIER_IDS, type TierId } from "@/design/tokens";
import { track } from "@/lib/analytics";
import { guideForTier } from "@/lib/guides";

type Fx = { rate: number; provider: string; date: string } | null;

async function fetchFx(currency: string): Promise<Fx> {
  try {
    const r = await fetch(`/api/fx?to=${currency}`);
    return r.ok ? await r.json() : null;
  } catch {
    return null;
  }
}

/** Flow: reveal → email gate → full result (unblur) | skip → tier only. */
function ResultInner() {
  const { locale, m } = useI18n();
  const quiz = useQuiz();
  const router = useRouter();
  const params = useSearchParams();
  const fixture = params.get("fixture") as TierId | null;
  const fixtureAnswers: Answers | null = DEV_TOOLS && fixture && TIER_IDS.includes(fixture) ? FIXTURES[fixture] : null;

  const [data, setData] = useState<ResultData | null>(null);
  // Already past the gate (e.g. refresh)? Skip the reveal.
  const [revealDone, setRevealDone] = useState(false);
  const [justUnlocked, setJustUnlocked] = useState(false);
  const started = useRef(false);

  // Fixtures keep their own local gate state so they never touch the real quiz.
  const [fixtureUnlock, setFixtureUnlock] = useState<typeof quiz.unlock>({ status: "locked" });
  const unlock = fixtureAnswers ? fixtureUnlock : quiz.unlock;
  const setUnlock = fixtureAnswers ? setFixtureUnlock : quiz.setUnlock;

  useEffect(() => {
    if (!quiz.hydrated || started.current) return;
    started.current = true;
    if (!fixtureAnswers && quiz.unlock.status !== "locked") setRevealDone(true);

    (async () => {
      const answers = fixtureAnswers ?? quiz.answers;
      const input = toScoreInput(answers);
      if (!input) return router.replace("/quiz");
      const s = score(input);
      const country = countryByCode(answers.homeCountry);
      const fx = country && input.pay !== null ? await fetchFx(country.currency) : null;
      const home =
        country && fx && input.pay !== null
          ? { code: country.currency, amount: Math.round(input.pay * fx.rate), source: `${fx.provider} ${fx.date}` }
          : null;
      setData({ answers, tier: s.tier, moneyLeft: s.moneyLeft, housingShare: s.housingShare, home });
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [quiz.hydrated]);

  const view = !revealDone || !data ? "reveal" : unlock.status === "locked" ? "gate" : unlock.status;

  useEffect(() => {
    if (view === "unlocked" || view === "skipped") track("result_view", { tier: data!.tier, locale, unlocked: view === "unlocked" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [view]);

  const submit = useCallback(
    async (g: GateInput) => {
      if (!data) return false;
      if (fixtureAnswers) {
        setJustUnlocked(true);
        setUnlock({ status: "unlocked", token: null });
        return true;
      }
      try {
        const r = await fetch("/api/unlock", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ ...g, consentResult: true, locale, answers: data.answers, home: data.home }),
        });
        if (!r.ok) return false;
        const body = (await r.json()) as { token: string | null };
        setJustUnlocked(true);
        setUnlock({ status: "unlocked", token: body.token });
        window.scrollTo({ top: 0 });
        return true;
      } catch {
        return false;
      }
    },
    [data, fixtureAnswers, locale, setUnlock],
  );

  if (view === "reveal") return <AppShell footer={false}>{<Reveal onDone={() => setRevealDone(true)} />}</AppShell>;

  if (view === "gate")
    return (
      <AppShell footer={false}>
        <EmailGate tier={data!.tier} sub={m.gate.sub(guideForTier(data!.tier).name[locale])} onSubmit={submit} onSkip={() => setUnlock({ status: "skipped" })} />
      </AppShell>
    );

  return (
    <ResultView
      data={data!}
      mode={view === "unlocked" ? "full" : "limited"}
      guide={view === "unlocked" ? guideForTier(data!.tier) : undefined}
      animate={justUnlocked}
      manageToken={unlock.status === "unlocked" ? unlock.token : null}
      onUnlock={() => {
        setUnlock({ status: "locked" });
        window.scrollTo({ top: 0 });
      }}
    />
  );
}

export default function ResultPage() {
  return (
    <Suspense fallback={null}>
      <ResultInner />
    </Suspense>
  );
}
