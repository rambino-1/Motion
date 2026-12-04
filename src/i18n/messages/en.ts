/**
 * English copy deck. Every user-facing string lives here (and in ar.ts).
 * Archetype names, lines, tiles and flow copy are from the MyVibe briefs (3 Dec 2026).
 * Lines marked [NEW] were drafted during the build and are not in the briefs.
 */
import type { ArchetypeId } from "@/lib/vibe/archetypes";

type Vibe = {
  name: string;
  line: string;
  identity: string;
  /** Q1 tile: label + flavor line. */
  friday: { label: string; flavor: string };
  /** Q2 tile: label + flavor line. */
  bonus: { label: string; flavor: string };
  /** Three place types for the share card. No prices, no budget words. */
  places: [string, string, string];
  /** Private "ways in" list. */
  ways: { free: string; treat: string };
  /** Compare line fragment, e.g. "You posted it, Sara found it first." [NEW] */
  pair: string;
};

const vibes: Record<ArchetypeId, Vibe> = {
  operator: {
    name: "The Operator",
    line: "Dubai runs on my schedule.",
    identity: "Plans everything, knows every shortcut, gets it done.",
    friday: { label: "Inbox zero by 10", flavor: "Errands done, week planned, then I relax." },
    bonus: { label: "Upgrade the setup", flavor: "A better laptop, a better chair, a better system." },
    places: ["Kite Beach run", "Library desk", "Coworking day"],
    ways: {
      free: "Sunrise run at Kite Beach, then a work session at the Mohammed Bin Rashid Library",
      treat: "A day pass at a coworking space",
    },
    pair: "planned it",
  },
  rainmaker: {
    name: "The Rainmaker",
    line: "Every room I walk into gets busier.",
    identity: "The connector who turns a coffee into a deal and a stranger into a friend.",
    friday: { label: "Coffee with a contact", flavor: "One flat white turns into three intros." },
    bonus: { label: "Back a side hustle", flavor: "Money should make more money." },
    places: ["Founder meetup", "Coffee bar", "DIFC lunch"],
    ways: { free: "Founder meetups and talks around the city", treat: "A business lunch in DIFC" },
    pair: "brought half the room",
  },
  tastemaker: {
    name: "The Tastemaker",
    line: "If I posted it, it's already booked.",
    identity: "Their taste sets the trend: the place, the look, the playlist everyone copies a month later.",
    friday: { label: "New opening, first in line", flavor: "The gallery, the pop-up, the place nobody's heard of yet." },
    bonus: { label: "Buy from a local creator", flavor: "Art, design, something with a story." },
    places: ["Alserkal Avenue", "Opening night", "First-week table"],
    ways: { free: "Opening night of a new exhibition at Alserkal Avenue", treat: "A table in a new restaurant's first week" },
    pair: "posted it",
  },
  insider: {
    name: "The Insider",
    line: "No reservation needed. They know me.",
    identity: "The one with access: the name at the door, friend of the owner, in the room before it's public.",
    friday: { label: "The spot locals keep quiet", flavor: "Breakfast where the owner knows my order." },
    bonus: { label: "Unlock the access", flavor: "The membership, the invite, the guest list." },
    places: ["Dubai Design District", "Launch night", "Chef's table"],
    ways: { free: "Community events and launches at Dubai Design District", treat: "A chef's table or a members' club day pass" },
    pair: "got us in",
  },
  anchor: {
    name: "The Anchor",
    line: "Every plan starts with me.",
    identity: "The one the whole group orbits; hosts, holds it together, never left out.",
    friday: { label: "Hosting the crew", flavor: "My place, everyone's invited, I've got the food covered." },
    bonus: { label: "Treat the people I love", flavor: "Dinner's on me, and flights home for family." },
    places: ["Zabeel Park", "Long table", "Game night"],
    ways: { free: "A barbecue at Zabeel Park, in the grill areas (park entry)", treat: "Hosting the long table at a Friday brunch, per head" },
    pair: "fed everyone",
  },
  night_owl: {
    name: "Night Owl",
    line: "Dubai looks better after midnight.",
    identity: "Comes alive when the city lights up.",
    friday: { label: "Sleep in, out till late", flavor: "The day starts at sunset for me." },
    bonus: { label: "One big night out", flavor: "The best table in the city, just once." },
    places: ["Dubai Fountain", "Marina walk", "Late dinner"],
    ways: { free: "The Dubai Fountain show and a late Marina walk", treat: "A late dinner with a city view" },
    pair: "kept it going till 2",
  },
  sun_seeker: {
    name: "Sun Seeker",
    line: "Permanent tan. Zero regrets.",
    identity: "Wherever the sun is, every weekend.",
    friday: { label: "Beach by 9", flavor: "Towel down at Kite Beach before it gets crowded." },
    bonus: { label: "Book a beach weekend", flavor: "Sun, sea and a sunbed I paid for." },
    places: ["Kite Beach", "JBR", "Sea day"],
    ways: { free: "The open beach at Kite Beach or JBR", treat: "A beach-club day pass (minimum spend)" },
    pair: "found the sun",
  },
  pathfinder: {
    name: "The Pathfinder",
    line: "I was there before it trended.",
    identity: "Finds the hidden spot first; everyone else follows.",
    friday: { label: "Hatta road trip", flavor: "Wadi, trail, somewhere new on the map." },
    bonus: { label: "Book a trip nobody's taken", flavor: "Georgia, Oman, somewhere off the list." },
    places: ["Hatta trails", "Al Fahidi lanes", "Desert sunrise"],
    ways: { free: "Hatta trails, or getting lost in Al Fahidi", treat: "A sunrise hot-air balloon over the desert" },
    pair: "found it first",
  },
};

