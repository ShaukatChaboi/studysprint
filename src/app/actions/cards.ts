"use server";

import { revalidatePath } from "next/cache";
import { getSupabase } from "@/lib/supabase";
import { moveCard } from "@/lib/leitner";
import { validateCard } from "@/lib/validation";
import type { Card } from "@/lib/types";
import type { ActionResult } from "@/app/actions/decks";

export async function listCards(deckId: string): Promise<Card[]> {
  const supabase = getSupabase();
  const { data, error } = await supabase
    .from("cards")
    .select("id, deck_id, front, back, box, created_at")
    .eq("deck_id", deckId)
    .order("created_at", { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  return data ?? [];
}

export async function createCard(
  deckId: string,
  formData: FormData,
): Promise<ActionResult> {
  const front = String(formData.get("front") ?? "");
  const back = String(formData.get("back") ?? "");
  const validation = validateCard(front, back);
  if (!validation.ok) {
    return validation;
  }

  const supabase = getSupabase();
  const { error } = await supabase.from("cards").insert({
    deck_id: deckId,
    front: front.trim(),
    back: back.trim(),
    box: 1,
  });

  if (error) {
    return { ok: false, error: error.message };
  }

  revalidatePath(`/decks/${deckId}`);
  revalidatePath(`/decks/${deckId}/study`);
  return { ok: true };
}

export async function answerCard(
  cardId: string,
  deckId: string,
  correct: boolean,
): Promise<ActionResult> {
  const supabase = getSupabase();
  const { data: card, error: readError } = await supabase
    .from("cards")
    .select("id, box")
    .eq("id", cardId)
    .eq("deck_id", deckId)
    .maybeSingle();

  if (readError || !card) {
    return { ok: false, error: readError?.message ?? "Card not found" };
  }

  const nextBox = moveCard(card.box, correct);
  const { error: writeError } = await supabase
    .from("cards")
    .update({ box: nextBox })
    .eq("id", cardId);

  if (writeError) {
    return { ok: false, error: writeError.message };
  }

  revalidatePath(`/decks/${deckId}`);
  revalidatePath(`/decks/${deckId}/study`);
  return { ok: true };
}
