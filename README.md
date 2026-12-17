# StudySprint

Flashcard app with Leitner boxes. Next.js + Supabase + Vitest, deployed on Vercel.

## Setup

1. Create a Supabase project and run [`docs/schema.sql`](docs/schema.sql) in the SQL Editor.
2. Copy `.env.example` to `.env.local` and fill in `SUPABASE_URL` and `SUPABASE_SECRET_KEY`.
3. `npm install` then `npm run dev`.

## Commands

- `npm run dev` — local app
- `npm test` — Vitest (Leitner + validation)
- `npm run build` — production build

## Docs

- [PRD](docs/prd.md)
- [Tickets](docs/tickets/)
- [Deploy checklist](docs/DEPLOY.md)
- [Submission pack](docs/SUBMISSION.md)
- [Reflection](docs/reflection.md)

Never commit `.env.local` or any API keys.