export const en = {
  meta: {
    title: "MyVibe — What's your Dubai vibe?",
    description: "7 questions. 40 seconds. Find your Dubai vibe, then see what your friends are.",
    friendTitle: (name: string | null, vibe: string) => (name ? `${name} is ${vibe}. What's yours?` : `${vibe}. What's yours?`),
  },
  common: {
    continue: "Continue",
    back: "Back",
    skip: "Skip",
    privacy: "Privacy",
    loading: "One sec…",
    previewMode: "Preview mode — the database isn't connected yet, nothing is saved.",
    error: "Something went wrong. Please try again.",
    start: "Find my vibe",
  },
  landing: {
    headline: "What's your Dubai vibe?",
    subline: "7 questions. 40 seconds. Your numbers stay on your phone.",
    friend: (name: string | null, vibe: string) => (name ? `${name} is ${vibe}.` : `Your friend is ${vibe}.`),
    friendAsk: "What's yours?",
    crew: (n: number) => `${n} in this crew so far. Find your vibe and join.`, // [NEW]
  },
  quiz: {
    progress: (n: number, total: number) => `Question ${n} of ${total}`,
    optional: "Optional", // [NEW]
    lock: "Only for your private reality check. Never on your card.",
    pay: {
      prompt: "What lands in your account each month?",
      hint: "Rough is fine.",
      error: "Add a monthly amount (0 is fine).",
    },
    housing: {
      prompt: "What do you pay for rent?",
      hint: "Monthly rent, or your share of it.", // [NEW]
      companyHint: "Company housing? Leave it at 0, or add what you chip in.", // [NEW]
      chips: { company_provides: "Company provides", shared_room: "Shared room" },
      error: "Add your monthly rent, or tick Company provides.",
    },
    dependents: {
      prompt: "Who's counting on you?",
      options: { just_me: "Just me", partner: "Partner", kids: "Kids", family_home: "Family back home" },
    },
    sendSave: {
      prompt: "How much stays or goes home?",
      hintAmounts: "Out of what's left after rent.", // [NEW]
      aboutPrefix: "About",
      about: (amount: string) => `About AED ${amount}`,
      options: {
        almost_nothing: "Almost nothing",
        a_little: "A little",
        a_good_chunk: "A good chunk",
        most: "Most of what's left",
      },
    },
    friday: { prompt: "It's a free Friday in Dubai. What's the plan?" },
    bonus: { prompt: "A bonus just landed. What's your move?" },
    home: {
      prompt: "Where's home?",
      hint: "Shows what your pay is worth back home. Only on your screen.", // [NEW]
      skip: "Skip this one", // [NEW]
    },
  },
  reveal: {
    beats: ["Reading your Friday…", "Mixing your vibe…", "Almost there…"],
    skip: "Skip",
  },
  vibes,
  result: {
    youAre: "Your Dubai vibe",
    yourVibe: "My Dubai vibe", // card label [NEW]
    shareCta: "Share it",
    shareText: (vibe: string) => `My Dubai vibe: ${vibe}. What's yours?`,
    shareStory: "Share to Story", // [NEW]
    storySaved: "Image saved. Open Instagram and add it to your Story.", // [NEW]
    wrapped: {
      kicker: "MY VIBE",
      tab: (name: string) => `MY VIBE 2026 · ${name}`,
      friday: "FRIDAY",
      bonus: "BONUS MOVE",
      yourFriday: "YOUR FRIDAY",
      compareTitle: "Bring a friend",
      compareBody: "Put your card next to theirs.",
      compareCta: "Compare",
    },
    saveStory: "Save Story image", // [NEW]
    saveSquare: "Save 4:5 image", // [NEW]
    whatsapp: "Send on WhatsApp", // [NEW]
    tiktok: "TikTok", // [NEW]
    tiktokSaved: "Story image saved. The moving clip isn't ready yet, so post this still.", // [NEW]
    copyLink: "Copy link", // [NEW]
    copied: "Link copied",
    nameLabel: "Your first name on links (optional)", // [NEW]
    nameHint: "So friends see who sent it. Nothing else goes in the link.", // [NEW]
    private: {
      title: "Just for you",
      see: "See my private check",
      sub: "Private. Never on your card.",
      moneyLeft: "Left each month",
      moneyLeftNote: "After rent and what you send or save.", // [NEW]
      moneyLeftTight: "Rent and send-home add up to more than your pay. Worth a second look at the numbers.", // [NEW]
      housingShare: "Of your pay on rent",
      home: (country: string) => `Your pay in ${country}`, // [NEW]
      homeNote: (provider: string, date: string) => `At the ${date} rate (${provider}). Prices back home differ, so it's a rough guide.`, // [NEW]
      homeAdd: "Add your home country", // [NEW]
      homeUnavailable: "Exchange rate unavailable right now.", // [NEW]
    },
    ways: {
      title: "Ways in",
      sub: "From the free option to the treat.", // [NEW]
      free: "Way in", // [NEW]
      treat: "Treat", // [NEW]
      priceFree: "Free",
      priceFrom: "From",
      priceUnknown: "Price not confirmed", // [NEW]
      pricesVary: "Prices vary, check before you go", // [NEW]
      perHead: "per person", // [NEW]
      source: "Source", // [NEW]
      checked: (date: string) => `Checked on ${date}`,
    },
    social: {
      title: "Compare vibes", // [NEW]
      compareWith: (name: string | null) => (name ? `Compare with ${name}` : "Compare with your friend"),
      compareFriend: "Compare with a friend", // [NEW]
      pickFriend: "Which vibe did they get?", // [NEW]
      friendName: "Their first name (optional)", // [NEW]
      addToCrew: "Add me to the crew", // [NEW]
      makeCrew: "Make a crew. See everyone's vibe.",
      crewHint: "Send it to your group. Each person adds their vibe and sends it on.", // [NEW]
    },
    retake: "Take it again",
    disclaimer: "Indicative only. Not financial advice. Your numbers stay on your phone unless you choose to save your plan.",
  },
  plan: {
    title: "Want your plan? Send it to me.",
    offerTitle: (vibe: string) => `Get your ${vibe} Dubai plan`,
    offerGeneric: "Get your Dubai plan", // [NEW]
    offerPromise: "The places and what to do next, in one email.", // [NEW]
    sub: "Your vibe, your numbers and your ways in, in one message.", // [NEW]
    needQuiz: "Finish the quiz first, so the plan has your answers.", // [NEW]
    email: "Email",
    whatsapp: "WhatsApp",
    firstName: "First name (optional)",
    emailLabel: "Your email",
    phoneLabel: "Your WhatsApp number",
    phoneHint: "With country code, e.g. +971 50 123 4567", // [NEW]
    consent: "Send me my plan. I agree MyVibe saves my answers and contact to do this. I can delete them anytime.", // [NEW]
    cta: "Send me my plan",
    privacyLine: "We only save what you submit here. No spam, no selling your data.", // [NEW]
    errorEmail: "That email doesn't look right.",
    errorPhone: "That number doesn't look right.",
    done: "Saved. Your plan is on its way.", // [NEW]
    doneUnavailable: "We can't send your plan just yet. Nothing was saved, and your result stays on this phone.", // [NEW]
    manage: "Manage or delete your plan", // [NEW]
  },
  offers: {
    heading: "Offers for you (ads)",
    ad: "Ad",
  },
  compare: {
    you: "You",
    friend: "Your friend", // [NEW]
    /** A name of null means "you". */
    line: (aName: string | null, aPart: string, bName: string | null, bPart: string) => `${aName ?? "You"} ${aPart}, ${bName ?? "you"} ${bPart}.`,
    same: "Same vibe. Twice the plans.", // [NEW]
    shareCta: "Share this pair", // [NEW]
    shareText: (line: string) => `${line} What's your vibe?`,
    yours: "Find your vibe", // [NEW]
    invalid: "This compare link doesn't look right.", // [NEW]
  },
  crew: {
    title: "The crew's vibe", // [NEW]
    count: (n: number) => (n === 1 ? "1 person so far" : `${n} people so far`),
    join: "Find your vibe and join", // [NEW]
    shareCta: "Share the crew link", // [NEW]
    shareText: "Here's our crew's vibe. Add yours:", // [NEW]
    unnamed: "Someone", // [NEW]
    empty: "This crew link is empty.", // [NEW]
    full: "This crew is full.", // [NEW]
  },
  preferences: {
    title: "Your plan",
    hello: (name: string | null) => (name ? `Hi ${name}.` : "Hi."),
    saved: (channel: string) => `We have your plan and your ${channel} contact saved.`, // [NEW]
    delete: "Stop messages and delete my plan", // [NEW]
    deleted: "Done. Your plan and contact are deleted.", // [NEW]
    invalid: "This link isn't valid or has expired.",
    preview: "Saved plans aren't available right now. Nothing from this visit was stored.",
  },
  privacy: {
    title: "Privacy",
    draft: "DRAFT — pending review by a UAE lawyer (PDPL, Federal Decree-Law 45/2021).",
    sections: [
      {
        h: "Your numbers stay on your phone",
        p: "Your answers and your result are worked out in your browser. We don't save them unless you ask us to send your plan.",
      },
      {
        h: "Links carry your vibe only",
        p: "Friend, compare and crew links carry your vibe and, if you add it, your first name. Never your pay, rent or any other answer.",
      },
      {
        h: "If you ask for your plan",
        p: "We save what you submit: your email or WhatsApp number, optional first name, your answers, your vibe, your language and your consent with the time you gave it. We use it only to send your plan.",
      },
      {
        h: "Exchange rate",
        p: "If you add your home country, your browser asks our server for today's rate for that currency only. Your pay never leaves your phone for this.",
      },
      {
        h: "Where it's stored",
        p: "Saved plans are stored in our database hosted by Supabase; the site is hosted by Vercel.",
      },
      {
        h: "Your choices",
        p: "Every plan message has a link to delete your plan and contact. You can also email us to delete your data.",
      },
      {
        h: "Not advice",
        p: "Results are indicative only. They are not financial advice.",
      },
    ],
  },
};

type Widen<T> = T extends string
  ? string
  : T extends (...args: infer A) => infer R
    ? (...args: A) => Widen<R>
    : T extends readonly [infer X, infer Y, infer Z]
      ? [Widen<X>, Widen<Y>, Widen<Z>]
      : T extends readonly (infer U)[]
        ? Widen<U>[]
        : { [K in keyof T]: Widen<T[K]> };

export type Messages = Widen<typeof en>;
