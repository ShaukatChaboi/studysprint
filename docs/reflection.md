# StudySprint reflection

Answer these in 1–2 sentences each (paste into the submission form).

## 1. Which /grill-me recommendation did you disagree with, and why?

I disagreed with picking a random card inside the lowest box. Oldest-first within the lowest box is deterministic, matches the required study-order test, and the schema has no `last_reviewed` column for anything smarter.

## 2. What did you cut from scope, and why?

Login, editing/deleting, images, import/export, and stats pages. They are not needed to create a deck, add cards, and study, and the brief says to cut features rather than skip steps when time is short.

## 3. Name one bug or mistake that a test or git diff caught (or would have caught).

The box-5 test catches a naive `box + 1` with no cap at 5. Reviewing `git diff` before each commit is also what would catch a client component importing `SUPABASE_SECRET_KEY`.

## 4. What's the difference between your CLAUDE.md rules and a skill like tdd?

`CLAUDE.md` is a set of standing rules for every change (stack, secrets, server-only key, 200-character limit). A skill like `tdd` is a procedure for one job: write a failing test, then make it pass. Rules constrain the work; a skill tells the agent how to do one kind of task.

## 5. Why must .env.local never be committed, and where do the keys live in production?

`.env.local` holds the Supabase secret. Committing it lets anyone read and write the database and zeros the Git section. Production keys live only in Vercel Environment Variables. `.gitignore` uses `.env*` so the file never gets staged.
