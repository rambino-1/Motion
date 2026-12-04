"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { AppShell } from "@/components/app/AppShell";
import { PlanOptIn } from "@/components/app/PlanOptIn";
import { VibeCard } from "@/components/app/VibeCard";
import { Button } from "@/components/ui";
import { useI18n } from "@/i18n/I18nProvider";
import { useQuiz } from "@/lib/quiz/QuizProvider";
import { isComplete } from "@/lib/quiz/types";
import { absoluteUrl } from "@/lib/site";
import { resolveVibe } from "@/lib/vibe/resolve";
import { comparePath, parseMember } from "@/lib/vibe/links";
import { track } from "@/lib/analytics";

/**
 * Two cards side by side and a playful line for the pair. Archetypes and first names only.
 * `me=a` is added only when the viewer opened this from their own result, so an unnamed
 * "a" reads as "You"; shared links never carry it.
 */
export function Compare({ a: rawA, b: rawB }: { a: string; b: string }) {
  const { m } = useI18n();
  const router = useRouter();
  const quiz = useQuiz();
  const isMine = useSearchParams().get("me") === "a";
  const [copied, setCopied] = useState(false);
  const A = parseMember(rawA);
  const B = parseMember(rawB);

  if (!A || !B)
    return (
      <AppShell>
        <div className="flex flex-col gap-6 pt-10">
          <p className="t-h2">{m.compare.invalid}</p>
          <Button onClick={() => router.push("/")}>{m.compare.yours}</Button>
        </div>
      </AppShell>
    );

  // null = "you": the viewer's own side when opened from their result.
  const aLabel = isMine ? null : (A.name ?? m.compare.friend);
  const bLabel = B.name ?? m.compare.friend;
  const pairLine = (aName: string | null) =>
    A.id === B.id ? m.compare.same : m.compare.line(aName, m.vibes[A.id].pair, bLabel, m.vibes[B.id].pair);
  const line = pairLine(aLabel);
  const own = isComplete(quiz.answers) ? resolveVibe(quiz.answers) : null;
  const offerVibe = own ?? A.id;

  async function share() {
    const url = absoluteUrl(comparePath(A!, B!));
    // Shared text never says "You": the reader isn't the sender.
    const text = m.compare.shareText(pairLine(A!.name ?? m.compare.friend));
    track("share_tap", { method: "compare" });
    try {
      if (navigator.share) {
        await navigator.share({ title: "MyVibe", text, url });
        return;
      }
      await navigator.clipboard.writeText(`${text} ${url}`);
      setCopied(true);
    } catch {}
  }

  return (
    <AppShell>
      <div className="flex flex-col gap-6 pt-6 pb-4">
        <div className="grid grid-cols-2 gap-3">
          <VibeCard id={A.id} size="sm" label={aLabel ?? m.compare.you} />
          <VibeCard id={B.id} size="sm" label={bLabel} />
        </div>
        <p className="t-h2" aria-live="polite">
          {line}
        </p>
        <PlanOptIn
          vibe={offerVibe}
          vibeName={own ? m.vibes[offerVibe].name : ""}
          answers={quiz.answers}
          defaultName={quiz.myName}
        />
        <Button onClick={share}>{copied ? m.result.copied : m.compare.shareCta}</Button>
        <Button variant="secondary" onClick={() => router.push(isMine ? "/result" : "/")}>
          {isMine ? m.common.back : m.compare.yours}
        </Button>
      </div>
    </AppShell>
  );
}
