import type { Card } from "./types";

/** Move a card one box up on correct, or back to box 1 on wrong. */
export function moveCard(box: number, correct: boolean): number {
  if (!correct) {
    return 1;
  }
  return Math.min(5, box + 1);
}

/** Lowest box first; oldest created_at wins ties. */
export function pickNextCard(cards: Card[]): Card | null {
  if (cards.length === 0) {
    return null;
  }

  return [...cards].sort((a, b) => {
    if (a.box !== b.box) {
      return a.box - b.box;
    }
    const aTime = a.created_at ?? "";
    const bTime = b.created_at ?? "";
    if (aTime !== bTime) {
      return aTime.localeCompare(bTime);
    }
    return a.id.localeCompare(b.id);
  })[0];
}
