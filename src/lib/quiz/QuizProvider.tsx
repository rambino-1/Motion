"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { EMPTY_ANSWERS, type Answers } from "./types";

/** Email-gate outcome for the current answers. */
export type Unlock = { status: "locked" } | { status: "skipped" } | { status: "unlocked"; token: string | null };
const LOCKED: Unlock = { status: "locked" };

type Ctx = {
  answers: Answers;
  update: (patch: Partial<Answers>) => void;
  reset: () => void;
  /** Id of the saved quiz_results row for the current answers (prevents double writes). */
  savedId: string | null;
  setSavedId: (id: string | null) => void;
  unlock: Unlock;
  setUnlock: (u: Unlock) => void;
  hydrated: boolean;
};

const QuizContext = createContext<Ctx | null>(null);
const KEY = "teo_quiz";

/** Holds answers in memory + sessionStorage, so a language switch or refresh never loses them. */
export function QuizProvider({ children }: { children: React.ReactNode }) {
  const [answers, setAnswers] = useState<Answers>(EMPTY_ANSWERS);
  const [savedId, setSavedId] = useState<string | null>(null);
  const [unlock, setUnlock] = useState<Unlock>(LOCKED);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        setAnswers({ ...EMPTY_ANSWERS, ...parsed.answers });
        setSavedId(parsed.savedId ?? null);
        if (parsed.unlock?.status) setUnlock(parsed.unlock);
      }
    } catch {}
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      sessionStorage.setItem(KEY, JSON.stringify({ answers, savedId, unlock }));
    } catch {}
  }, [answers, savedId, unlock, hydrated]);

  const update = useCallback((patch: Partial<Answers>) => {
    setAnswers((a) => ({ ...a, ...patch }));
    setSavedId(null);
    setUnlock(LOCKED);
  }, []);
  const reset = useCallback(() => {
    setAnswers(EMPTY_ANSWERS);
    setSavedId(null);
    setUnlock(LOCKED);
  }, []);

  const value = useMemo(() => ({ answers, update, reset, savedId, setSavedId, unlock, setUnlock, hydrated }),
    [answers, update, reset, savedId, unlock, hydrated],);
  return <QuizContext.Provider value={value}>{children}</QuizContext.Provider>;
}

export function useQuiz() {
  const ctx = useContext(QuizContext);
  if (!ctx) throw new Error("useQuiz must be used inside QuizProvider");
  return ctx;
}
