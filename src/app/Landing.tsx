"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { AppShell } from "@/components/app/AppShell";
import { VibeCard } from "@/components/app/VibeCard";
import { Backdrop, Button } from "@/components/ui";
import { useI18n } from "@/i18n/I18nProvider";
import { useQuiz } from "@/lib/quiz/QuizProvider";
import { isComplete } from "@/lib/quiz/types";
import type { ArchetypeId } from "@/lib/vibe/archetypes";
import type { Member } from "@/lib/vibe/links";
import { track } from "@/lib/analytics";

/** A fixed, varied sample for the landing fan (not a ranking, not "most popular"). */
const FAN: ArchetypeId[] = ["sun_seeker", "tastemaker", "anchor"];

/**
 * Landing. Friend variant (from /v/<code>): shows the sender's card first.
 * Crew variant (from /crew "join"): says how many are in the crew.
 */
export function Landing({ friend = null, crew = null }: { friend?: Member | null; crew?: Member[] | null }) {
  const { m } = useI18n();
  const router = useRouter();
  const { answers, reset, setSocial, hydrated } = useQuiz();

  useEffect(() => {
    track("landing_view", { friend: Boolean(friend), crew: Boolean(crew) });
    // The quiz bundle is the next tap. Prefetch it so the first tap isn't waiting on the route.
    router.prefetch("/quiz");
  }, [friend, crew, router]);

  function start() {
    setSocial({ from: friend, crew });
    reset();
    router.push("/quiz");
  }
  function useMine() {
    setSocial({ from: friend, crew });
    router.push("/result");
  }
  const hasResult = hydrated && isComplete(answers) && (friend || crew);

  return (
    <div className="relative overflow-hidden">
      <Backdrop />
      <div className="relative">
        <AppShell>
          <section className="flex flex-1 flex-col pt-8">
            {friend ? (
              <>
                <p className="t-h2 mb-4">{m.landing.friend(friend.name, m.vibes[friend.id].name)}</p>
                <VibeCard id={friend.id} size="md" label={friend.name ?? undefined} headingId="friend-vibe" />
                <h1 className="t-h1 mt-8 mb-3 !text-[clamp(2.5rem,12vw,3.5rem)]">{m.landing.friendAsk}</h1>
                <p className="t-body mb-6 text-ink/80">{m.landing.subline}</p>
              </>
            ) : (
              <>
                <h1 className="t-h1 mb-4 !text-[clamp(2.75rem,13vw,4rem)]">{m.landing.headline}</h1>
                <p className="t-body mb-8 text-ink/80">{crew ? m.landing.crew(crew.length) : m.landing.subline}</p>
                <div className="relative mx-auto h-[19rem] w-full max-w-[22rem]" aria-hidden="true">
                  {FAN.map((id, i) => (
                    <div
                      key={id}
                      className="absolute inset-x-2 top-0"
                      style={{ transform: `translateY(${i * 4.65}rem) rotate(${(i - 1) * 2.5}deg)`, zIndex: i }}
                    >
                      <VibeCard id={id} size="sm" className="shadow-[0_10px_30px_rgb(17_17_17/0.12)]" />
                    </div>
                  ))}
                </div>
              </>
            )}
            <div className="mt-auto flex flex-col items-center gap-3 pt-8 pb-2">
              <Button onClick={start}>{m.common.start}</Button>
              {hasResult && (
                <Button variant="ghost" fullWidth={false} className="min-h-12 px-4 text-base underline" onClick={useMine}>
                  {friend ? m.result.social.compareWith(friend.name) : m.result.social.addToCrew}
                </Button>
              )}
            </div>
          </section>
        </AppShell>
      </div>
    </div>
  );
}
