/**
 * English copy deck. Every user-facing string lives here (and in ar.ts).
 * Lines marked [NEW] were drafted for the 2 Dec 2026 spec and are not in the briefs.
 */
export const en = {
  meta: {
    title: "TEO — Where do you really stand in Dubai?",
    description: "Seven questions. 40 seconds. A salary reality check for Dubai.",
  },
  common: {
    continue: "Continue",
    back: "Back",
    skip: "Skip", // [NEW]
    privacy: "Privacy policy",
    loading: "One sec…",
    previewMode: "Preview mode — the database isn't connected yet, nothing is saved.",
    error: "Something went wrong. Please try again.",
  },
  landing: {
    headline: "Where do you really stand in Dubai?",
    subline: "7 questions. 40 seconds. Your answers stay private.", // [UPDATED]
    cta: "Start", // [NEW]
  },
  gate: {
    // [NEW] email gate (founder copy, 2 Dec 2026)
    headline: "Your tier is ready.",
    sub: (guide: string) => `Unlock it + your free Dubai Guide: ${guide}, picked for your lifestyle.`,
    firstName: "First name",
    email: "Email",
    cta: "Unlock my result",
    consentResult: "Send me my result and free guide.",
    consentShare:
      "Share my profile with recruiters and selected brands (like retailers) for job offers and personalised deals. Turn off anytime.",
    never: "We never show your name or salary publicly.",
    skip: "Skip — just show my tier",
    errorName: "Add your first name.",
    errorEmail: "That email doesn't look right.",
    blurredLabel: "Your result, locked",
  },
  limited: {
    // [NEW] shown after "Skip"
    title: "Want your numbers?",
    body: "Unlock your money-left, housing share and your free Dubai Guide.",
    cta: "Unlock my numbers",
  },
  guide: {
    // [NEW] free personalised Dubai Guide shown after unlock (items are PLACEHOLDER)
    title: "Your Dubai Guide",
    priceBands: { Free: "Free", "Under AED 100": "Under AED 100", "AED 100–400": "AED 100–400", "AED 400+": "AED 400+" } as Record<string, string>,
  },
  preferences: {
    // [NEW] /preferences, reached from the email link
    title: "Your preferences",
    hello: (name: string) => `Hi ${name}.`,
    on: "You're sharing your profile with recruiters and selected brands.",
    off: "You're not sharing your profile with anyone.",
    turnOff: "Stop sharing my profile",
    turnOn: "Share my profile",
    saved: "Saved.",
    invalid: "This link isn't valid or has expired.",
    preview: "Preview mode — preferences can't be saved yet.",
    manage: "Manage your preferences",
  },
  quiz: {
    progress: (n: number, total: number) => `Question ${n} of ${total}`,
    work: {
      prompt: "What's your work situation?", // [NEW]
      options: { employed: "Employed", self_employed: "Self-employed", not_working: "Not working right now" },
    },
    pay: {
      prompt: "What lands in your account each month?", // employed
      promptSelf: "What do you take home each month?", // self-employed [NEW]
      hint: "Rough is fine.",
      error: "Add a monthly amount.",
    },
    hours: {
      prompt: "How many hours do you work a week?", // [NEW]
      options: { 10: "10 or fewer", 20: "20", 40: "40", 60: "60+" } as Record<number, string>,
    },
    housing: {
      prompt: "What do you pay for rent?",
      hint: "Monthly rent, or your share of it.", // [NEW]
      companyHint: "Company housing? Leave it at 0, or add what you chip in.", // [NEW]
      chips: { company_provides: "Company provides", shared_room: "Shared room" }, // [NEW]
      error: "Add your monthly rent, or tick Company provides.",
    },
    dependents: {
      prompt: "Who's counting on you?",
      options: { just_me: "Just me", partner: "Partner", kids: "Kids", family_home: "Family back home" }, // [NEW]
    },
    sendSave: {
      prompt: "How much stays or goes home?",
      // Shown when we know their income: about 10/30/50/70% of it, rounded. [NEW]
      aboutPrefix: "About",
      about: (amount: string) => `About AED ${amount}`,
      options: {
        almost_nothing: "Almost nothing",
        a_little: "A little",
        a_good_chunk: "A good chunk",
        most: "Most of what's left",
      }, // [NEW]
    },
    spend: {
      prompt: "Where does the rest go?",
      options: {
        rent: "Rent",
        school: "School",
        car: "Car",
        going_out: "Going out",
        family: "Family",
        shopping: "Shopping",
      }, // [NEW]
    },
  },
  reveal: {
    beats: ["Counting your dirhams…", "Checking the rent…", "Sorting your tier…"],
    skip: "Skip",
  },
  result: {
    youAre: "You're a", // [NEW] precedes tier name
    share: "Share it", // [NEW]
    tiles: {
      moneyLeft: "Left each month",
      housingShare: "Of your pay on housing",
    },
    benchmarks: "Based on published benchmarks.",
    disclaimer:
      "Indicative only. Not financial advice. Based on published benchmarks. When you unlock your result we store your answers with your email so we can send your result and guide. You can ask us to delete them anytime.", // [UPDATED 2 Dec: email gate]
    retake: "Take it again",
    shareText: (tier: string) => `I'm a ${tier} in Dubai. Where do you stand?`,
    copied: "Link copied",
  },
  tiers: {
    survivor: { name: "Survivor", verdict: "Every dirham accounted for. That takes skill.", caption: "Dubai on hard mode. Still here." },
    striver: { name: "Striver", verdict: "Building something, one payslip at a time.", caption: "Climbing. Slowly. Surely." },
    saver: { name: "Saver", verdict: "Quietly stacking while others brunch.", caption: "My savings rate says hi." },
    quiet_wealth: { name: "Quiet Wealth", verdict: "Doesn't need to say it.", caption: "No flex. Just numbers." },
    dubai_flex: { name: "Dubai Flex", verdict: "Living the postcard. Knows the price.", caption: "Yes, I know what brunch costs." },
    dreamer: { name: "Dreamer", verdict: "Dreams bigger than the payslip. A plan will help.", caption: "Big dreams. Bigger plans coming." },
  },
  privacy: {
    title: "Privacy policy",
    draft: "DRAFT — pending review by a UAE lawyer (PDPL, Federal Decree-Law 45/2021).",
    sections: [
      {
        h: "What we collect",
        p: "Only if you unlock your result: your first name, email, quiz answers, the tier we calculate from them, your language and your consent choices. If you skip, we store nothing.",
      },
      {
        h: "Why",
        p: "To send your result and free guide. Only if you tick the separate, optional sharing box do we share your profile, with two kinds of recipient: recruiters (for job offers) and selected brands such as retailers (for personalised deals). You can turn that off anytime from the link in our email. We never show your name or salary publicly.",
      },
      {
        h: "Where it's stored",
        p: "In our database hosted by Supabase, and our website is hosted by Vercel. We'll list any other processors here.",
      },
      {
        h: "Your choices",
        p: "Use the preferences link in our email to stop sharing, or email us to delete your data.",
      },
      {
        h: "Not advice",
        p: "Results are indicative, based on published benchmarks. They are not financial advice.",
      },
      {
        h: "No selling",
        p: "We don't sell your data, and we don't share it with recruiters or brands unless your optional sharing consent is currently on.",
      },
    ],
  },
};

type Widen<T> = T extends string
  ? string
  : T extends (...args: infer A) => infer R
    ? (...args: A) => Widen<R>
    : T extends readonly (infer U)[]
      ? Widen<U>[]
      : { [K in keyof T]: Widen<T[K]> };

export type Messages = Widen<typeof en>;
