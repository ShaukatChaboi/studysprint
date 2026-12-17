"use client";

import { useActionState } from "react";
import { createDeck, type ActionResult } from "@/app/actions/decks";

const initialState: ActionResult | null = null;

export function CreateDeckForm() {
  const [state, formAction, pending] = useActionState(
    async (_prev: ActionResult | null, formData: FormData) => {
      return createDeck(formData);
    },
    initialState,
  );

  return (
    <form action={formAction} className="flex w-full flex-col gap-3 sm:flex-row sm:items-start">
      <div className="flex-1">
        <label htmlFor="name" className="sr-only">
          Deck name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          maxLength={80}
          placeholder="Deck name"
          className="w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-base text-stone-900 outline-none ring-terracotta/40 placeholder:text-stone-400 focus:ring-2"
          required
        />
        {state && !state.ok ? (
          <p className="mt-2 text-sm text-red-700" role="alert">
            {state.error}
          </p>
        ) : null}
      </div>
      <button
        type="submit"
        disabled={pending}
        className="rounded-xl bg-terracotta px-5 py-3 text-base font-semibold text-white transition hover:bg-terracotta-dark disabled:opacity-60"
      >
        {pending ? "Creating…" : "Create deck"}
      </button>
    </form>
  );
}
