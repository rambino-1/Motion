"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AppShell } from "@/components/app/AppShell";
import { Reveal } from "@/components/app/Reveal";
import { ResultView } from "@/components/app/ResultView";
import { useI18n } from "@/i18n/I18nProvider";
import { useQuiz } from "@/lib/quiz/QuizProvider";
import { isComplete } from "@/lib/quiz/types";
import { resolveVibe } from "@/lib/vibe/resolve";
import { track } from "@/lib/analytics";

/** Flow: reveal → full result. No gate (founder decision, 3 Dec 2026). */
export default function ResultPage() {
  const { locale } = useI18n();
  const quiz = useQuiz();
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const tracked = useRef(false);

  const vibe = resolveVibe(quiz.answers);
  const { setRevealed } = quiz;
  const onRevealDone = useCallback(() => setRevealed(true), [setRevealed]);

  useEffect(() => {
    if (!quiz.hydrated) return;
    if (!isComplete(quiz.answers) || !vibe) router.replace("/quiz");
    else setReady(true);
  }, [quiz.hydrated, quiz.answers, vibe, router]);

  useEffect(() => {
    if (ready && quiz.revealed && vibe && !tracked.current) {
      tracked.current = true;
      track("result_view", { vibe, locale, from_friend: Boolean(quiz.social.from), crew: Boolean(quiz.social.crew) });
    }
  }, [ready, quiz.revealed, vibe, locale, quiz.social]);

  if (!ready || !vibe) return <AppShell footer={false}>{null}</AppShell>;
  if (!quiz.revealed)
    return (
      <AppShell footer={false}>
        <Reveal onDone={onRevealDone} />
      </AppShell>
    );
  return <ResultView vibe={vibe} />;
}
