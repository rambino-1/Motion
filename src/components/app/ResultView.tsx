"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AppShell } from "@/components/app/AppShell";
import { VibeCard } from "@/components/app/VibeCard";
import { PrivatePanel } from "@/components/app/PrivatePanel";
import { WaysIn } from "@/components/app/WaysIn";
import { PlanOptIn } from "@/components/app/PlanOptIn";
import { Button, TextField } from "@/components/ui";
import { useI18n } from "@/i18n/I18nProvider";
import { useQuiz } from "@/lib/quiz/QuizProvider";
import { ARCHETYPES, OFFERS, type ArchetypeId } from "@/lib/vibe/archetypes";
import { cleanName, comparePath, crewPath, friendPath, MAX_CREW, type Member } from "@/lib/vibe/links";
import { downloadBlob, renderCard, type CardFormat } from "@/lib/vibe/shareImage";
import { absoluteUrl } from "@/lib/site";
import { track } from "@/lib/analytics";

/**
 * Result screen, in the order set by CLAUDE.md rule 6:
 * card + Share → private panel → ways in → compare / crew → plan opt-in → ads.
 */
export function ResultView({ vibe }: { vibe: ArchetypeId }) {
  const { m, locale, dir } = useI18n();
  const { answers, reset, social, setSocial, myName, setMyName } = useQuiz();
  const router = useRouter();
  const v = m.vibes[vibe];
  const [nameDraft, setNameDraft] = useState(myName ?? "");
  const [copied, setCopied] = useState(false);
  const [tiktokNote, setTiktokNote] = useState(false);
  const [picking, setPicking] = useState(false);
  const [friendDraft, setFriendDraft] = useState("");
  // Pre-render the Story image so Share can hand it to the share sheet straight from the tap.
  const story = useRef<{ key: string; blob: Blob } | null>(null);
  const cardKey = `${vibe}-${locale}`;

  const me = { id: vibe, name: myName };
  const link = () => absoluteUrl(friendPath(vibe, myName));
  const cardText = { label: m.result.yourVibe, name: v.name, line: v.line, places: v.places };

  useEffect(() => {
    let live = true;
    renderCard(vibe, cardText, "story", dir === "rtl")
      .then((blob) => {
        if (live) story.current = { key: cardKey, blob };
      })
      .catch(() => {});
    return () => {
      live = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cardKey]);

  async function share() {
    const text = m.result.shareText(v.name);
    const url = link();
    const blob = story.current?.key === cardKey ? story.current.blob : null;
    const file = blob ? new File([blob], `myvibe-${vibe}.png`, { type: "image/png" }) : null;
    try {
      if (file && navigator.canShare?.({ files: [file] })) {
        track("share_tap", { method: "web_share_image", vibe });
        await navigator.share({ files: [file], text: `${text} ${url}` });
        return;
      }
      if (navigator.share) {
        track("share_tap", { method: "web_share", vibe });
        await navigator.share({ title: "MyVibe", text, url });
        return;
      }
    } catch (e) {
      if ((e as Error)?.name === "AbortError") return;
    }
    whatsapp();
  }

  function whatsapp() {
    track("share_tap", { method: "whatsapp", vibe });
    window.open(`https://wa.me/?text=${encodeURIComponent(`${m.result.shareText(v.name)} ${link()}`)}`, "_blank", "noopener");
  }

  /**
   * TikTok has no web upload from this page, and the 6–8s name-reveal clip
   * isn't designed yet. This hands over the 1080×1920 still (the TikTok frame)
   * via the share sheet, or saves it with an honest note.
   */
  async function tiktok() {
    track("share_tap", { method: "tiktok", vibe });
    setTiktokNote(false);
    const blob = story.current?.key === cardKey ? story.current.blob : await renderCard(vibe, cardText, "story", dir === "rtl");
    const file = new File([blob], `myvibe-${vibe}-story.png`, { type: "image/png" });
    const text = `${m.result.shareText(v.name)} ${link()}`;
    try {
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file], text, title: "MyVibe" });
        return;
      }
    } catch (e) {
      if ((e as Error)?.name === "AbortError") return;
    }
    downloadBlob(blob, `myvibe-${vibe}-story-${locale}.png`);
    setTiktokNote(true);
  }

  function openCompare(friend: Member) {
    track("compare_tap", { vibe });
    router.push(comparePath(me, friend) + "&me=a");
  }

  async function save(format: CardFormat) {
    track("save_image", { format, vibe });
    const blob = await renderCard(vibe, cardText, format, dir === "rtl");
    downloadBlob(blob, `myvibe-${vibe}-${format}-${locale}.png`);
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(link());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  }

  const crewFull = (social.crew?.length ?? 0) >= MAX_CREW;

  return (
    <AppShell footer={false} fullHeight={false}>
      <div className="flex flex-col gap-8 pt-6 pb-4">
        {/* 1. The card, then Share as the main button. */}
        <section className="flex flex-col gap-4">
          <VibeCard id={vibe} label={m.result.youAre} headingId="vibe-name" pop />
          <Button onClick={share}>
            {m.result.shareCta}
            <svg viewBox="0 0 20 20" className="size-5" aria-hidden="true">
              <path d="M10 13V3m0 0L6 7m4-4 4 4M4 11v5h12v-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Button>
          <div className="grid grid-cols-2 gap-2">
            <Button variant="secondary" className="min-h-12 px-3 text-[0.9375rem]" onClick={() => save("story")}>
              {m.result.saveStory}
            </Button>
            <Button variant="secondary" className="min-h-12 px-3 text-[0.9375rem]" onClick={() => save("portrait")}>
              {m.result.saveSquare}
            </Button>
            <Button variant="secondary" className="min-h-12 px-3 text-[0.9375rem]" onClick={whatsapp}>
              {m.result.whatsapp}
            </Button>
            <Button variant="secondary" className="min-h-12 px-3 text-[0.9375rem]" onClick={copy} aria-live="polite">
              {copied ? m.result.copied : m.result.copyLink}
            </Button>
          </div>
          <Button variant="secondary" onClick={tiktok}>
            {m.result.tiktok}
          </Button>
          {tiktokNote && (
            <p className="t-small text-grey" role="status">
              {m.result.tiktokSaved}
            </p>
          )}
          <TextField
            label={m.result.nameLabel}
            hint={m.result.nameHint}
            value={nameDraft}
            maxLength={20}
            autoComplete="given-name"
            onChange={(e) => setNameDraft(e.target.value)}
            onBlur={() => setMyName(cleanName(nameDraft))}
          />
        </section>

        {/* 2. Private reality check. */}
        <PrivatePanel answers={answers} />

        {/* 3. Ways in, from free to treat. */}
        <WaysIn vibe={vibe} />

        {/* 4. Compare and crew: only archetype ids and first names travel. */}
        <section aria-labelledby="social-title" className="flex flex-col gap-3">
          <h2 id="social-title" className="t-h2">
            {m.result.social.title}
          </h2>
          {social.from ? (
            <Button onClick={() => openCompare(social.from!)}>{m.result.social.compareWith(social.from.name)}</Button>
          ) : (
            <Button variant={picking ? "secondary" : "primary"} aria-expanded={picking} onClick={() => setPicking((p) => !p)}>
              {m.result.social.compareFriend}
            </Button>
          )}
          {picking && !social.from && (
            <div className="flex flex-col gap-3 rounded-[20px] bg-soft p-4">
              <p className="font-bold">{m.result.social.pickFriend}</p>
              <TextField
                label={m.result.social.friendName}
                value={friendDraft}
                maxLength={20}
                autoComplete="off"
                onChange={(e) => setFriendDraft(e.target.value)}
              />
              <div role="list" className="grid grid-cols-2 gap-2">
                {ARCHETYPES.map((id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => openCompare({ id, name: cleanName(friendDraft) })}
                    className="min-h-12 rounded-[16px] bg-white px-3 text-start text-sm font-bold focus-visible:outline-3 focus-visible:outline-ink"
                  >
                    {m.vibes[id].name}
                  </button>
                ))}
              </div>
            </div>
          )}
          {social.crew && social.inCrew ? (
            <Button variant="secondary" onClick={() => router.push(crewPath(social.crew!))}>
              {m.crew.title}
            </Button>
          ) : social.crew && !crewFull ? (
            <Button
              variant="secondary"
              onClick={() => {
                const crew = [...social.crew!, me];
                track("crew_join", { size: crew.length });
                setSocial({ ...social, crew, inCrew: true });
                router.push(crewPath(crew));
              }}
            >
              {m.result.social.addToCrew}
            </Button>
          ) : !social.crew ? (
            <Button
              variant="secondary"
              onClick={() => {
                track("crew_create");
                setSocial({ ...social, crew: [me], inCrew: true });
                router.push(crewPath([me]));
              }}
            >
              {m.result.social.makeCrew}
            </Button>
          ) : null}
          <p className="t-small text-grey">{m.result.social.crewHint}</p>
        </section>

        {/* 5. Optional plan. */}
        <PlanOptIn vibe={vibe} answers={answers} defaultName={myName} />

        {/* 6. Partner offers: labelled Ad, collapsed, last. Hidden while there are none. */}
        <Offers vibe={vibe} />

        <div className="flex flex-col items-center gap-2">
          <Button
            variant="ghost"
            fullWidth={false}
            className="min-h-12 px-4 text-base"
            onClick={() => {
              reset();
              router.push("/quiz");
            }}
          >
            {m.result.retake}
          </Button>
        </div>

        <p className="t-small rounded-[18px] bg-soft p-4 text-grey">{m.result.disclaimer}</p>

        <footer className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 pb-4 text-sm text-grey">
          <Link href="/privacy" className="underline-offset-4 hover:underline" onClick={() => track("privacy_view")}>
            {m.common.privacy}
          </Link>
        </footer>
      </div>
    </AppShell>
  );
}

function Offers({ vibe }: { vibe: ArchetypeId }) {
  const { m, locale } = useI18n();
  const offers = OFFERS.filter((o) => o.archetypes.includes(vibe));
  if (!offers.length) return null;
  return (
    <details className="group rounded-[20px] border border-ink/10 bg-white" onToggle={(e) => e.currentTarget.open && track("offer_expand", { vibe })}>
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between px-5 font-bold">
        {m.offers.heading}
        <span aria-hidden="true" className="transition-transform group-open:rotate-180">
          ▾
        </span>
      </summary>
      <ul className="flex flex-col gap-2 px-5 pb-5">
        {offers.map((o) => (
          <li key={o.id}>
            <a href={o.url} target="_blank" rel="sponsored noopener noreferrer" className="flex items-center gap-3 rounded-[16px] bg-soft p-4">
              <span className="rounded-md bg-ink px-1.5 py-0.5 text-xs font-bold text-white">{m.offers.ad}</span>
              <span className="font-semibold">{o.title[locale]}</span>
              <span className="ms-auto text-sm text-grey" dir="ltr">
                {o.partner}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
