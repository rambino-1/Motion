# TEO — Salary Reality Check

A ~40-second, six-question quiz for expats in Dubai. See `CLAUDE.md` for the rules and [`docs/TEO-claude-code-build-spec.pdf`](docs/TEO-claude-code-build-spec.pdf) — the single source of truth.

## Develop

```bash
cp .env.example .env.local   # fill in values
npm install
npm run dev                  # http://localhost:3000
```

Stack: Next.js (App Router, TypeScript) + Tailwind · Supabase · Vercel.
