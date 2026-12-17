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
      <section className="rounded-2xl border border-stone-200 bg-white/80 p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-stone-900">Your decks</h1>
        <p className="mt-1 text-stone-600">
          Create a deck, add cards, then study with Leitner boxes.
        </p>
        <div className="mt-5">
          <CreateDeckForm />
        </div>
      </section>

      {loadError ? (
        <p className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          {loadError}
        </p>
      ) : null}

      <section className="flex flex-col gap-3">
        {decks.length === 0 && !loadError ? (
          <p className="text-stone-500">No decks yet. Create your first one above.</p>
        ) : null}
        {decks.map((deck) => (
          <Link
            key={deck.id}
            href={`/decks/${deck.id}`}
            className="rounded-2xl border border-stone-200 bg-white px-5 py-4 shadow-sm transition hover:border-terracotta/40 hover:shadow"
          >
            <span className="text-lg font-semibold text-stone-900">{deck.name}</span>
            <span className="mt-1 block text-sm text-stone-500">Open deck →</span>
          </Link>
        ))}
      </section>
    </div>
  );
}
