"use server";

import { revalidatePath } from "next/cache";
import { getSupabase } from "@/lib/supabase";
import { validateDeckName } from "@/lib/validation";
import type { Deck } from "@/lib/types";

export type ActionResult =
  | { ok: true }
  | { ok: false; error: string };

export async function listDecks(): Promise<Deck[]> {
  const supabase = getSupabase();
  const { data, error } = await supabase
    .from("decks")
    .select("id, name, created_at")
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return data ?? [];
}

export async function createDeck(formData: FormData): Promise<ActionResult> {
  const name = String(formData.get("name") ?? "");
  const validation = validateDeckName(name);
  if (!validation.ok) {
    return validation;
  }

  const supabase = getSupabase();
  const { error } = await supabase.from("decks").insert({
    name: name.trim(),
  });

  if (error) {
    return { ok: false, error: error.message };
  }

  revalidatePath("/");
  return { ok: true };
}
