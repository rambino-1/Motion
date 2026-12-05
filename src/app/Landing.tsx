"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { AppShell } from "@/components/app/AppShell";
import { WrappedCard } from "@/components/app/WrappedCard";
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
/** Card stats for a vibe we only know by id (a sample, or a friend's link): its own Friday and bonus picks. */
function useSampleCard() {
  const { m } = useI18n();
  const w = m.result.wrapped;
  return (id: ArchetypeId, firstName: string | null = null) => {
    const v = m.vibes[id];
    return {
      id,
      name: v.name,
      line: v.line,
      stats: { fridayLabel: w.friday, fridayValue: v.friday.label, bonusLabel: w.bonus, bonusValue: v.bonus.label, firstName, tab: w.tab(v.name) },
    };
  };
}

/** Fan position for each sample card: the middle one in front, the outer two tilted behind it. */
const FAN_POSE = [
  { x: "-4.5rem", rotate: -8, z: 0 },
  { x: "0rem", rotate: 0, z: 2 },
  { x: "4.5rem", rotate: 8, z: 1 },
];
/** Sample cards are the real result card (18rem × 460px) shrunk, so proportions match exactly. */
const FAN_SCALE = 0.64;

export function Landing({ friend = null, crew = null }: { friend?: Member | null; crew?: Member[] | null }) {
  const { m } = useI18n();
  const router = useRouter();
  const { answers, reset, setSocial, hydrated } = useQuiz();
  const sample = useSampleCard();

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
                <div className="mx-auto h-[460px] w-[82%] max-w-[20rem]">
                  <WrappedCard {...sample(friend.id, friend.name)} headingId="friend-vibe" />
                </div>
                <h1 className="t-h1 mt-8 mb-3 !text-[clamp(2.5rem,12vw,3.5rem)]">{m.landing.friendAsk}</h1>
                <p className="t-body mb-6 text-ink/80">{m.landing.subline}</p>
              </>
            ) : (
              <>
                <h1 className="t-h1 mb-4 !text-[clamp(2.75rem,13vw,4rem)]">{m.landing.headline}</h1>
                <p className="t-body mb-8 text-ink/80">{crew ? m.landing.crew(crew.length) : m.landing.subline}</p>
                <div className="relative mx-auto h-[21rem] w-full max-w-[22rem]" aria-hidden="true">
                  {FAN.map((id, i) => (
                    <div
                      key={id}
                      className="absolute top-0 left-1/2 h-[460px] w-[18rem] rounded-[28px] shadow-[0_18px_44px_rgb(17_17_17/0.28)]"
                      style={{
                        transform: `translateX(calc(-50% + ${FAN_POSE[i].x})) rotate(${FAN_POSE[i].rotate}deg) scale(${FAN_SCALE})`,
                        transformOrigin: "50% 0%",
                        zIndex: FAN_POSE[i].z,
                      }}
                    >
                      <WrappedCard {...sample(id)} />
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
