# Deploy checklist (Ticket 5)

Do these once. After the first deploy, every `git push` to `main` redeploys.

## 1. Supabase

1. Go to [supabase.com/dashboard](https://supabase.com/dashboard) → **New project** → name `studysprint`.
2. Save the database password somewhere safe.
3. Open **SQL Editor** → New query → paste all of [`schema.sql`](schema.sql) → **Run**.
4. Open **Project Settings → API Keys** (or **API**).
5. Copy:
   - **Project URL** → `SUPABASE_URL`
   - **Secret key** (starts with `sb_secret_` or older `service_role`) → `SUPABASE_SECRET_KEY`
6. In this repo, create `.env.local` (never commit it):

```bash
SUPABASE_URL=https://YOUR_PROJECT.supabase.co
SUPABASE_SECRET_KEY=paste_your_secret_here
```

7. Confirm: `git status` must **not** list `.env.local`.

## 2. GitHub

1. On github.com → **New repository** → name `studysprint` → **Public**.
2. Leave README / .gitignore / license **unticked** (empty repo).
3. Then from this folder:

```bash
git remote add origin https://github.com/YOUR-USERNAME/studysprint.git
git push -u origin main
```

## 3. Vercel

1. vercel.com → log in with GitHub → **Add New… → Project** → import `studysprint`.
2. Framework: **Next.js** (auto).
3. **Before Deploy**, add Environment Variables:
   - `SUPABASE_URL`
   - `SUPABASE_SECRET_KEY`
4. Click **Deploy**. Open the live URL and create a deck.
5. If you change env vars later: Deployments → ⋯ → **Redeploy**.

## Live smoke test

1. Create a deck.
2. Add a card.
3. Study → flip → **Got it** / **Missed it**.
4. Confirm box number changes on the deck page.
