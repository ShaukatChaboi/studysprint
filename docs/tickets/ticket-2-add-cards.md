# Ticket 2: Add cards with validation

**Depends on:** Ticket 1  
**Delivers:** Open a deck; add cards with front/back validation; cards saved in box 1.

## Scope

- Deck detail page at `/decks/[id]`.
- Form: front and back text fields.
- Pure `validateCard` + Vitest coverage for required messages.
- Server action inserts card with `box = 1`.
- List cards already in the deck (front preview is enough).

## Acceptance

- Empty front → **Front is required**.
- Empty back → **Back is required**.
- Front/back over 200 chars → **Front/Back must be 200 characters or fewer**.
- Valid card saves and appears in the deck; starts in box 1.
- `npm test` includes the validation cases from the PRD.

## Out of this ticket

Study mode UI and Leitner transitions (ticket 3).
