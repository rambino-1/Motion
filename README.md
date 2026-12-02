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

Without the Supabase env vars the app runs in **preview mode**: the email gate works but nothing is saved.

1. Create a Supabase project and run `supabase/migrations/20261202000000_init.sql` (SQL editor or `supabase db push`).
2. Set `NEXT_PUBLIC_SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` locally (`.env.local`) and in Vercel.
   The browser never talks to the database: `/api/unlock` and `/api/preferences` use the service role, and RLS denies everything else.
3. Not built yet: sending the result + guide email (needs an email provider). The email should link to `/preferences?t=<manage_token>`.

## Useful routes

- `/styleguide` — design system in EN/AR
- `/dev` — open any tier's result (and email gate) from a fixture (dev / preview only)
- `/preferences?t=<token>` — withdraw / grant recruiter consent
- `npx tsx src/lib/scoring/check.ts` — checks every fixture reaches its tier
