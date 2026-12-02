/**
 * Arabic copy deck. Spec lines are from the brief; everything marked [NEW] is a
 * DRAFT and NEEDS NATIVE GULF-ARABIC REVIEW before launch.
 */
import type { Messages } from "./en";

export const ar: Messages = {
  meta: {
    title: "TEO — وين واقف فعلاً في دبي؟",
    description: "6 أسئلة. 40 ثانية. فحص واقعي لراتبك في دبي.", // [NEW]
  },
  common: {
    continue: "متابعة",
    back: "رجوع", // [NEW]
    skip: "تخطي",
    privacy: "سياسة الخصوصية",
    account: "حسابك", // [NEW]
    signOut: "تسجيل الخروج", // [NEW]
    loading: "لحظة…", // [NEW]
    previewMode: "وضع المعاينة — الحسابات غير مفعّلة بعد، ولا يتم حفظ أي شيء.", // [NEW]
    error: "صار خطأ. حاول مرة ثانية.", // [NEW]
  },
  landing: {
    headline: "وين واقف فعلاً في دبي؟",
    subline: "6 أسئلة. 40 ثانية. إجاباتك تبقى خاصة.", // [NEW; NEEDS REVIEW]
    cta: "ابدأ",
    haveAccount: "عندك حساب؟", // [NEW]
    signIn: "سجّل دخولك", // [NEW]
  },
  signup: {
    title: "أنشئ حسابك",
    subline: "الاسم والبريد، وبعدها الأسئلة الستة.",
    name: "اسمك",
    email: "البريد الإلكتروني",
    consentService: "سنستخدم اسمك وبريدك وإجاباتك لإرسال نتيجتك وخطتك.",
    consentPartners: "يمكنكم مشاركة بياناتي وإجاباتي مع شركاء لتقديم عروض مناسبة لي. يمكنني سحب الموافقة في أي وقت.",
    cta: "متابعة",
    codeTitle: "اكتب الرمز", // [NEW]
    codeBody: (email: string) => `أرسلنا رمز من 6 أرقام إلى ${email}. يخليك في نفس المتصفح.`, // [NEW]
    codeLabel: "رمز من 6 أرقام", // [NEW]
    resend: "أرسل رمز جديد", // [NEW]
    changeEmail: "استخدم بريد ثاني", // [NEW]
    codeWrong: "الرمز ما زبط. تأكد منه أو اطلب رمز جديد.", // [NEW]
    consentHeading: "خياراتك", // [NEW]
    errorName: "اكتب اسمك.", // [NEW]
    errorEmail: "البريد الإلكتروني غير صحيح.", // [NEW]
    errorConsent: "لازم توافق هنا عشان نعرض نتيجتك.", // [NEW]
    exists: "عندك حساب من قبل. سجّل دخولك.", // [NEW]
  },
  signin: {
    // [NEW]
    title: "هلا فيك من جديد",
    subline: "اكتب بريدك ونرسل لك رمز.",
    cta: "أرسل الرمز",
    noAccount: "جديد هنا؟",
    createAccount: "أنشئ حساب",
    noUser: "ما لقينا هذا البريد. أنشئ حساب بدلاً من ذلك.",
  },
  quiz: {
    progress: (n: number, total: number) => `سؤال ${n} من ${total}`, // [NEW]
    pay: {
      prompt: "كم يوصل حسابك كل شهر؟",
      hint: "شهرياً بعد الخصومات. تقريباً يكفي.", // [NEW]
      error: "اكتب مبلغ شهري.", // [NEW]
    },
    housing: {
      prompt: "كم تدفع على السكن؟",
      hint: "الإيجار الشهري أو حصتك منه.", // [NEW]
      companyHint: "سكن الشركة؟ خلّها 0 أو اكتب مساهمتك.", // [NEW]
      chips: { company_provides: "السكن من الشركة", shared_room: "غرفة مشتركة" },
      error: "اكتب إيجارك الشهري، أو اختر السكن من الشركة.", // [NEW]
    },
    dependents: {
      prompt: "مين يعتمد عليك؟",
      options: { just_me: "بس أنا", partner: "شريك/ة", kids: "أطفال", family_home: "أهل في البلد" },
    },
    sendSave: {
      prompt: "كم يبقى أو يروح لأهلك؟",
      options: {
        almost_nothing: "تقريباً ولا شي",
        a_little: "شوي",
        a_good_chunk: "جزء كبير",
        most: "أغلب اللي يتبقى",
      }, // [NEW]
    },
    spend: {
      prompt: "وين تروح باقي الفلوس؟",
      options: {
        rent: "الإيجار",
        school: "المدرسة",
        car: "السيارة",
        going_out: "الطلعات",
        family: "العائلة",
        shopping: "التسوق",
      }, // [NEW]
    },
    home: {
      prompt: "وين بلدك؟ (اختياري)",
      search: "ابحث عن دولة", // [NEW]
      skip: "تخطي",
      cta: "شوف نتيجتي", // [NEW]
    },
  },
  reveal: {
    beats: ["نحسب دراهمك…", "نشوف الإيجار…", "نحدد فئتك…"],
    skip: "تخطي",
  },
  result: {
    youAre: "أنت", // [NEW]
    share: "شاركها",
    tiles: {
      moneyLeft: "يتبقى لك كل شهر", // [NEW]
      housingShare: "من راتبك على السكن", // [NEW]
      home: (country: string) => `راتبك بعملة ${country}`, // [NEW]
      addHome: "أضف بلدك", // [NEW]
      fxNote: (source: string) => `تحويل تقريبي · ${source}`, // [NEW]
    },
    benchmarks: "بناءً على مؤشرات منشورة.", // [NEW]
    disclaimer:
      "للاسترشاد فقط. ليست نصيحة مالية. بناءً على مؤشرات منشورة. نحتفظ بإجاباتك مع حسابك لنرسل لك نتيجتك وخطتك. يمكنك طلب حذفها في أي وقت.",
    retake: "أعد الاختبار", // [NEW]
    shareText: (tier: string) => `أنا ${tier} في دبي. وأنت وين واقف؟`, // [NEW]
    copied: "تم نسخ الرابط", // [NEW]
  },
  tiers: {
    // Names from the brief (UNCONFIRMED); verdicts & captions are [NEW; NEEDS NATIVE REVIEW].
    survivor: { name: "الصامد", verdict: "كل درهم محسوب. وهذي مهارة.", caption: "دبي على الصعب. وباقي هنا." },
    striver: { name: "المكافح", verdict: "تبني شي، راتب ورا راتب.", caption: "طالع. على مهل. بثبات." },
    saver: { name: "المدّخر", verdict: "تجمع بهدوء والناس في البرنش.", caption: "نسبة توفيري تسلّم عليكم." },
    quiet_wealth: { name: "ثروة هادئة", verdict: "ما يحتاج يقولها.", caption: "بدون استعراض. أرقام وبس." },
    dubai_flex: { name: "فلكس دبي", verdict: "عايش البطاقة البريدية. وعارف سعرها.", caption: "إيه، أعرف كم سعر البرنش." },
    dreamer: { name: "الحالم", verdict: "أحلامك أكبر من الراتب. والخطة بتساعد.", caption: "أحلام كبيرة. وخطط أكبر جاية." },
  },
  account: {
    // [NEW] whole page
    title: "حسابك",
    partnersOn: "أنت تشارك بياناتك مع الشركاء.",
    partnersOff: "أنت لا تشارك بياناتك مع الشركاء.",
    withdraw: "أوقف المشاركة مع الشركاء",
    grant: "شارك مع الشركاء",
    deleteTitle: "احذف بياناتي",
    deleteBody: "اطلب حذف حسابك وإجاباتك. الحذف يتم حالياً عن طريق فريقنا، وليس فورياً.",
    deleteCta: "اطلب الحذف",
    deleteDone: "تم تسجيل طلبك. سنحذف حسابك وإجاباتك ونأكد لك بالبريد.",
    signedOut: "تم تسجيل خروجك.",
  },
  privacy: {
    // [NEW] whole page — DRAFT, needs legal + native review
    title: "سياسة الخصوصية",
    draft: "مسودة — بانتظار مراجعة محامٍ في الإمارات (قانون حماية البيانات الشخصية، المرسوم بقانون اتحادي رقم 45 لسنة 2021).",
    sections: [
      {
        h: "ما نجمعه",
        p: "اسمك وبريدك الإلكتروني وإجاباتك على الاختبار والنتيجة التي نحسبها منها ولغتك وخيارات موافقتك. إذا طلبت خطتك على واتساب نجمع رقمك أيضاً.",
      },
      {
        h: "لماذا",
        p: "لإنشاء حسابك وحساب نتيجتك وعرضها وإرسال نتيجتك أو خطتك عند طلبك. لا نشارك بياناتك مع الشركاء إلا إذا وافقت في الخانة المنفصلة، ويمكنك سحب ذلك في أي وقت.",
      },
      {
        h: "أين تُحفظ",
        p: "في قاعدة بياناتنا المستضافة لدى Supabase، وموقعنا مستضاف لدى Vercel. سنذكر هنا أي جهات معالجة أخرى.",
      },
      {
        h: "خياراتك",
        p: "يمكنك إيقاف المشاركة مع الشركاء أو طلب حذف حسابك وإجاباتك من صفحة حسابك.",
      },
      {
        h: "ليست نصيحة",
        p: "النتائج تقريبية وبناءً على مؤشرات منشورة، وليست نصيحة مالية.",
      },
      {
        h: "لا نبيع بياناتك",
        p: "لا نبيع بياناتك الشخصية ولا نشاركها مع الشركاء إلا إذا كانت موافقتك الاختيارية مفعّلة حالياً.",
      },
    ],
  },
};
