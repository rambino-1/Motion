"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AppShell } from "@/components/app/AppShell";
import { CardCarousel, type Slide } from "@/components/app/CardCarousel";
import { PrivatePanel } from "@/components/app/PrivatePanel";
import { WaysIn } from "@/components/app/WaysIn";
import { PlanOptIn } from "@/components/app/PlanOptIn";
import { Button, TextField } from "@/components/ui";
import { useI18n } from "@/i18n/I18nProvider";
import { useQuiz } from "@/lib/quiz/QuizProvider";
import { ARCHETYPES, OFFERS, type ArchetypeId } from "@/lib/vibe/archetypes";
import { cleanName, comparePath, crewPath, friendPath, MAX_CREW, type Member } from "@/lib/vibe/links";
import { downloadBlob, renderCard, type CardFormat } from "@/lib/vibe/shareImage";
import { INSTAGRAM_STORIES_URL, isMobileUa, shareCaption, whatsappOpenUrl, whatsappWebUrl } from "@/lib/vibe/shareTargets";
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
  const [storyNote, setStoryNote] = useState(false);
  const [picking, setPicking] = useState(false);
  const [friendDraft, setFriendDraft] = useState("");
  // Pre-render both cards so a tap can hand the file to the share sheet immediately.
  const cards = useRef<{ key: string; story?: Blob; portrait?: Blob }>({ key: "" });

  const me = { id: vibe, name: myName };
  const link = () => absoluteUrl(friendPath(vibe, myName));
  const w = m.result.wrapped;
  const fridayId = answers.friday ?? vibe;
  const bonusId = answers.bonus ?? vibe;
  const cardText = {
    label: w.kicker,
    name: v.name,
    line: v.line,
    places: v.places,
    fridayLabel: w.friday,
    fridayValue: m.vibes[fridayId].friday.label,
    bonusLabel: w.bonus,
    bonusValue: m.vibes[bonusId].bonus.label,
    firstName: myName,
    tab: w.tab(v.name),
  };
  const cardKey = `${vibe}-${locale}-${fridayId}-${bonusId}-${myName ?? ""}`;

  useEffect(() => {
    let live = true;
    const rtl = dir === "rtl";
    Promise.all([renderCard(vibe, cardText, "story", rtl), renderCard(vibe, cardText, "portrait", rtl)])
      .then(([story, portrait]) => {
        if (live) cards.current = { key: cardKey, story, portrait };
      })
      .catch(() => {});
    return () => {
      live = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cardKey]);

  async function storyFile() {
    const blob = cards.current.key === cardKey && cards.current.story ? cards.current.story : await renderCard(vibe, cardText, "story", dir === "rtl");
    return new File([blob], `myvibe-${vibe}-story.png`, { type: "image/png" });
  }

  async function portraitFile() {
    const blob =
      cards.current.key === cardKey && cards.current.portrait ? cards.current.portrait : await renderCard(vibe, cardText, "portrait", dir === "rtl");
    return new File([blob], `myvibe-${vibe}-portrait.png`, { type: "image/png" });
  }

  function caption() {
    return shareCaption(m.result.shareText(v.name), link());
  }

  async function share() {
    const text = m.result.shareText(v.name);
    const url = link();
    const file = await storyFile().catch(() => null);
    try {
      if (file && navigator.canShare?.({ files: [file] })) {
        track("share_tap", { method: "web_share_image", vibe });
        await navigator.share({ files: [file], text: shareCaption(text, url) });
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
    openWhatsApp(shareCaption(text, url));
  }

  /**
   * Story image via the system share sheet (Instagram Stories is on that sheet
   * when the app is installed). If the browser cannot share a file, save the
   * 1080×1920 card and open Instagram. That URL does not attach the image.
   */
  async function shareToStory() {
    track("share_tap", { method: "instagram_story", vibe });
    setStoryNote(false);
    const file = await storyFile();
    try {
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file], text: caption(), title: "MyVibe" });
        return;
      }
    } catch (e) {
      if ((e as Error)?.name === "AbortError") return;
    }
    downloadBlob(file, `myvibe-${vibe}-story-${locale}.png`);
    if (isMobileUa(navigator.userAgent)) window.location.href = INSTAGRAM_STORIES_URL;
    setStoryNote(true);
  }

  function openWhatsApp(text: string) {
    const mobile = isMobileUa(navigator.userAgent);
    if (!mobile) {
      window.open(whatsappWebUrl(text), "_blank", "noopener");
      return;
    }
    window.location.href = whatsappOpenUrl(text, true);
    window.setTimeout(() => {
      if (!document.hidden) window.location.href = whatsappWebUrl(text);
    }, 900);
  }

  /**
   * Where the browser can share a file, the 4:5 card goes out with the message
   * (WhatsApp is on the sheet). Otherwise one tap opens WhatsApp with the text
   * and the friend link. wa.me cannot carry an image.
   */
  async function whatsapp() {
    track("share_tap", { method: "whatsapp", vibe });
    const text = caption();
    const file = await portraitFile().catch(() => null);
    if (file && navigator.canShare?.({ files: [file] })) {
      try {
        await navigator.share({ files: [file], text, title: "MyVibe" });
        return;
      } catch (e) {
        if ((e as Error)?.name === "AbortError") return;
      }
    }
    openWhatsApp(text);
  }

  /**
   * TikTok has no web upload from this page, and the 6–8s name-reveal clip
   * isn't designed yet. This hands over the 1080×1920 still (the TikTok frame)
   * via the share sheet, or saves it with an honest note.
   */
  async function tiktok() {
    track("share_tap", { method: "tiktok", vibe });
    setTiktokNote(false);
    const file = await storyFile();
    const text = caption();
    try {
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file], text, title: "MyVibe" });
        return;
      }
    } catch (e) {
      if ((e as Error)?.name === "AbortError") return;
    }
    downloadBlob(file, `myvibe-${vibe}-story-${locale}.png`);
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
  const slides: Slide[] = [
    { kind: "vibe", id: vibe, name: v.name, line: v.line, stats: { fridayLabel: w.friday, fridayValue: cardText.fridayValue, bonusLabel: w.bonus, bonusValue: cardText.bonusValue, firstName: myName, tab: cardText.tab } },
    { kind: "friday", id: vibe, kicker: w.yourFriday, title: cardText.fridayValue, body: m.vibes[fridayId].friday.flavor },
    {
      kind: "compare",
      id: vibe,
      title: w.compareTitle,
      body: w.compareBody,
      cta: w.compareCta,
      onClick: () => {
        setPicking(true);
        document.getElementById("social-title")?.scrollIntoView({ behavior: "smooth", block: "start" });
      },
    },
  ];

  return (
    <AppShell footer={false} fullHeight={false}>
      <div className="flex flex-col gap-8 pt-6 pb-4">
        {/* 1. The card, then Share as the main button. */}
        <section className="flex flex-col gap-4">
          <CardCarousel slides={slides} label={v.name} />
          <PlanOptIn vibe={vibe} vibeName={v.name} answers={answers} defaultName={myName} />
          <Button onClick={share}>
            {m.result.shareCta}
            <svg viewBox="0 0 20 20" className="size-5" aria-hidden="true">
              <path d="M10 13V3m0 0L6 7m4-4 4 4M4 11v5h12v-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Button>
          <Button variant="secondary" onClick={shareToStory}>
            {m.result.shareStory}
          </Button>
          {storyNote && (
            <p className="t-small text-grey" role="status">
              {m.result.storySaved}
            </p>
          )}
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

        {/* 2. Private reality check. The plan is offered again at the end of it. */}
        <PrivatePanel answers={answers} vibe={vibe} vibeName={v.name} defaultName={myName} />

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

        {/* Partner offers: labelled Ad, collapsed, last. Hidden while there are none. */}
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
