/**
 * English copy deck. Every user-facing string lives here (and in ar.ts).
 * Lines marked [NEW] were drafted for the 2 Dec 2026 spec and are not in the briefs.
 */
export const en = {
  meta: {
    title: "TEO — Where do you really stand in Dubai?",
    description: "Six questions. 40 seconds. A salary reality check for Dubai.",
  },
  common: {
    continue: "Continue",
    back: "Back",
    skip: "Skip", // [NEW]
    privacy: "Privacy policy",
    account: "Your account",
    signOut: "Sign out",
    loading: "One sec…",
    previewMode: "Preview mode — accounts aren't connected yet, nothing is saved.",
    error: "Something went wrong. Please try again.",
  },
  landing: {
    headline: "Where do you really stand in Dubai?",
    subline: "6 questions. 40 seconds. Your answers stay private.", // [UPDATED]
    cta: "Start", // [NEW]
    haveAccount: "Already have an account?",
    signIn: "Sign in",
  },
  signup: {
    // [NEW] whole screen
    title: "Create your account",
    subline: "Name and email, then the six questions.",
    name: "Your name",
    email: "Email",
    consentService: "We'll use your name, email and answers to send your result and plan.",
    consentPartners:
      "Share my details and answers with partners so they can offer me relevant products. I can withdraw this anytime.",
    cta: "Continue",
    codeTitle: "Enter your code", // [NEW]
    codeBody: (email: string) => `We sent a 6-digit code to ${email}. It keeps you in this browser.`, // [NEW]
    codeLabel: "6-digit code", // [NEW]
    resend: "Send a new code", // [NEW]
    changeEmail: "Use a different email", // [NEW]
    codeWrong: "That code didn't work. Check it or send a new one.", // [NEW]
    consentHeading: "Your choices", // [NEW]
    errorName: "Add your name.",
    errorEmail: "That email doesn't look right.",
    errorConsent: "Tick this to continue — we need it to show your result.",
    exists: "You already have an account. Sign in instead.",
  },
  signin: {
    title: "Welcome back",
    subline: "Enter your email and we'll send you a code.",
    cta: "Send my code",
    noAccount: "New here?",
    createAccount: "Create an account",
    noUser: "We couldn't find that email. Create an account instead.",
  },
  quiz: {
    progress: (n: number, total: number) => `Question ${n} of ${total}`,
    pay: {
      prompt: "What lands in your account each month?",
      hint: "Monthly, after deductions. Rough is fine.", // [NEW]
      error: "Add a monthly amount.",
    },
    housing: {
      prompt: "What do you pay for a roof?",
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
    home: {
      prompt: "Where's home? (optional)",
      search: "Search countries", // [NEW]
      skip: "Skip",
      cta: "See my result", // [NEW]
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
      home: (country: string) => `Your pay in ${country}`,
      addHome: "Add your home country",
      fxNote: (source: string) => `Indicative conversion · ${source}`,
    },
    benchmarks: "Based on published benchmarks.",
    disclaimer:
      "Indicative only. Not financial advice. Based on published benchmarks. We store your answers with your account so we can send your result and plan. You can ask us to delete them anytime.", // [UPDATED]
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
  account: {
    title: "Your account",
    partnersOn: "You're sharing your details with partners.",
    partnersOff: "You're not sharing your details with partners.",
    withdraw: "Stop sharing with partners",
    grant: "Share with partners",
    deleteTitle: "Delete my data",
    deleteBody:
      "Ask us to delete your account and quiz answers. Deletion is handled by our team for now, not instantly.",
    deleteCta: "Request deletion",
    deleteDone: "Request recorded. We'll delete your account and answers and confirm by email.",
    signedOut: "You're signed out.",
  },
  privacy: {
    title: "Privacy policy",
    draft: "DRAFT — pending review by a UAE lawyer (PDPL, Federal Decree-Law 45/2021).",
    sections: [
      {
        h: "What we collect",
        p: "Your name, email, your quiz answers, the result we calculate from them, your language choice and your consent choices. If you ask for your plan on WhatsApp, we also collect that number.",
      },
      {
        h: "Why",
        p: "To create your account, calculate and show your result, and send your result or plan when you ask. We share your details with partners only if you ticked the separate partners box — and you can withdraw that anytime.",
      },
      {
        h: "Where it's stored",
        p: "In our database hosted by Supabase, and our website is hosted by Vercel. We'll list any other processors here.",
      },
      {
        h: "Your choices",
        p: "You can stop partner sharing or ask us to delete your account and answers from your account page.",
      },
      {
        h: "Not advice",
        p: "Results are indicative, based on published benchmarks. They are not financial advice.",
      },
      {
        h: "No selling",
        p: "We don't sell or share your personal data with partners unless your optional partner consent is currently on.",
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
