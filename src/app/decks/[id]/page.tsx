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
          <h1 className="text-2xl font-bold">{deck.name}</h1>
          <Link
            href={`/decks/${id}/study`}
            className="rounded-xl bg-stone-900 px-4 py-2 text-sm font-semibold text-white hover:bg-stone-700"
          >
            Study deck
          </Link>
        </div>
      </div>

      <section className="rounded-2xl border border-stone-200 bg-white/80 p-6 shadow-sm">
        <h2 className="text-lg font-semibold">Add a card</h2>
        <p className="mt-1 text-sm text-stone-600">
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
          <p className="text-stone-500">No cards yet. Add one above.</p>
        ) : (
          <ul className="flex flex-col gap-2">
            {cards.map((card) => (
              <li
                key={card.id}
                className="rounded-xl border border-stone-200 bg-white px-4 py-3"
              >
                <p className="font-medium text-stone-900">{card.front}</p>
                <p className="mt-1 text-sm text-stone-500">Box {card.box}</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
