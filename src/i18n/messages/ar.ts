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
    loading: "لحظة…", // [NEW]
    previewMode: "وضع المعاينة — قاعدة البيانات غير متصلة بعد، ولا يتم حفظ أي شيء.", // [NEW]
    error: "صار خطأ. حاول مرة ثانية.", // [NEW]
  },
  landing: {
    headline: "وين واقف فعلاً في دبي؟",
    subline: "6 أسئلة. 40 ثانية. إجاباتك تبقى خاصة.", // [NEW; NEEDS REVIEW]
    cta: "ابدأ",
  },
  gate: {
    // [NEW; DRAFT — NEEDS NATIVE GULF-ARABIC REVIEW]
    headline: "فئتك جاهزة.",
    sub: "افتح نتيجتك الكاملة + دليل مجاني: 5 جمل تخليك تاخذ راتب أعلى في مقابلتك الجاية في دبي.",
    firstName: "اسمك الأول",
    email: "البريد الإلكتروني",
    cta: "افتح نتيجتي",
    consentResult: "أرسلوا لي نتيجتي ودليل المقابلة.",
    consentRecruiters: "اسمحوا لمسؤولي توظيف مختارين يشوفون ملفي ويرسلون لي عروض شغل براتب أعلى. أقدر أوقف هذا في أي وقت.",
    never: "ما نعرض اسمك أو راتبك للعامة أبداً.",
    skip: "تخطي — اعرض فئتي بس",
    errorName: "اكتب اسمك الأول.",
    errorEmail: "البريد الإلكتروني غير صحيح.",
    blurredLabel: "نتيجتك، مقفلة",
  },
  limited: {
    // [NEW; DRAFT — NEEDS NATIVE REVIEW]
    title: "تبي أرقامك؟",
    body: "افتح المبلغ اللي يتبقى لك، ونسبة السكن، ودليل المقابلة المجاني.",
    cta: "افتح أرقامي",
  },
  preferences: {
    // [NEW; DRAFT — NEEDS NATIVE REVIEW]
    title: "تفضيلاتك",
    hello: (name: string) => `هلا ${name}.`,
    on: "مسؤولو التوظيف يقدرون يشوفون ملفك ويرسلون لك عروض شغل.",
    off: "مسؤولو التوظيف ما يقدرون يشوفون ملفك.",
    turnOff: "أوقف عروض التوظيف",
    turnOn: "فعّل عروض التوظيف",
    saved: "تم الحفظ.",
    invalid: "هذا الرابط غير صالح أو منتهي.",
    preview: "وضع المعاينة — ما نقدر نحفظ التفضيلات بعد.",
    manage: "إدارة تفضيلاتك",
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
      "للاسترشاد فقط. ليست نصيحة مالية. بناءً على مؤشرات منشورة. عند فتح نتيجتك نحتفظ بإجاباتك مع بريدك لنرسل لك نتيجتك والدليل. يمكنك طلب حذفها في أي وقت.", // [UPDATED; NEEDS REVIEW]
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
  privacy: {
    // [NEW] whole page — DRAFT, needs legal + native review
    title: "سياسة الخصوصية",
    draft: "مسودة — بانتظار مراجعة محامٍ في الإمارات (قانون حماية البيانات الشخصية، المرسوم بقانون اتحادي رقم 45 لسنة 2021).",
    sections: [
      {
        h: "ما نجمعه",
        p: "فقط إذا فتحت نتيجتك: اسمك الأول وبريدك وإجاباتك والفئة التي نحسبها منها ولغتك وخيارات موافقتك. إذا تخطيت لا نحفظ شيئاً.",
      },
      {
        h: "لماذا",
        p: "لإرسال نتيجتك ودليل المقابلة. لا يرى مسؤولو التوظيف ملفك إلا إذا اخترت الخانة الاختيارية المنفصلة، ويمكنك إيقاف ذلك في أي وقت من الرابط في رسالتنا. لا نعرض اسمك أو راتبك للعامة أبداً.",
      },
      {
        h: "أين تُحفظ",
        p: "في قاعدة بياناتنا المستضافة لدى Supabase، وموقعنا مستضاف لدى Vercel. سنذكر هنا أي جهات معالجة أخرى.",
      },
      {
        h: "خياراتك",
        p: "استخدم رابط التفضيلات في رسالتنا لإيقاف عروض التوظيف، أو راسلنا لحذف بياناتك.",
      },
      {
        h: "ليست نصيحة",
        p: "النتائج تقريبية وبناءً على مؤشرات منشورة، وليست نصيحة مالية.",
      },
      {
        h: "لا نبيع بياناتك",
        p: "لا نبيع بياناتك، ولا نشاركها مع مسؤولي التوظيف إلا إذا كانت موافقتك الاختيارية مفعّلة حالياً.",
      },
    ],
  },
};
