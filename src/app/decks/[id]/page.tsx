import Link from "next/link";
import { notFound } from "next/navigation";
import { CreateCardForm } from "@/components/CreateCardForm";
import { listCards } from "@/app/actions/cards";
import { getSupabase } from "@/lib/supabase";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

export default async function DeckPage({ params }: Props) {
  const { id } = await params;
  const supabase = getSupabase();
  const { data: deck, error } = await supabase
    .from("decks")
    .select("id, name, created_at")
    .eq("id", id)
    .maybeSingle();

  if (error || !deck) {
    notFound();
  }

  const cards = await listCards(id);

  return (
    <div className="flex flex-col gap-8">
      <div>
        <Link href="/" className="text-sm font-medium text-terracotta hover:underline">
          ← All decks
        </Link>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-3xl font-bold tracking-tight">{deck.name}</h1>
          <Link
            href={`/decks/${id}/study`}
            className="inline-flex min-h-11 items-center rounded-xl bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-stone-700"
          >
            Study deck
          </Link>
        </div>
      </div>

      <section className="rounded-3xl border border-stone-200/80 bg-card p-6 shadow-sm">
        <h2 className="text-lg font-semibold">Add a card</h2>
        <p className="mt-1 text-sm text-ink-soft">
          Front = question, back = answer. Max 200 characters each.
        </p>
        <div className="mt-4">
          <CreateCardForm deckId={id} />
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-semibold">
          Cards {cards.length > 0 ? `(${cards.length})` : ""}
        </h2>
        {cards.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-stone-300 bg-white/50 px-4 py-8 text-center text-stone-500">
            No cards yet. Add one above, then start studying.
          </p>
        ) : (
          <ul className="flex flex-col gap-2">
            {cards.map((card) => (
              <li
                key={card.id}
                className="flex items-start justify-between gap-3 rounded-2xl border border-stone-200/80 bg-card px-4 py-3"
              >
                <p className="font-medium text-stone-900">{card.front}</p>
                <span className="shrink-0 rounded-full bg-cream px-2.5 py-1 text-xs font-semibold text-terracotta ring-1 ring-terracotta/20">
                  Box {card.box}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
