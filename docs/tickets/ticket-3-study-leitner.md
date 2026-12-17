# Ticket 3: Study mode with Leitner boxes

**Depends on:** Ticket 2  
**Delivers:** Study a deck with Got it / Missed it updating boxes per Leitner rules.

## Scope

- Study page at `/decks/[id]/study`.
- Pure functions: `moveCard`, `pickNextCard` with Vitest (required 6+ tests covering Leitner + validation).
- Show front → flip to back → **Got it** / **Missed it**.
- Server action updates `cards.box` then loads the next card.
- Empty deck study state: friendly “no cards” message.

## Acceptance

- Box 2 correct → 3; box 5 correct → 5; box 4 wrong → 1.
- Cards in boxes 3, 1, 2 → next is the box-1 card.
- Wrong from box 1 stays in box 1.
- After answering, the next card follows lowest-box then oldest `created_at`.

## Out of this ticket

Visual polish (ticket 4).
