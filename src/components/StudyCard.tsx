"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { answerCard } from "@/app/actions/cards";
import type { Card } from "@/lib/types";

export function StudyCard({ card, deckId }: { card: Card; deckId: string }) {
  const router = useRouter();
  const [flipped, setFlipped] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function onAnswer(correct: boolean) {
    setError(null);
    startTransition(async () => {
      const result = await answerCard(card.id, deckId, correct);
      if (!result.ok) {
        setError(result.error);
        return;
      }
      setFlipped(false);
      router.refresh();
    });
  }

  return (
    <div className="flex w-full flex-col items-center gap-6">
      <button
        type="button"
        onClick={() => setFlipped((value) => !value)}
        className="flex min-h-56 w-full max-w-lg flex-col items-center justify-center rounded-3xl border border-stone-200 bg-white px-6 py-10 text-center shadow-md transition hover:shadow-lg"
        aria-label={flipped ? "Hide answer" : "Show answer"}
      >
        <span className="text-xs font-semibold uppercase tracking-wide text-stone-400">
          {flipped ? "Answer" : "Question"} · Box {card.box}
        </span>
        <span className="mt-4 text-2xl font-semibold leading-snug text-stone-900 sm:text-3xl">
          {flipped ? card.back : card.front}
        </span>
        <span className="mt-6 text-sm text-stone-500">
          Tap card to {flipped ? "hide" : "reveal"} answer
        </span>
      </button>

      {flipped ? (
        <div className="flex w-full max-w-lg flex-col gap-3 sm:flex-row">
          <button
            type="button"
            disabled={pending}
            onClick={() => onAnswer(false)}
            className="flex-1 rounded-2xl border-2 border-stone-300 bg-white px-4 py-4 text-lg font-semibold text-stone-800 hover:bg-stone-50 disabled:opacity-60"
          >
            Missed it
          </button>
          <button
            type="button"
            disabled={pending}
            onClick={() => onAnswer(true)}
            className="flex-1 rounded-2xl bg-terracotta px-4 py-4 text-lg font-semibold text-white hover:bg-terracotta-dark disabled:opacity-60"
          >
            Got it
          </button>
        </div>
      ) : null}

      {error ? (
        <p className="text-sm text-red-700" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
