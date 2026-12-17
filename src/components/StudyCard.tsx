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
    <div className="flex w-full flex-col items-center gap-6 px-1">
      <button
        type="button"
        onClick={() => setFlipped((value) => !value)}
        className="study-flip w-full max-w-lg text-left"
        aria-label={flipped ? "Hide answer" : "Show answer"}
      >
        <div className={`study-flip-inner ${flipped ? "is-flipped" : ""}`}>
          <div className="study-face flex min-h-64 flex-col items-center justify-center rounded-3xl border border-stone-200/80 bg-card px-6 py-10 text-center shadow-[0_12px_40px_-20px_rgba(28,25,23,0.35)]">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-soft">
              Question · Box {card.box}
            </span>
            <span className="mt-5 text-2xl font-semibold leading-snug text-stone-900 sm:text-3xl">
              {card.front}
            </span>
            <span className="mt-8 text-sm text-ink-soft">Tap to reveal answer</span>
          </div>
          <div className="study-face study-face-back flex min-h-64 flex-col items-center justify-center rounded-3xl border border-terracotta/25 bg-card px-6 py-10 text-center shadow-[0_12px_40px_-20px_rgba(196,92,38,0.35)]">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-terracotta">
              Answer · Box {card.box}
            </span>
            <span className="mt-5 text-2xl font-semibold leading-snug text-stone-900 sm:text-3xl">
              {card.back}
            </span>
            <span className="mt-8 text-sm text-ink-soft">Tap to hide</span>
          </div>
        </div>
      </button>

      {flipped ? (
        <div className="flex w-full max-w-lg flex-col gap-3 sm:flex-row">
          <button
            type="button"
            disabled={pending}
            onClick={() => onAnswer(false)}
            className="min-h-14 flex-1 rounded-2xl border-2 border-stone-300 bg-white px-4 py-4 text-lg font-semibold text-stone-800 active:scale-[0.99] hover:bg-stone-50 disabled:opacity-60"
          >
            Missed it
          </button>
          <button
            type="button"
            disabled={pending}
            onClick={() => onAnswer(true)}
            className="min-h-14 flex-1 rounded-2xl bg-terracotta px-4 py-4 text-lg font-semibold text-white shadow-sm active:scale-[0.99] hover:bg-terracotta-dark disabled:opacity-60"
          >
            Got it
          </button>
        </div>
      ) : (
        <p className="text-center text-sm text-ink-soft">
          Flip the card, then mark how you did.
        </p>
      )}

      {error ? (
        <p className="text-sm text-red-700" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
