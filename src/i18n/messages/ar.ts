/**
 * Arabic copy deck. Archetype names/lines and flow copy are the brief's drafts;
 * everything marked [NEW] was drafted during the build.
 * ALL OF IT NEEDS NATIVE GULF-ARABIC REVIEW before launch, including feminine forms
 * of the titles (المنظّم، عاشق الشمس، كاشف الطريق are grammatically masculine).
 * Western digits throughout (founder decision).
 */
import type { Messages } from "./en";

const vibes: Messages["vibes"] = {
  operator: {
    name: "المنظّم",
    line: "دبي تمشي على جدولي.",
    identity: "يخطط لكل شي، يعرف كل اختصار، وينجز.", // [NEW]
    friday: { label: "الإيميلات خالصة قبل\u00A010", flavor: "المشاوير خلصت، الأسبوع مرتب، وبعدها أرتاح." }, // [NEW] [needs native Gulf Arabic check]
    bonus: { label: "أطوّر عدّتي", flavor: "لابتوب أحسن، كرسي أحسن، نظام أحسن." }, // [NEW]
    places: ["ركض في كايت بيتش", "مكتب في المكتبة", "يوم في مساحة عمل"], // [NEW]
    ways: {
      free: "ركض الفجر في كايت بيتش، وبعدها جلسة شغل في مكتبة محمد بن راشد", // [NEW]
      treat: "تذكرة يوم في مساحة عمل مشتركة", // [NEW]
    },
    pair: "الخطة", // [NEW]
  },
  rainmaker: {
    name: "صانع الفرص",
    line: "كل مجلس أدخله يصير أحيى.",
    identity: "اللي يحوّل فنجان قهوة لصفقة، والغريب لصديق.", // [NEW]
    friday: { label: "قهوة مع معرفة", flavor: "فلات وايت وحدة تصير ثلاث تعارف." }, // [NEW]
    bonus: { label: "أدعم مشروع جانبي", flavor: "الفلوس لازم تجيب فلوس." }, // [NEW]
    places: ["لقاء مؤسسين", "مقهى", "غدا في DIFC"], // [NEW]
    ways: { free: "لقاءات وجلسات مؤسسين في المدينة", treat: "غدا عمل في DIFC" }, // [NEW]
    pair: "المعارف", // [NEW]
  },
  tastemaker: {
    name: "صانع الذوق",
    line: "إذا نزلتها، صارت محجوزة.",
    identity: "ذوقه يصنع الترند: المكان، الستايل، والبلايليست اللي الكل ينسخه بعد شهر.", // [NEW]
    friday: { label: "افتتاح جديد، أول واحد", flavor: "المعرض، البوب أب، المكان اللي محد سمع فيه." }, // [NEW]
    bonus: { label: "أشتري من مبدع محلي", flavor: "فن، تصميم، شي وراه قصة." }, // [NEW]
    places: ["السركال أفنيو", "ليلة افتتاح", "طاولة أول أسبوع"], // [NEW]
    ways: { free: "ليلة افتتاح معرض جديد في السركال أفنيو", treat: "طاولة في مطعم جديد بأول أسبوع" }, // [NEW]
    pair: "الذوق", // [NEW]
  },
  insider: {
    name: "من أهل الدار",
    line: "ما أحتاج حجز. يعرفوني.",
    identity: "اللي عنده المدخل: اسمه على الباب، صديق المالك، داخل قبل ما ينفتح للناس.", // [NEW]
    friday: { label: "المكان اللي أهل البلد ساكتين عنه", flavor: "فطور عند ناس يعرفون طلبي." }, // [NEW]
    bonus: { label: "أفتح الأبواب", flavor: "العضوية، الدعوة، قائمة الضيوف." }, // [NEW]
    places: ["حي دبي للتصميم", "ليلة إطلاق", "طاولة الشيف"], // [NEW]
    ways: { free: "فعاليات وإطلاقات في حي دبي للتصميم", treat: "طاولة الشيف أو تذكرة يوم في نادي أعضاء" }, // [NEW]
    pair: "المدخل", // [NEW]
  },
  anchor: {
    name: "عمود الشلة",
    line: "كل خطة تبدأ فيني.",
    identity: "اللي الشلة كلها تدور حوله؛ يستضيف ويلم الكل، وما أحد ينترك.", // [NEW]
    friday: { label: "أعزم الشلة", flavor: "عندي في البيت، الكل معزوم، والأكل علي." }, // [NEW]
    bonus: { label: "أدلّع اللي أحبهم", flavor: "العشا علي، وتذاكر للأهل." }, // [NEW]
    places: ["حديقة الزعبيل", "سفرة طويلة", "ليلة ألعاب"], // [NEW]
    ways: { free: "شوي في حديقة الزعبيل بمناطق الشوي (دخول الحديقة)", treat: "تستضيف السفرة الطويلة في برانش الجمعة،\u00A0للشخص" }, // [NEW] [needs native Gulf Arabic check]
    pair: "اللمّة", // [NEW]
  },
  night_owl: {
    name: "سهر المدينة",
    line: "دبي أحلى بعد منتصف الليل.",
    identity: "يصحى لما المدينة تنوّر.", // [NEW]
    friday: { label: "نوم للظهر، وسهر للصبح", flavor: "يومي يبدأ مع الغروب." }, // [NEW]
    bonus: { label: "طلعة كبيرة وحدة", flavor: "أحسن طاولة في المدينة، ولو مرة." }, // [NEW]
    places: ["نافورة دبي", "ممشى المارينا", "عشا متأخر"], // [NEW]
    ways: { free: "عرض نافورة دبي ومشي متأخر في المارينا", treat: "عشا متأخر مع إطلالة على المدينة" }, // [NEW]
    pair: "السهرة", // [NEW]
  },
  sun_seeker: {
    name: "عاشق الشمس",
    line: "سمرة دائمة. وما في ندم.",
    identity: "وين ما كانت الشمس، كل ويكند.", // [NEW]
    friday: { label: "البحر قبل 9", flavor: "الفوطة في كايت بيتش قبل الزحمة." }, // [NEW]
    bonus: { label: "ويكند على البحر", flavor: "شمس، بحر، وكرسي دافع حقه." }, // [NEW]
    places: ["كايت بيتش", "JBR", "يوم بحر"], // [NEW]
    ways: { free: "الشاطئ المفتوح في كايت بيتش أو JBR", treat: "تذكرة يوم في نادي شاطئ (حد أدنى للصرف)" }, // [NEW]
    pair: "الشمس", // [NEW]
  },
  pathfinder: {
    name: "كاشف الطريق",
    line: "وصلت قبل ما يصير ترند.",
    identity: "يلقى المكان المخفي أول؛ والباقي يلحقون.", // [NEW]
    friday: { label: "مشوار لحتا", flavor: "وادي، مسار، ومكان جديد على الخريطة." }, // [NEW]
    bonus: { label: "رحلة محد سواها", flavor: "جورجيا، عُمان، مكان برا القائمة." }, // [NEW]
    places: ["مسارات حتا", "سكك الفهيدي", "شروق الصحراء"], // [NEW]
    ways: { free: "مسارات حتا، أو تضيع في الفهيدي", treat: "منطاد الشروق فوق الصحراء" }, // [NEW]
    pair: "الطريق", // [NEW]
  },
};

