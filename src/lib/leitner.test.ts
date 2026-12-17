import { describe, expect, it } from "vitest";
import { moveCard, pickNextCard } from "./leitner";
import type { Card } from "./types";

function card(partial: Partial<Card> & Pick<Card, "id" | "box" | "created_at">): Card {
  return {
    deck_id: "deck-1",
    front: "front",
    back: "back",
    ...partial,
  };
}

describe("moveCard", () => {
  it("moves a card in box 2 answered correctly to box 3", () => {
    expect(moveCard(2, true)).toBe(3);
  });

  it("keeps a card in box 5 answered correctly in box 5", () => {
    expect(moveCard(5, true)).toBe(5);
  });

  it("sends a card in box 4 answered wrong to box 1", () => {
    expect(moveCard(4, false)).toBe(1);
  });

  it("keeps a wrong answer from box 1 in box 1", () => {
    expect(moveCard(1, false)).toBe(1);
  });
});

describe("pickNextCard", () => {
  it("picks the box-1 card when cards are in boxes 3, 1, and 2", () => {
    const cards = [
      card({ id: "c3", box: 3, created_at: "2026-01-03T00:00:00.000Z" }),
      card({ id: "c1", box: 1, created_at: "2026-01-02T00:00:00.000Z" }),
      card({ id: "c2", box: 2, created_at: "2026-01-01T00:00:00.000Z" }),
    ];
    expect(pickNextCard(cards)?.id).toBe("c1");
  });

  it("picks the oldest card when two share the lowest box", () => {
    const cards = [
      card({ id: "newer", box: 1, created_at: "2026-01-02T00:00:00.000Z" }),
      card({ id: "older", box: 1, created_at: "2026-01-01T00:00:00.000Z" }),
    ];
    expect(pickNextCard(cards)?.id).toBe("older");
  });

  it("returns null for an empty list", () => {
    expect(pickNextCard([])).toBeNull();
  });
});
