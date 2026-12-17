import Link from "next/link";
import { notFound } from "next/navigation";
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

  return (
    <div className="flex flex-col gap-6">
      <Link href="/" className="text-sm font-medium text-terracotta hover:underline">
        ← All decks
      </Link>
      <h1 className="text-2xl font-bold">{deck.name}</h1>
      <p className="text-stone-600">
        Cards and study mode ship in the next tickets. For now this deck exists in Supabase.
      </p>
    </div>
  );
}
