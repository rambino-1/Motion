/**
 * Styleguide-only copy. Moves into the real i18n dictionaries in Phase 3.
 * Arabic marked NEW is a draft and needs native Gulf-Arabic review.
 */
import type { TierId } from "@/design/tokens";

export const COPY = {
  en: {
    title: "Styleguide",
    subtitle: "Phase 2 · design system for review",
    reduceMotion: "Reduce motion",
    sections: {
      colour: "Colour",
      tiers: "Tier accents",
      type: "Type",
      buttons: "Buttons",
      glass: "Glass cards",
      answers: "Answer rows",
      chips: "Chips",
      fields: "Fields",
      dirham: "Dirham amount",
      progress: "Progress bar",
      motion: "Motion",
    },
    palette: {
      background: "Background",
      soft: "Soft section",
      ink: "Ink",
      grey: "Grey",
      pink: "Brand pink",
      glass: "Glass fill",
    },
    proposed: "PROPOSED",
    proposedNote:
      "Placeholder tier colours, awaiting your approval. Pink is never a tier colour. Text colour is picked for ≥ 4.5:1 contrast.",
    contrast: "contrast",
    headline: "Where do you really stand in Dubai?",
    subline: "6 questions. 40 seconds. Your answers stay private.",
    bodySample:
      "Body copy is a clean grotesk, sized for small phones. Tight budgets are resourceful, not sad.",
    longName: "Long tier name test",
    start: "Start",
    continue: "Continue",
    skip: "Skip",
    disabled: "Disabled",
    glassTitle: "Frosted glass",
    glassBody: "60% white, backdrop blur, 1px white border, 24px radius.",
    whoPrompt: "Who's counting on you?",
    who: [
      { value: "just_me", label: "Just me", emoji: "🙋" },
      { value: "partner", label: "Partner", emoji: "🧑‍🤝‍🧑" },
      { value: "kids", label: "Kids", emoji: "🧒" },
      { value: "family_home", label: "Family back home", emoji: "🏠" },
    ],
    housingPrompt: "What do you pay for a roof?",
    housingChips: ["Company provides", "Shared room"],
    spendPrompt: "Where does the rest go?",
    spendChips: ["Rent", "School", "Car", "Going out", "Family", "Shopping"],
    name: "Your name",
    email: "Email",
    emailError: "That email doesn't look right.",
    payPrompt: "What lands in your account each month?",
    payHint: "Monthly, after tax. Rough is fine.",
    dirhamNote:
      "PLACEHOLDER symbol — replace with official Central Bank of the UAE artwork before launch. Always left of the number, numeral height, min 12px.",
    question: "Question",
    of: "of",
    back: "Back",
    next: "Next",
    motionNote:
      "Questions slide in from the reading direction. With reduce-motion on (system setting or the toggle above), transitions become instant.",
    beats: ["Counting your dirhams…", "Checking the rent…", "Sorting your tier…"],
  },
  ar: {
    title: "دليل التصميم",
    subtitle: "المرحلة 2 · نظام التصميم للمراجعة",
    reduceMotion: "تقليل الحركة",
    sections: {
      colour: "الألوان",
      tiers: "ألوان الفئات",
      type: "الخطوط",
      buttons: "الأزرار",
      glass: "بطاقات زجاجية",
      answers: "خيارات الإجابة",
      chips: "الوسوم",
      fields: "الحقول",
      dirham: "مبلغ بالدرهم",
      progress: "شريط التقدم",
      motion: "الحركة",
    },
    palette: {
      background: "الخلفية",
      soft: "قسم فاتح",
      ink: "الحبر",
      grey: "رمادي",
      pink: "وردي العلامة",
      glass: "تعبئة زجاجية",
    },
    proposed: "مقترح",
    proposedNote:
      "ألوان مبدئية للفئات بانتظار موافقتك. الوردي ليس لون أي فئة. لون النص مختار لتباين لا يقل عن \u20664.5:1\u2069.",
    contrast: "تباين",
    headline: "وين واقف فعلاً في دبي؟",
    subline: "6 أسئلة. 40 ثانية. إجاباتك تبقى خاصة.",
    bodySample: "نص المحتوى بخط واضح ومقاس مناسب للجوالات الصغيرة. الميزانية المحدودة ذكاء، مو حزن.",
    longName: "اختبار اسم فئة طويل",
    start: "ابدأ",
    continue: "متابعة",
    skip: "تخطي",
    disabled: "غير متاح",
    glassTitle: "زجاج مصنفر",
    glassBody: "أبيض بنسبة 60٪، ضبابية خلفية، إطار أبيض 1px، زوايا 24px.",
    whoPrompt: "مين يعتمد عليك؟",
    who: [
      { value: "just_me", label: "بس أنا", emoji: "🙋" },
      { value: "partner", label: "شريك/ة", emoji: "🧑‍🤝‍🧑" },
      { value: "kids", label: "أطفال", emoji: "🧒" },
      { value: "family_home", label: "أهل في البلد", emoji: "🏠" },
    ],
    housingPrompt: "كم تدفع على السكن؟",
    housingChips: ["السكن من الشركة", "غرفة مشتركة"],
    spendPrompt: "وين تروح باقي الفلوس؟",
    spendChips: ["الإيجار", "المدرسة", "السيارة", "الطلعات", "العائلة", "التسوق"],
    name: "اسمك",
    email: "البريد الإلكتروني",
    emailError: "البريد الإلكتروني غير صحيح.",
    payPrompt: "كم يوصل حسابك كل شهر؟",
    payHint: "شهرياً، تقريباً يكفي.",
    dirhamNote:
      "رمز مؤقت — يُستبدل بالتصميم الرسمي من مصرف الإمارات المركزي قبل الإطلاق. دائماً يسار الرقم، بارتفاع الأرقام، 12px كحد أدنى.",
    question: "سؤال",
    of: "من",
    back: "رجوع",
    next: "التالي",
    motionNote:
      "الأسئلة تدخل من اتجاه القراءة. عند تفعيل تقليل الحركة (من إعدادات الجهاز أو الزر أعلاه) تصبح الانتقالات فورية.",
    beats: ["نحسب دراهمك...", "نشوف الإيجار...", "نحدد فئتك..."],
  },
} as const;

