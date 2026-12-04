"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { AppShell } from "@/components/app/AppShell";
import { VibeCard } from "@/components/app/VibeCard";
import { Button } from "@/components/ui";
import { useI18n } from "@/i18n/I18nProvider";
import { useQuiz } from "@/lib/quiz/QuizProvider";
import { isComplete } from "@/lib/quiz/types";
import { ARCHETYPES, VIBE_COLORS } from "@/lib/vibe/archetypes";
import { absoluteUrl } from "@/lib/site";
import { crewPath, MAX_CREW, parseCrew } from "@/lib/vibe/links";
import { resolveVibe } from "@/lib/vibe/resolve";
import { track } from "@/lib/analytics";

/**
 * The crew's mix. The whole crew lives in the link (archetype codes + optional first
 * names); nothing is stored on a server. Each person adds themselves and sends it on.
 */
export function Crew({ raw }: { raw: string }) {
  const { m } = useI18n();
  const router = useRouter();
  const { answers, social, setSocial, myName, reset, hydrated } = useQuiz();
  const [copied, setCopied] = useState(false);
  const members = parseCrew(raw);
  const mine = hydrated && isComplete(answers) ? resolveVibe(answers) : null;
  // Is the viewer looking at the crew they just joined? (compare parsed lists, not raw strings)
  const here = Boolean(social.inCrew && social.crew && JSON.stringify(social.crew) === JSON.stringify(members));

  if (!members.length)
    return (
      <AppShell>
        <div className="flex flex-col gap-6 pt-10">
          <p className="t-h2">{m.crew.empty}</p>
          <Button onClick={() => router.push("/")}>{m.compare.yours}</Button>
        </div>
      </AppShell>
    );

  const counts = ARCHETYPES.map((id) => ({ id, n: members.filter((x) => x.id === id).length }))
    .filter((c) => c.n > 0)
    .sort((a, b) => b.n - a.n);
  const full = members.length >= MAX_CREW;

  async function share() {
    const url = absoluteUrl(crewPath(members));
    track("share_tap", { method: "crew", size: members.length });
    try {
      if (navigator.share) {
        await navigator.share({ title: "MyVibe", text: m.crew.shareText, url });
        return;
      }
      await navigator.clipboard.writeText(`${m.crew.shareText} ${url}`);
      setCopied(true);
    } catch {}
  }

  function join() {
    if (mine) {
      const crew = [...members, { id: mine, name: myName }];
      track("crew_join", { size: crew.length });
      setSocial({ ...social, crew, inCrew: true });
      router.push(crewPath(crew));
      return;
    }
    setSocial({ from: null, crew: members, inCrew: false });
    reset();
    router.push("/quiz");
  }

  return (
    <AppShell>
      <div className="flex flex-col gap-6 pt-6 pb-4">
        <div>
          <h1 className="t-h1 mb-1">{m.crew.title}</h1>
          <p className="t-body text-grey">{m.crew.count(members.length)}</p>
        </div>

        {/* The mix: who's here, by vibe. A mix, not a ranking. */}
        <ul className="flex flex-col gap-2">
          {counts.map(({ id, n }) => (
            <li key={id} className="flex items-center gap-3 rounded-[18px] p-3 ps-4" style={{ background: VIBE_COLORS[id].bg, color: VIBE_COLORS[id].on }}>
              <span className="flex-1">
                <span className="block font-extrabold">{m.vibes[id].name}</span>
                <span className="text-sm opacity-90">
                  {members
                    .filter((x) => x.id === id)
                    .map((x) => x.name ?? m.crew.unnamed)
                    .join(", ")}
                </span>
              </span>
              <span className="text-2xl font-black tabular-nums" dir="ltr">
                {n}
              </span>
            </li>
          ))}
        </ul>

        {here ? (
          <Button onClick={share}>{copied ? m.result.copied : m.crew.shareCta}</Button>
        ) : full ? (
          <p className="t-body font-semibold">{m.crew.full}</p>
        ) : (
          <Button onClick={join}>{mine ? m.result.social.addToCrew : m.crew.join}</Button>
        )}
        {!here && (
          <Button variant="secondary" onClick={share}>
            {copied ? m.result.copied : m.crew.shareCta}
          </Button>
        )}
        {mine && (
          <div className="mt-2">
            <VibeCard id={mine} size="sm" label={m.result.youAre} />
          </div>
        )}
      </div>
    </AppShell>
  );
}
