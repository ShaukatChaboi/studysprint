import Link from "next/link";
import { CreateDeckForm } from "@/components/CreateDeckForm";
import { listDecks } from "@/app/actions/decks";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  let decks: Awaited<ReturnType<typeof listDecks>> = [];
  let loadError: string | null = null;

  try {
    decks = await listDecks();
  } catch (error) {
    loadError =
      error instanceof Error
        ? error.message
        : "Could not load decks. Check Supabase env vars and schema.";
  }

  return (
    <div className="flex flex-col gap-8">
      <section className="rounded-3xl border border-stone-200/80 bg-card p-6 shadow-[0_10px_30px_-24px_rgba(28,25,23,0.45)] sm:p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.12em] text-terracotta">
          Study smarter
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-stone-900">
          Your decks
        </h1>
        <p className="mt-2 max-w-xl text-stone-600">
          Create a deck, add question and answer cards, then study. Right answers
          move up a Leitner box; wrong answers return to box 1.
        </p>
        <div className="mt-6">
          <CreateDeckForm />
        </div>
      </section>

      {loadError ? (
        <p className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          {loadError}
        </p>
      ) : null}

      <section className="flex flex-col gap-3">
        {decks.length === 0 && !loadError ? (
          <p className="rounded-2xl border border-dashed border-stone-300 bg-white/50 px-4 py-8 text-center text-stone-500">
            No decks yet. Create your first one above.
          </p>
        ) : null}
        {decks.map((deck) => (
          <Link
            key={deck.id}
            href={`/decks/${deck.id}`}
            className="group rounded-2xl border border-stone-200/80 bg-card px-5 py-4 shadow-sm transition hover:border-terracotta/40 hover:shadow-md"
          >
            <span className="text-lg font-semibold text-stone-900 group-hover:text-terracotta">
              {deck.name}
            </span>
            <span className="mt-1 block text-sm text-ink-soft">Open deck →</span>
          </Link>
        ))}
      </section>
    </div>
  );
}