export const ar: Messages = {
  meta: {
    title: "MyVibe — وش هي فايبك في دبي؟",
    description: "7 أسئلة. 40 ثانية. اعرف فايبك في دبي، وشوف ربعك وش طلعوا.", // [NEW]
    friendTitle: (name: string | null, vibe: string) => (name ? `${name}: ${vibe}. وأنت؟` : `${vibe}. وأنت؟`), // [NEW]
  },
  common: {
    continue: "متابعة",
    back: "رجوع",
    skip: "تخطي",
    privacy: "الخصوصية",
    loading: "لحظة…",
    previewMode: "وضع المعاينة — قاعدة البيانات غير متصلة بعد، ولا يتم حفظ أي شيء.",
    error: "صار خطأ. حاول مرة ثانية.",
    start: "اعرف فايبي", // [NEW]
  },
  landing: {
    headline: "وش هي فايبك في\u00A0دبي؟", // [needs native Gulf Arabic check]
    subline: "7 أسئلة. 40 ثانية. أرقامك تبقى في جوالك.",
    friend: (name: string | null, vibe: string) => (name ? `${name}: ${vibe}.` : `فايب صديقك: ${vibe}.`), // [NEW]
    friendAsk: "وأنت، وش فايبك؟", // [NEW]
    crew: (n: number) => `في هالشلة ${n} لين الحين. اعرف فايبك وانضم.`, // [NEW]
  },
  quiz: {
    progress: (n: number, total: number) => `سؤال ${n} من ${total}`,
    optional: "اختياري",
    lock: "بس لفحصك الخاص. ما يطلع على بطاقتك أبداً.", // [NEW]
    pay: {
      prompt: "كم يوصل حسابك كل\u00A0شهر؟", // [needs native Gulf Arabic check]
      hint: "الرقم التقريبي يكفي.",
      error: "يُرجى إدخال مبلغ شهري (صفر مقبول).",
    },
    housing: {
      prompt: "كم تدفع إيجار؟",
      hint: "الإيجار الشهري، أو حصتك منه.",
      companyHint: "سكن من الشركة؟ خلّه صفر، أو اكتب اللي تساهم فيه.",
      chips: { company_provides: "سكن من الشركة", shared_room: "غرفة مشتركة" },
      error: "يُرجى إدخال الإيجار الشهري، أو اختيار سكن من الشركة.",
    },
    dependents: {
      prompt: "مين يعتمد عليك؟",
      options: { just_me: "أنا بس", partner: "الشريك", kids: "الأطفال", family_home: "الأهل في البلد" },
    },
    sendSave: {
      prompt: "كم يبقى أو يروح\u00A0لأهلك؟", // [needs native Gulf Arabic check]
      hintAmounts: "من اللي يبقى بعد الإيجار.", // [NEW]
      aboutPrefix: "تقريباً",
      about: (amount: string) => `تقريباً ${amount} درهم`,
      options: {
        almost_nothing: "شبه لا شيء",
        a_little: "شوي",
        a_good_chunk: "جزء كبير",
        most: "أغلب اللي يبقى",
      },
    },
    friday: { prompt: "عندك جمعة فاضية في دبي. وش الخطة؟" },
    bonus: { prompt: "وصلك بونص. وش\u00A0تسوي؟" }, // [needs native Gulf Arabic check]
    home: {
      prompt: "وين بلدك؟",
      hint: "يوريك راتبك كم يسوى في بلدك. على شاشتك بس.", // [NEW]
      skip: "تخطَّ هذا السؤال", // [NEW]
    },
  },
  reveal: {
    beats: ["نقرأ جمعتك…", "نخلط فايبك…", "قربنا…"],
    skip: "تخطي",
  },
  vibes,
  result: {
    youAre: "فايبك في دبي",
    yourVibe: "فايبي في دبي", // [NEW]
    shareCta: "شاركه",
    shareStory: "شارك في الستوري", // [NEW] [needs native Gulf Arabic check]
    storySaved: "انحفظت الصورة. افتح إنستغرام وحطها في الستوري.", // [NEW] [needs native Gulf Arabic check]
    wrapped: {
      kicker: "فايبي",
      tab: (name: string) => `فايبي 2026 · ${name}`, // [needs native Gulf Arabic check]
      friday: "الجمعة",
      bonus: "حركتك", // [needs native Gulf Arabic check]
      yourFriday: "جمعتك",
      compareTitle: "جيب صديق", // [needs native Gulf Arabic check]
      compareBody: "حط بطاقتك جنب بطاقته.", // [needs native Gulf Arabic check]
      compareCta: "قارن",
    },
    shareText: (vibe: string) => `فايبي في دبي: ${vibe}. وأنت؟`, // [NEW]
    saveStory: "احفظ صورة الستوري", // [NEW]
    saveSquare: "احفظ صورة 4:5", // [NEW]
    whatsapp: "أرسل على واتساب", // [NEW]
    tiktok: "تيك توك", // [NEW] [needs native Gulf Arabic check]
    tiktokSaved: "انحفظت صورة الستوري. المقطع المتحرك مو جاهز، فانشر الصورة.", // [NEW] [needs native Gulf Arabic check]
    copyLink: "انسخ الرابط", // [NEW]
    copied: "تم نسخ الرابط",
    nameLabel: "اسمك الأول على الروابط (اختياري)", // [NEW]
    nameHint: "عشان ربعك يعرفون مين أرسل. ما في شي ثاني في الرابط.", // [NEW]
    private: {
      title: "لك بس", // [NEW]
      see: "شوف فحصي الخاص", // [NEW] [needs native Gulf Arabic check]
      sub: "خاص. ما يطلع على بطاقتك أبداً.", // [NEW]
      moneyLeft: "يبقى لك كل شهر",
      moneyLeftNote: "بعد الإيجار واللي ترسله أو تدّخره.", // [NEW]
      moneyLeftTight: "الإيجار واللي ترسله أكثر من راتبك. تستاهل الأرقام نظرة ثانية.", // [NEW]
      housingShare: "من راتبك على الإيجار",
      home: (country: string) => `راتبك في ${country}`, // [NEW]
      homeNote: (provider: string, date: string) => `بسعر ${date} (${provider}). الأسعار في البلد تختلف، فهذا تقدير تقريبي.`, // [NEW]
      homeAdd: "أضف بلدك", // [NEW]
      homeUnavailable: "سعر الصرف غير متوفر الحين.", // [NEW]
    },
    ways: {
      title: "طرق تبدأ فيها", // [NEW]
      sub: "من الخيار المجاني إلى الدلع.", // [NEW]
      free: "البداية", // [NEW]
      treat: "الدلع", // [NEW]
      priceFree: "مجاني",
      priceFrom: "من",
      priceUnknown: "السعر غير مؤكد", // [NEW]
      pricesVary: "الأسعار تتغير، تأكد قبل ما تروح", // [NEW] [needs native Gulf Arabic check]
      perHead: "للشخص", // [NEW]
      source: "المصدر", // [NEW]
      checked: (date: string) => `تم التحقق في ${date}`, // [NEW]
    },
    social: {
      title: "قارن الفايب", // [NEW]
      compareWith: (name: string | null) => (name ? `قارن مع ${name}` : "قارن مع صديقك"), // [NEW]
      compareFriend: "قارن مع صديق", // [NEW] [needs native Gulf Arabic check]
      pickFriend: "اختر الفايب", // [NEW] [needs native Gulf Arabic check]
      friendName: "الاسم الأول (اختياري)", // [NEW] [needs native Gulf Arabic check]
      addToCrew: "ضيفني على الشلة", // [NEW]
      makeCrew: "سوّ شلتك. شوف فايب الكل.",
      crewHint: "أرسله لقروبك. كل واحد يضيف فايبه ويرسله.", // [NEW]
    },
    retake: "أعد الاختبار",
    disclaimer: "للاسترشاد فقط. ليست نصيحة مالية. أرقامك تبقى في جوالك إلا إذا اخترت حفظ خطتك.",
  },
  plan: {
    title: "تبي خطتك؟ أرسلها لي.",
    offerTitle: (vibe: string) => `خذ خطة ${vibe} في دبي`, // [needs native Gulf Arabic check]
    offerGeneric: "خذ خطتك في دبي", // [needs native Gulf Arabic check]
    offerPromise: "الأماكن والخطوة الجاية، في إيميل واحد.", // [NEW] [needs native Gulf Arabic check]
    sub: "فايبك وأرقامك وطرقك، في رسالة وحدة.", // [NEW]
    needQuiz: "كمّل الاختبار أول، عشان الخطة تاخذ إجاباتك.", // [NEW] [needs native Gulf Arabic check]
    email: "إيميل",
    whatsapp: "واتساب",
    firstName: "الاسم الأول (اختياري)",
    emailLabel: "إيميلك",
    phoneLabel: "رقم الواتساب",
    phoneHint: "مع رمز الدولة، مثل ‎+971 50 123 4567", // [NEW]
    consent: "أرسلوا لي خطتي. أوافق أن MyVibe يحفظ إجاباتي وطريقة التواصل لهالغرض، وأقدر أحذفها في أي وقت.", // [NEW]
    cta: "أرسل لي خطتي",
    privacyLine: "نحفظ بس اللي ترسله هنا. بدون إزعاج، وما نبيع بياناتك.", // [NEW]
    errorEmail: "البريد الإلكتروني غير صحيح.",
    errorPhone: "الرقم غير صحيح.", // [NEW]
    done: "تم الحفظ. خطتك في الطريق.", // [NEW]
    doneUnavailable: "ما نقدر نرسل خطتك الحين. ما انحفظ شي، ونتيجتك تبقى في جوالك.", // [NEW] [needs native Gulf Arabic check]
    manage: "إدارة خطتك أو حذفها", // [NEW]
  },
  offers: {
    heading: "عروض لك (إعلانات)",
    ad: "إعلان",
  },
  compare: {
    you: "أنت",
    friend: "صديقك", // [NEW]
    // Noun phrasing keeps the line gender-neutral: "منك الذوق، ومن سارة الطريق."
    line: (aName: string | null, aPart: string, bName: string | null, bPart: string) =>
      `${aName ? `من ${aName}` : "منك"} ${aPart}، و${bName ? `من ${bName}` : "منك"} ${bPart}.`, // [NEW]
    same: "نفس الفايب. والخطط ضعف.", // [NEW]
    shareCta: "شارك الثنائي", // [NEW]
    shareText: (line: string) => `${line} وأنت، وش فايبك؟`, // [NEW]
    yours: "اعرف فايبك", // [NEW]
    invalid: "رابط المقارنة مو صحيح.", // [NEW]
  },
  crew: {
    title: "فايب الشلة", // [NEW]
    count: (n: number) => (n === 1 ? "شخص واحد لين الحين" : `${n} أشخاص لين الحين`), // [NEW]
    join: "اعرف فايبك وانضم", // [NEW]
    shareCta: "شارك رابط الشلة", // [NEW]
    shareText: "هذا فايب شلتنا. ضيف فايبك:", // [NEW]
    unnamed: "واحد من الشلة", // [NEW]
    empty: "رابط الشلة فاضي.", // [NEW]
    full: "الشلة مكتملة.", // [NEW]
  },
  preferences: {
    title: "خطتك",
    hello: (name: string | null) => (name ? `هلا ${name}.` : "هلا."),
    saved: (channel: string) => `خطتك وطريقة تواصلك (${channel}) محفوظة عندنا.`, // [NEW]
    delete: "أوقف الرسائل واحذف خطتي", // [NEW]
    deleted: "تم. انحذفت خطتك وطريقة تواصلك.", // [NEW]
    invalid: "هذا الرابط غير صالح أو منتهي.",
    preview: "الخطط المحفوظة غير متاحة الحين. ما في شي محفوظ من هالزيارة.", // [needs native Gulf Arabic check]
  },
  privacy: {
    title: "الخصوصية",
    draft: "مسودة — بانتظار مراجعة محامٍ في الإمارات (قانون حماية البيانات الشخصية، المرسوم بقانون اتحادي 45/2021).",
    sections: [
      {
        h: "أرقامك تبقى في جوالك",
        p: "إجاباتك ونتيجتك تنحسب في متصفحك. ما نحفظها إلا إذا طلبت نرسل لك خطتك.",
      },
      {
        h: "الروابط فيها فايبك بس",
        p: "روابط الأصدقاء والمقارنة والشلة فيها فايبك، واسمك الأول إذا أضفته. أبداً ما فيها راتبك أو إيجارك أو أي إجابة ثانية.",
      },
      {
        h: "إذا طلبت خطتك",
        p: "نحفظ اللي ترسله: إيميلك أو رقم الواتساب، واسمك الأول إذا أضفته، وإجاباتك، وفايبك، ولغتك، وموافقتك مع وقتها. ونستخدمها بس عشان نرسل خطتك.",
      },
      {
        h: "سعر الصرف",
        p: "إذا أضفت بلدك، متصفحك يطلب من خادمنا سعر اليوم لهالعملة بس. راتبك ما يطلع من جوالك لهالشي.",
      },
      {
        h: "وين تنحفظ",
        p: "الخطط المحفوظة في قاعدة بياناتنا على Supabase، والموقع مستضاف على Vercel.",
      },
      {
        h: "خياراتك",
        p: "كل رسالة خطة فيها رابط لحذف خطتك وطريقة تواصلك. وتقدر تراسلنا لحذف بياناتك.",
      },
      {
        h: "مو نصيحة",
        p: "النتائج للاسترشاد فقط. وليست نصيحة مالية.",
      },
    ],
  },
};
