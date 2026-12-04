"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { EMPTY_ANSWERS, type Answers } from "./types";
import type { Member } from "@/lib/vibe/links";

/** Where this visitor came from: a friend's link or a crew link. Archetype + optional first name only. */
export type Social = { from: Member | null; crew: Member[] | null; /** This visitor already added themselves to `crew`. */ inCrew?: boolean };
const NO_SOCIAL: Social = { from: null, crew: null, inCrew: false };

type Ctx = {
  answers: Answers;
  update: (patch: Partial<Answers>) => void;
  reset: () => void;
  /** The reveal has played for the current answers (refresh skips it). */
  revealed: boolean;
  setRevealed: (v: boolean) => void;
  social: Social;
  setSocial: (s: Social) => void;
  /** Optional first name the user chose to put on their own links. */
  myName: string | null;
  setMyName: (n: string | null) => void;
  hydrated: boolean;
};

const QuizContext = createContext<Ctx | null>(null);
const KEY = "myvibe_quiz";

/**
 * Holds answers in memory + sessionStorage (this tab only), so a language switch or
 * refresh never loses them. Nothing here is sent anywhere unless the user opts in to a plan.
 */
export function QuizProvider({ children }: { children: React.ReactNode }) {
  const [answers, setAnswers] = useState<Answers>(EMPTY_ANSWERS);
  const [revealed, setRevealed] = useState(false);
  const [social, setSocial] = useState<Social>(NO_SOCIAL);
  const [myName, setMyName] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(KEY);
      if (raw) {
        const p = JSON.parse(raw);
        setAnswers({ ...EMPTY_ANSWERS, ...p.answers });
        setRevealed(Boolean(p.revealed));
        setSocial({ ...NO_SOCIAL, ...p.social });
        setMyName(typeof p.myName === "string" ? p.myName : null);
      }
    } catch {}
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      sessionStorage.setItem(KEY, JSON.stringify({ answers, revealed, social, myName }));
    } catch {}
  }, [answers, revealed, social, myName, hydrated]);

  const update = useCallback((patch: Partial<Answers>) => {
    setAnswers((a) => ({ ...a, ...patch }));
    setRevealed(false);
  }, []);
  const reset = useCallback(() => {
    setAnswers(EMPTY_ANSWERS);
    setRevealed(false);
  }, []);

  const value = useMemo(
    () => ({ answers, update, reset, revealed, setRevealed, social, setSocial, myName, setMyName, hydrated }),
    [answers, update, reset, revealed, social, myName, hydrated],
  );
  return <QuizContext.Provider value={value}>{children}</QuizContext.Provider>;
}

export function useQuiz() {
  const ctx = useContext(QuizContext);
  if (!ctx) throw new Error("useQuiz must be used inside QuizProvider");
  return ctx;
}
