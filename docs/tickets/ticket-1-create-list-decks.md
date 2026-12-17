# Ticket 1: App skeleton + create and list decks

**Depends on:** nothing  
**Delivers:** Next.js app running locally; create a deck; see decks listed from Supabase.

## Scope

- Scaffold Next.js (App Router, TypeScript), Tailwind, Vitest with npm.
- Server-only Supabase client using `SUPABASE_URL` and `SUPABASE_SECRET_KEY`.
- Home page lists decks (newest first).
- Form to create a deck (name 1–80 chars); server action inserts into `decks`.
- Run schema SQL once in Supabase (see `docs/schema.sql`).

## Acceptance

- `npm run dev` shows the home page.
- Creating a valid deck appears in the list after submit.
- Empty deck name is rejected with a clear error.
- No secrets in client components or the repo.

## Out of this ticket

Cards, study mode, polished UI, deploy dashboard clicks.
