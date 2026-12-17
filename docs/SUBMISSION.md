# Submission pack (7 items)

Fill these in after deploy. Screenshots: run the commands below in a terminal.

| # | Item | Where |
|---|------|--------|
| 1 | Public GitHub repo URL | `https://github.com/YOUR-USERNAME/studysprint` |
| 2 | Live Vercel URL | `https://studysprint-….vercel.app` |
| 3 | PRD in repo | [`docs/prd.md`](prd.md) |
| 4 | Tickets folder in repo | [`docs/tickets/`](tickets/) |
| 5 | Screenshot: `npm test` passing (≥6 tests) | Run `npm test` — currently **14** tests |
| 6 | Screenshot: `git log --oneline` (≥6 commits) | Run `git log --oneline` |
| 7 | Reflection (5 answers) | [`docs/reflection.md`](reflection.md) |

## Screenshot commands

```bash
cd "/home/shaukat/Documents/development/FDE Assessment/studysprint"
npm test
git log --oneline
```

## Pre-submit checks

- [ ] `git status` → clean, up to date with `origin/main`
- [ ] No `.env` files in the GitHub repo
- [ ] Live site: create deck → add card → study Got it / Missed it
- [ ] Reflection answers pasted into the form

## Automatic zero warning

Any API key or `.env` file in the GitHub repo = **0 for Git (20 marks)**. If that happens, rotate the Supabase key immediately and tell your instructor.
