import Link from "next/link";
import { notFound } from "next/navigation";
import { listCards } from "@/app/actions/cards";
import { StudyCard } from "@/components/StudyCard";
import { pickNextCard } from "@/lib/leitner";
import { getSupabase } from "@/lib/supabase";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

export default async function StudyPage({ params }: Props) {
  const { id } = await params;
  const supabase = getSupabase();
  const { data: deck, error } = await supabase
    .from("decks")
    .select("id, name")
    .eq("id", id)
    .maybeSingle();

  if (error || !deck) {
    notFound();
  }

  const cards = await listCards(id);
  const next = pickNextCard(cards);

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex w-full max-w-lg items-center justify-between gap-3">
        <Link
          href={`/decks/${id}`}
          className="text-sm font-medium text-terracotta hover:underline"
        >
          ← Back to deck
        </Link>
        <h1 className="truncate text-right text-base font-semibold text-stone-800 sm:text-lg">
          {deck.name}
        </h1>
      </div>

      {next ? (
        <StudyCard card={next} deckId={id} />
      ) : (
        <div className="w-full max-w-lg rounded-3xl border border-dashed border-stone-300 bg-card px-6 py-16 text-center shadow-sm">
          <p className="text-xl font-semibold text-stone-800">No cards to study</p>
          <p className="mt-2 text-ink-soft">Add a few cards to this deck first.</p>
          <Link
            href={`/decks/${id}`}
            className="mt-6 inline-flex min-h-12 items-center rounded-xl bg-terracotta px-5 py-3 font-semibold text-white hover:bg-terracotta-dark"
          >
            Add cards
          </Link>
        </div>
      )}
    </div>
  );
}
