"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { EMPTY_ANSWERS, type Answers } from "./types";

type Ctx = {
  answers: Answers;
  update: (patch: Partial<Answers>) => void;
  reset: () => void;
  /** Id of the saved quiz_results row for the current answers (prevents double writes). */
  savedId: string | null;
  setSavedId: (id: string | null) => void;
  hydrated: boolean;
};

const QuizContext = createContext<Ctx | null>(null);
const KEY = "teo_quiz";

/** Holds answers in memory + sessionStorage, so a language switch or refresh never loses them. */
export function QuizProvider({ children }: { children: React.ReactNode }) {
  const [answers, setAnswers] = useState<Answers>(EMPTY_ANSWERS);
  const [savedId, setSavedId] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        setAnswers({ ...EMPTY_ANSWERS, ...parsed.answers });
        setSavedId(parsed.savedId ?? null);
      }
    } catch {}
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      sessionStorage.setItem(KEY, JSON.stringify({ answers, savedId }));
    } catch {}
  }, [answers, savedId, hydrated]);

  const update = useCallback((patch: Partial<Answers>) => {
    setAnswers((a) => ({ ...a, ...patch }));
    setSavedId(null);
  }, []);
  const reset = useCallback(() => {
    setAnswers(EMPTY_ANSWERS);
    setSavedId(null);
  }, []);

  const value = useMemo(() => ({ answers, update, reset, savedId, setSavedId, hydrated }), [answers, update, reset, savedId, hydrated]);
  return <QuizContext.Provider value={value}>{children}</QuizContext.Provider>;
}

export function useQuiz() {
  const ctx = useContext(QuizContext);
  if (!ctx) throw new Error("useQuiz must be used inside QuizProvider");
  return ctx;
}
