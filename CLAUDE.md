# MyVibe — What's your Dubai vibe?

You are building MyVibe (myvibe.ae), a ~40-second, seven-question quiz for English-speaking expats in Dubai. The shareable result is one of eight lifestyle archetypes that people at every budget are proud to post. A private reality check on pay, rent and money sent home stays on the user's own screen. Feel: fast, warm, a little cheeky, never preachy, never a bank form.

Source briefs (3 Dec 2026): `docs/MyVibe-Brief.md` (strategy) and `docs/MyVibe-Creative-Brief.md` (design). Founder decisions of 3 Dec 2026 below win where the briefs differ.

## Flow

Landing → 7 questions (no account) → 3-beat reveal → result (shown in full, no gate) → share / compare / crew → optional "send me my plan" → partner offers (Ad).

## Rules

1. **No sign-up and no email gate.** The full result shows immediately. Below it, an optional email or WhatsApp "send me my plan" opt-in. Nothing leaves the phone unless the user opts in there.
2. **Seven questions, in this order:** pay ("Rough is fine."), rent ("What do you pay for rent?", chips: company provides, shared room), who's counting on you, how much stays or goes home (options shown as amounts worked out from what's left after rent), Q1 free Friday, Q2 bonus, home country (optional, skippable; powers the home-currency line). Four money questions carry the lock line "Only for your private reality check. Never on your card."
3. **Archetype is chosen ONLY from Q1 and Q2.** Same archetype twice wins; if they differ, Q1 wins. Money answers never influence the archetype. One result, never a "with a touch of" second line. The mapping lives in one isolated module (`src/lib/vibe/`), no magic numbers in components. A partner never changes a result or its order.
4. **Eight archetypes:** The Operator, The Rainmaker, The Tastemaker, The Insider, The Anchor, Night Owl, Sun Seeker, The Pathfinder. Every archetype is a compliment; none may read as rich or poor. No money or class words in names or lines. Equal polish for all eight.
5. **Private means private.** Salary, rent, savings, home-currency figures, prices and budget words (free, cheap, luxury) never appear on the share card, link preview, compare screen, crew screen or share text. There is no "show my numbers" toggle. The dirham symbol never appears on a card.
6. **Result screen order:** archetype card + Share (main button) → private "Just for you" panel (money left, housing share, pay in home currency) → "ways in" list from the free option to the treat, with published prices, a source link and a "checked on" date (mark unconfirmed prices as such) → compare / crew → plan opt-in → partner offers.
7. **Share cards:** Story 1080×1920 (keep content between y = 269 and y = 1536), 4:5 1080×1350, link preview 1200×630. Content: archetype name, first-person line, three place types, MyVibe wordmark and myvibe.ae.
8. **Friend, compare, crew links** carry archetype ids and an optional first name only. Nothing else travels in a link.
9. **English + Arabic (full RTL)** from day one; one-tap switch, remembered. Arabic copy is a DRAFT for native Gulf-Arabic review, including feminine forms of titles. Western digits in both languages. i18n must be ready for Hindi, Urdu (RTL, Nastaliq) and Tagalog without a redesign.
10. **Disclaimer** on the result and plan screens: "Indicative only. Not financial advice. Your numbers stay on your phone unless you choose to save your plan." / "للاسترشاد فقط. ليست نصيحة مالية. أرقامك تبقى في جوالك إلا إذا اخترت حفظ خطتك."
11. **Partner offers** are always labelled "Ad" / "إعلان" (or "إعلانات" in a group heading), sit below the result and share actions, and are collapsed by default.
12. **No alcohol**, directly or indirectly (Night Owl, Sun Seeker, The Anchor show food, friends, music, sea, city lights). No revealing imagery, no religious phrases as jokes, no stereotyped national dress, no flags/emblems/banknotes as decoration.
13. **Reveal honesty:** no fake social proof or counts ("thousands like you"). Beats: "Reading your Friday… Mixing your vibe… Almost there…".
14. **Dirham symbol** (private screens only) from official Central Bank of the UAE artwork, left of the number, same height, baseline and stroke weight as the numerals, not smaller than 12 px. Do not rely on U+20C3 in system fonts. Current artwork is a PLACEHOLDER.
15. **Visual direction:** clean white base, brand pink ~#FF3D8B for app chrome. Each archetype gets its own, equally saturated colour pair. No dark mode, no gold/black luxury, no neon, no Burj Khalifa / supercar / penthouse clichés.
16. **Accessibility:** strong contrast, large tap targets, readable at small sizes, reduce-motion support, screen-reader labels for archetype names and form controls.
17. **Mobile-first,** one question per screen, fast on mid-range phones and mobile data, light assets.
18. **Plan opt-in storage (UAE PDPL, Federal Decree-Law 45/2021):** store only what the user submits there (contact, channel, locale, archetype, answers, consent true + timestamp + wording version). Withdrawable from /preferences via a private token link.

## Paid variant

"Am I underpaid for my role?" lives on branch `teo-paid`. It is PARKED: built and committed, not maintained, not deployed. Do not touch it unless asked.

## Stack

Next.js (App Router, TypeScript) + Tailwind. Supabase Postgres with row-level security (deny-all; server routes use the service role). Deploy via GitHub to Vercel only when the founder says so. Secrets only in env vars.
