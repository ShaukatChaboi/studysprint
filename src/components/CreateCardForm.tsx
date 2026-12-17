"use client";

import { useActionState } from "react";
import { createCard } from "@/app/actions/cards";
import type { ActionResult } from "@/app/actions/decks";

const initialState: ActionResult | null = null;

export function CreateCardForm({ deckId }: { deckId: string }) {
  const [state, formAction, pending] = useActionState(
    async (_prev: ActionResult | null, formData: FormData) => {
      return createCard(deckId, formData);
    },
    initialState,
  );

  return (
    <form action={formAction} className="flex flex-col gap-3">
      <div>
        <label htmlFor="front" className="mb-1 block text-sm font-medium text-stone-700">
          Front (question)
        </label>
        <textarea
          id="front"
          name="front"
          rows={2}
          maxLength={200}
          className="w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-base outline-none ring-terracotta/40 focus:ring-2"
          placeholder="What is…?"
        />
      </div>
      <div>
        <label htmlFor="back" className="mb-1 block text-sm font-medium text-stone-700">
          Back (answer)
        </label>
        <textarea
          id="back"
          name="back"
          rows={2}
          maxLength={200}
          className="w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-base outline-none ring-terracotta/40 focus:ring-2"
          placeholder="Answer…"
        />
      </div>
      {state && !state.ok ? (
        <p className="text-sm text-red-700" role="alert">
          {state.error}
        </p>
      ) : null}
      {state?.ok ? (
        <p className="text-sm text-green-700" role="status">
          Card saved.
        </p>
      ) : null}
      <button
        type="submit"
        disabled={pending}
        className="self-start rounded-xl bg-terracotta px-5 py-3 text-base font-semibold text-white hover:bg-terracotta-dark disabled:opacity-60"
      >
        {pending ? "Saving…" : "Save card"}
      </button>
    </form>
  );
}
