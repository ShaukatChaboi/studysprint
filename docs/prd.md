# StudySprint PRD

## Problem and users

Students and bootcamp learners need a tiny, frictionless way to drill flashcards. Existing tools are heavy (accounts, media, stats) for a short study session. StudySprint lets a learner create a deck, add question/answer cards, and study them with Leitner boxes so hard cards come back sooner and easy cards less often. There is no login and no AI. Anyone with the URL uses the same shared decks (acceptable for a 2-hour demo).

## User stories

1. As a learner, I can create a named deck so I have a place to put cards.
2. As a learner, I can see a list of all decks on the home page.
3. As a learner, I can open a deck and add a card with a front (question) and back (answer).
4. As a learner, I see a clear validation error if the front or back is empty or too long.
5. As a learner, I can study a deck one card at a time: see the front, flip to the back, then mark Got it or Missed it.
6. As a learner, when I get a card right it moves up one Leitner box (max 5), and when I get it wrong it returns to box 1.
7. As a learner, study mode always shows lower-box cards before higher-box cards so I practise weak cards first.

## Acceptance criteria

- Creating a deck with a name of 1–80 characters saves it and shows it on the home page.
- Creating a deck with an empty name is rejected with a clear error.
- Saving a card with an empty front shows **Front is required**.
- Saving a card with an empty back shows **Back is required**.
- Saving a card with a front longer than 200 characters shows **Front must be 200 characters or fewer**.
- Saving a card with a back longer than 200 characters shows **Back must be 200 characters or fewer**.
- A new card is stored in box 1.
- A card in box 2 answered correctly moves to box 3.
- A card in box 5 answered correctly stays in box 5.
- A card in box 4 answered wrong moves to box 1.
- Given cards in boxes 3, 1, and 2, the next card shown in study mode is the box-1 card (lowest box first; if tied, oldest `created_at` first).
- Study UI shows the front, lets the learner flip to the back, then offers **Got it** and **Missed it**.
- The live deployed app can create a deck, add a card, and complete a study answer without login.

## Out of scope

- Login, accounts, or sharing between separate users
- Editing or deleting decks or cards (create-only; delete-deck is a stretch goal)
- Images, rich text, or import/export
- Statistics pages, charts, streaks, or reminders
- Any paid service or API key besides Supabase
- AI features of any kind

## Data model

### `decks`

| Column     | Type        | Rules                                      |
|------------|-------------|--------------------------------------------|
| id         | uuid        | Primary key, default `gen_random_uuid()`   |
| name       | text        | Not null, length 1–80                      |
| created_at | timestamptz | Default `now()`                            |

### `cards`

| Column     | Type        | Rules                                                      |
|------------|-------------|------------------------------------------------------------|
| id         | uuid        | Primary key, default `gen_random_uuid()`                   |
| deck_id    | uuid        | Not null, references `decks(id)` on delete cascade         |
| front      | text        | Not null, length 1–200                                     |
| back       | text        | Not null, length 1–200                                     |
| box        | int         | Not null, default 1, between 1 and 5                       |
| created_at | timestamptz | Default `now()`                                            |

Row Level Security is enabled on both tables with **no policies**. The browser cannot read or write. Only server code using `SUPABASE_SECRET_KEY` can access the data.

## Leitner rules (exact)

1. Boxes are integers **1 through 5** only.
2. Every new card starts in **box 1**.
3. **Correct answer:** `newBox = min(5, currentBox + 1)`.
4. **Wrong answer:** `newBox = 1` (always, including when already in box 1).
5. **Study order:** pick the card with the **lowest box**; if several share that box, pick the one with the **oldest `created_at`**. Do not randomise within a box (keeps behaviour testable and matches the schema, which has no `last_reviewed` column).
6. Study session shows **one card at a time**. After Got it / Missed it, the box is updated in the database, then the next card is chosen by the same rule.

## Test seams

- `moveCard(box, correct: boolean): number` — Leitner box transition.
- `pickNextCard(cards): Card | null` — study order.
- `validateCard(front, back): { ok: true } | { ok: false, error: string }` — server-side validation messages.
- `validateDeckName(name): { ok: true } | { ok: false, error: string }` — deck name validation.

## Tech stack

Next.js (App Router, TypeScript), Tailwind CSS, Supabase Postgres, Vitest, deploy on Vercel (Hobby). Package manager: npm. No AI or paid APIs beyond Supabase free plan.