/** Tier names (spec §6) and verdicts. Arabic verdicts are NEW drafts: NEEDS NATIVE REVIEW. */
export const TIER_COPY: Record<TierId, { en: { name: string; verdict: string }; ar: { name: string; verdict: string } }> = {
  survivor: {
    en: { name: "Survivor", verdict: "Every dirham accounted for. That takes skill." },
    ar: { name: "الصامد", verdict: "كل درهم محسوب. وهذي مهارة." },
  },
  striver: {
    en: { name: "Striver", verdict: "Building something, one payslip at a time." },
    ar: { name: "المكافح", verdict: "تبني شي، راتب ورا راتب." },
  },
  saver: {
    en: { name: "Saver", verdict: "Quietly stacking while others brunch." },
    ar: { name: "المدّخر", verdict: "تجمع بهدوء والناس في البرنش." },
  },
  quiet_wealth: {
    en: { name: "Quiet Wealth", verdict: "Doesn't need to say it." },
    ar: { name: "ثروة هادئة", verdict: "ما يحتاج يقولها." },
  },
  dubai_flex: {
    en: { name: "Dubai Flex", verdict: "Living the postcard. Knows the price." },
    ar: { name: "فلكس دبي", verdict: "عايش البطاقة البريدية. وعارف سعرها." },
  },
  dreamer: {
    en: { name: "Dreamer", verdict: "Dreams bigger than the payslip. A plan will help." },
    ar: { name: "الحالم", verdict: "أحلامك أكبر من الراتب. والخطة بتساعد." },
  },
};
