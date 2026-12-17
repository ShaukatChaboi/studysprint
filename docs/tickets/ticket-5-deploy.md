# Ticket 5: Deploy

**Depends on:** Ticket 1 only (deploy early; later pushes redeploy)  
**Delivers:** Public GitHub repo + live Vercel URL with Supabase env vars.

## Scope

- Push `main` to a public empty GitHub repo named `studysprint`.
- Import project on Vercel (Next.js preset).
- Set `SUPABASE_URL` and `SUPABASE_SECRET_KEY` in Vercel Environment Variables (same names as `.env.local`).
- Confirm live site: create a deck (and later full flow after tickets 2–3).

## Acceptance

- Repo is public; no `.env` or secret keys in git history.
- Live URL loads; creating a deck persists (after env vars + schema).
- After env var changes, redeploy once.

## Notes

`.env.local` stays local only. Production secrets live only in Vercel.