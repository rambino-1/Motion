"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AppShell } from "@/components/app/AppShell";
import { Reveal } from "@/components/app/Reveal";
import { ResultView, type ResultData } from "@/components/app/ResultView";
import { useI18n } from "@/i18n/I18nProvider";
import { useSession } from "@/lib/session";
import { useQuiz } from "@/lib/quiz/QuizProvider";
import { countryByCode } from "@/lib/quiz/countries";
import type { Answers } from "@/lib/quiz/types";
import { FIXTURES, score, toScoreInput } from "@/lib/scoring";
import { getSupabase } from "@/lib/supabase/client";
import { DEV_TOOLS } from "@/lib/devtools";
import { TIER_IDS, type TierId } from "@/design/tokens";
import { track } from "@/lib/analytics";

type Fx = { rate: number; provider: string; date: string } | null;

async function fetchFx(currency: string): Promise<Fx> {
  try {
    const r = await fetch(`/api/fx?to=${currency}`);
    if (!r.ok) return null;
    return await r.json();
  } catch {
    return null;
  }
}

function ResultInner() {
  const { locale } = useI18n();
  const { user, ready } = useSession();
  const quiz = useQuiz();
  const router = useRouter();
  const params = useSearchParams();
  const fixture = params.get("fixture") as TierId | null;
  const wantLatest = params.get("latest") === "1";

  const [data, setData] = useState<ResultData | null>(null);
  const [revealDone, setRevealDone] = useState(false);
  const started = useRef(false);

  const fixtureAnswers: Answers | null = DEV_TOOLS && fixture && TIER_IDS.includes(fixture) ? FIXTURES[fixture] : null;

  useEffect(() => {
    if (!ready || !quiz.hydrated || started.current) return;
    if (!user && !fixtureAnswers) return router.replace("/signup");
    started.current = true;

    (async () => {
      const supabase = getSupabase();

      // Returning user: restore the latest saved result.
      if (wantLatest && !fixtureAnswers) {
        if (supabase && user) {
          const { data: row } = await supabase
            .from("quiz_results")
            .select("*")
            .eq("user_id", user.id)
            .order("created_at", { ascending: false })
            .limit(1)
            .maybeSingle();
          if (row) {
            setData({
              answers: row.answers as Answers,
              tier: row.tier,
              moneyLeft: Number(row.money_left),
              housingShare: Number(row.housing_share),
              home:
                row.home_currency_code && row.home_currency_amount != null
                  ? { code: row.home_currency_code, amount: Number(row.home_currency_amount), source: row.fx_source ?? "" }
                  : null,
            });
            setRevealDone(true);
            return;
          }
        }
        return router.replace("/quiz");
      }

      const answers = fixtureAnswers ?? quiz.answers;
      const input = toScoreInput(answers);
      if (!input) return router.replace("/quiz");
      const s = score(input);

      const country = countryByCode(answers.homeCountry);
      const fx = country ? await fetchFx(country.currency) : null;
      const home =
        country && fx ? { code: country.currency, amount: Math.round(input.pay * fx.rate), source: `${fx.provider} ${fx.date}` } : null;

      const result: ResultData = { answers, tier: s.tier, moneyLeft: s.moneyLeft, housingShare: s.housingShare, home };
      setData(result);

      // Persist against the user (not in preview mode, not for fixtures, not twice).
      if (supabase && user && !fixtureAnswers && !quiz.savedId) {
        const { data: row } = await supabase
          .from("quiz_results")
          .insert({
            user_id: user.id,
            answers,
            tier: s.tier,
            money_left: s.moneyLeft,
            housing_share: s.housingShare,
            home_currency_amount: home?.amount ?? null,
            home_currency_code: home?.code ?? null,
            fx_source: home?.source ?? null,
            locale,
          })
          .select("id")
          .single();
        if (row) quiz.setSavedId(row.id);
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, quiz.hydrated, user]);

  useEffect(() => {
    if (data && revealDone) track("result_view", { tier: data.tier, locale });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data?.tier, revealDone]);

  const content = useMemo(() => {
    if (!revealDone) return <Reveal onDone={() => setRevealDone(true)} />;
    if (!data) return null;
    return <ResultView data={data} />;
  }, [revealDone, data]);

  if (revealDone && data) return content;
  return <AppShell footer={false}>{content}</AppShell>;
}

export default function ResultPage() {
  return (
    <Suspense fallback={null}>
      <ResultInner />
    </Suspense>
  );
}
