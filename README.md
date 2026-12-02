# TEO — Salary Reality Check

A ~40-second, six-question quiz for expats in Dubai. See `CLAUDE.md` for the rules and [`docs/TEO-claude-code-build-spec.pdf`](docs/TEO-claude-code-build-spec.pdf) — the single source of truth.

## Develop

```bash
cp .env.example .env.local   # fill in values
npm install
npm run dev                  # http://localhost:3000
```

Stack: Next.js (App Router, TypeScript) + Tailwind · Supabase · Vercel.

## Supabase setup

Without the Supabase env vars the app runs in **preview mode**: sign-up is local and nothing is saved.

1. Create a Supabase project and run `supabase/migrations/20261202000000_init.sql` (SQL editor or `supabase db push`).
2. Auth → Providers → Email: enable email sign-in. Sign-up uses a **6-digit email code** (OTP), so edit the
   "Magic Link" and "Confirm signup" email templates to include `{{ .Token }}`.
3. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` locally (`.env.local`) and in Vercel.

## Useful routes

- `/styleguide` — design system in EN/AR
- `/dev` — open any tier's result from a fixture (dev / preview only)
- `npx tsx src/lib/scoring/check.ts` — checks every fixture reaches its tier
