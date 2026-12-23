/* =====================================================================
   Care Gate — ملف بيانات صفحة الهبوط
   ---------------------------------------------------------------------
   كل ما يتغير في الصفحة موجود هنا: الأرقام، الروابط، النصوص بالعربية
   والإنجليزية، الأسئلة الشائعة. عدّل القيمة بين علامتي التنصيص فقط،
   واحفظ الملف، ثم حدّث الصفحة.

   - روابط تحميل التطبيق ليست هنا: مكانها ملف ‎.stors‎ في جذر الموقع.
     أي زر رابطه فارغ في ‎.stors‎ يظهر تلقائياً بشارة «قريباً».
   - داخل النصوص يمكن كتابة {emergency} أو {complaints} أو {psea}
     فيظهر مكانها الرقم المعتمد كرابط اتصال.
   - لإخفاء رابط، اتركه فارغاً "".
   ===================================================================== */

window.CG_DATA = {

  /* -------------------------------------------------- إعدادات عامة */
  site: {
    url: "https://caregate.sy",
    year: 2026
  },

  /* أرقام التواصل المعتمدة (بالصيغة الدولية) */
  contacts: {
    emergency:  "+963 992 842 318",
    complaints: "+963 998 133 450",
    psea:       "+963 998 310 709",
    support:    "+963 954 406 777"   // فريق الدعم: يظهر في المساعد عندما لا يملك إجابة
  },

  /* حسابات التواصل الاجتماعي */
  social: {
    facebook:  "https://www.facebook.com/share/1EMQpPduoa/",
    instagram: "https://www.instagram.com/care_gate1"
  },

  /* روابط المستندات. اتركه فارغاً "" ليختفي الرابط من الصفحة.
     مثال: "assets/docs/privacy-policy.pdf" */
  documents: {
    privacyPolicy:  "",   // سياسة الخصوصية للمستفيدين
    providerPolicy: ""    // سياسة مقدّمي الخدمة (للمختصين)
  },

  /* زر الخروج السريع: ينقل الزائر فوراً إلى موقع محايد */
  quickExit: {
    enabled: true,
    url: "https://www.google.com"
  },

  /* شعارات الجهات في التذييل (بالترتيب المعتمد) */
  partners: [
    { logo: "assets/img/partners/julia.webp",  ar: "شركة جوليا للاستشارات", en: "Julia for Consulting" },
    { logo: "assets/img/partners/yamama.webp", ar: "مؤسسة سورية اليمامة", en: "Syria Alyamamah Foundation" },
    { logo: "assets/img/partners/wphf.webp",   ar: "صندوق المرأة للسلام والعمل الإنساني", en: "Women’s Peace and Humanitarian Fund" },
    { logo: "assets/img/partners/unfpa.webp",  ar: "صندوق الأمم المتحدة للسكان", en: "United Nations Population Fund" }
  ],

  /* ================================================== النصوص */
  content: {

    /* ------------------------------------------------ العربية */
    ar: {
      ui: {
        skip: "انتقل إلى المحتوى",
        menu: "القائمة",
        close: "إغلاق",
        langLabel: "English",
        quickExit: "خروج سريع",
        quickExitHint: "يغلق الصفحة فوراً وينقلك إلى موقع آخر",
        soon: "قريباً",
        pause: "إيقاف الحركة",
        play: "تشغيل الحركة",
        call: "اتصال",
        follow: "تابعوا صفحتنا",
        instagram: "تابعونا على إنستغرام",
        backTop: "العودة إلى الأعلى"
      },

      nav: [
        { label: "الخدمات", href: "#services" },
        { label: "كيف تحجز موعداً", href: "#how" },
        { label: "خصوصيتك", href: "#privacy" },
        { label: "الأسئلة الشائعة", href: "#faq" }
      ],
      navCta: "حمّل التطبيق",

      hero: {
        eyebrow: "منصة رعاية صحية عن بُعد",
        title: "مساحة آمنة لصحتك",
        text: "استشارات صحة إنجابية ونفسية واجتماعية وإدارة حالة، من هاتفك وبسرية تامة.",
        chips: ["آمنة", "سرية", "عن بُعد"],
        primary: { label: "حمّل التطبيق", href: "#download" },
        secondary: { label: "كيف تحجز موعداً؟", href: "#how" },
        phoneTitle: "أنشئ حسابك الآن",
        phoneSteps: ["أدخل معلوماتك", "اختر تفضيل مقدّم الرعاية", "ابدأ رعايتك من الرئيسية"],
        phoneAlt: "عرض متحرك لخطوات إنشاء حساب في تطبيق Care Gate"
      },

      services: {
        eyebrow: "خدماتنا",
        title: "رعاية تصلك أينما كنت",
        text: "Care Gate منصة للرعاية الصحية والدعم النفسي والاجتماعي عن بُعد، تصلك بمختصين من خلال تطبيق على هاتفك.",
        items: [
          { icon: "heart", title: "صحة إنجابية", text: "استشارات مع مختصين في الصحة الإنجابية، عن بُعد ومن هاتفك." },
          { icon: "mind",  title: "تحدّث إلى الدعم النفسي", text: "جلسات مع مختصين في الدعم النفسي والاجتماعي، في مساحة آمنة." },
          { icon: "path",  title: "إدارة الحالة", text: "متابعة وإحالة آمنة إلى الخدمات المناسبة عند الحاجة." },
          { icon: "book",  title: "توعية", text: "معلومات صحية موثوقة ومبسّطة، تساعدك على اتخاذ قراراتك." }
        ]
      },

      features: {
        eyebrow: "ماذا يتيح لك التطبيق",
        title: "كل ما تحتاجه في تطبيق واحد",
        items: [
          { icon: "bolt",     title: "استشارة عاجلة", text: "ابدأ استشارة مع المعالج المتاح التالي عبر الفيديو أو الصوت أو المحادثة، على مدار اليوم." },
          { icon: "calendar", title: "حجز موعد", text: "اختر محافظتك أو «أي موقع» للاستشارة عن بُعد، ثم العيادة والطبيب والوقت المناسب." },
          { icon: "search",   title: "البحث عن طبيب", text: "ابحث حسب التخصص، واستخدم عوامل التصفية مثل الجنس والتقييم واللغة." },
          { icon: "steth",    title: "افحص أعراضي", text: "أرسل الأعراض التي تشعر بها، ليطّلع الطبيب على حالتك قبل موعد الاستشارة." },
          { icon: "folder",   title: "ملفي الصحي", text: "تشخيصاتك ومستنداتك وسجلاتك وإحالاتك ومؤشراتك الحيوية في مكان واحد." },
          { icon: "help",     title: "المساعدة والدعم", text: "أبلغ عن مشكلة تقنية، وقدّم شكوى وتابعها من داخل التطبيق." }
        ],
        screens: [
          { src: "assets/img/screens/home.webp",   alt: "الشاشة الرئيسية في تطبيق Care Gate" },
          { src: "assets/img/screens/urgent.webp", alt: "شاشة الاستشارة العاجلة" }
        ]
      },

      how: {
        eyebrow: "خطوة بخطوة",
        title: "كيف تحجز موعداً لدى طبيب",
        text: "ثلاث خطوات من داخل التطبيق.",
        steps: [
          { title: "البحث عن طبيب", text: "اختر التخصص أو استخدم عوامل التصفية، وافتح ملف الطبيب لتطّلع على خدماته وأقرب موعد متاح.", src: "assets/img/screens/search.webp", alt: "شاشة البحث عن طبيب" },
          { title: "اختر الموعد وأرسل الطلب", text: "اختر محافظتك أو «أي موقع» للاستشارة عن بُعد، ثم الوقت المناسب، وأرسل طلبك.", src: "assets/img/screens/time.webp", alt: "شاشة اختيار وقت الموعد" },
          { title: "تابع طلبك", text: "من «مواعيدي» تتابع حالة الطلب، فيؤكد المختص الموعد أو يعيد جدولته، وتصلك النتيجة في التطبيق.", src: "assets/img/screens/appointments.webp", alt: "شاشة مواعيدي" }
        ]
      },

      privacy: {
        eyebrow: "خصوصيتك أولاً",
        title: "أنت من يقرر ما تشاركه",
        items: [
          { icon: "lock",    title: "استشارة سرية", text: "ما تشاركه يبقى بينك وبين المختص، وأنت من يقرر ما تشاركه ومتى." },
          { icon: "shield",  title: "بياناتك لطبيبك المعالج", text: "عند تفعيل «اقتصار بياناتي على طبيبي المعالج» لا يفتح سجلك إلا من يعالجك ومسؤول الحماية. وفي الرعاية العاجلة يُسجَّل كل وصول مع سببه." },
          { icon: "check",   title: "موافقاتك بيدك", text: "الموافقات المطلوبة ضرورية لاستخدام الخدمة، أما الاختيارية فتمنحها أو تسحبها في أي وقت." },
          { icon: "user",    title: "تفضيلات الرعاية", text: "اختر طبيبة أو طبيباً أو «لا تفضيل»، وحدّد إن كنت تحتاج إلى مترجم." },
          { icon: "chat",    title: "كيف نتواصل معك", text: "داخل التطبيق فقط، أو برسالة نصية، أو بمكالمة، أو عبر العيادة. أنت تختار." },
          { icon: "family",  title: "أنت وعائلتك", text: "أضف فرداً من العائلة من «أنا وعائلتي» وأدِر رعايته من حسابك." },
          { icon: "exit",    title: "الاستخدام الآمن", text: "اخرج فوراً من مكالمة الدعم النفسي بزر الخروج السريع، وأجرِ الاستشارة بهوية مجهولة إن أردت، وامسح سجل الاستخدام من التطبيق." }
        ],
        screens: [
          { src: "assets/img/screens/privacy.webp", alt: "شاشة تفضيلاتي وخصوصيتي" },
          { src: "assets/img/screens/family.webp",  alt: "شاشة العائلة ومن تساعدهم" }
        ],
        notice: {
          title: "حدود الخدمة",
          text: "الاستشارات المقدّمة ليست تشخيصاً نهائياً ولا تغني عن الفحص السريري، ولا تصدر من خلالها وصفة طبية. إذا كانت حالتك خطيرة، فتوجّه إلى أقرب مستشفى أو اتصل بالإسعاف فوراً، أو برقم الطوارئ {emergency}."
        }
      },

      faq: {
        eyebrow: "الأسئلة الشائعة",
        title: "أسئلة تهمّك",
        items: [
          { q: "ما هي Care Gate؟", a: "منصة للرعاية الصحية والدعم النفسي والاجتماعي عن بُعد، تصلك بمختصين في الصحة الإنجابية والدعم النفسي وإدارة الحالة من خلال تطبيق على هاتفك." },
          { q: "لمن صُمّمت المنصة؟", a: "للنساء في الفئة العمرية الإنجابية في أرياف حلب وحمص وحماة واللاذقية وطرطوس، وخصوصاً في المناطق التي يصعب فيها الوصول إلى الخدمات الطبية. ويمكن أيضاً الاستفادة من أي موقع من خلال أطباء عن بُعد." },
          { q: "كيف أنشئ حسابي؟", a: "حمّل التطبيق واختر «إنشاء حساب»، ثم أكمل الخطوات: بياناتك الأساسية، ورقم هاتفك الذي يصله رمز تحقق من 6 أرقام، وكلمة مرور، ثم تفضيلاتك. الخطوات الاختيارية يمكن تخطيها وإكمالها لاحقاً من «أكمل ملفك الشخصي»." },
          { q: "ما الفرق بين الاستشارة العاجلة وحجز الموعد؟", a: "الاستشارة العاجلة متاحة على مدار اليوم، وتصلك بالمعالج المتاح التالي خلال دقائق عادةً، عبر الفيديو أو الصوت أو المحادثة. أما حجز الموعد فتختار فيه المحافظة أو «أي موقع»، ثم العيادة والطبيب والوقت، ويؤكد الطبيب الموعد أو يعيد جدولته، وتتابع ذلك من «مواعيدي»." },
          { q: "هل يمكنني اختيار طبيبة؟", a: "نعم. اختر «طبيبة» في تفضيل مقدّم الرعاية، أو استخدم عامل التصفية «أنثى» عند البحث عن طبيب. وإن لم يكن لديك تفضيل، اختر «لا تفضيل»." },
          { q: "هل معلوماتي سرية؟", a: "نعم. ما تشاركه يبقى ضمن الفريق الذي يقدّم لك الرعاية. ويمكنك تفعيل «اقتصار بياناتي على طبيبي المعالج» فلا يفتح سجلك إلا من يعالجك، وتطّلع على موافقاتك وتمنح الاختيارية منها أو تسحبها في أي وقت." },
          { q: "هل تغني الاستشارة عن زيارة الطبيب؟", a: "لا. الاستشارة أولية، وليست تشخيصاً نهائياً، ولا تغني عن الزيارة الحضورية أو الفحص السريري، ولا تصدر من خلالها وصفة طبية. وعند الحاجة يوجّهك المختص إلى الجهة المناسبة." },
          { q: "ماذا أفعل في حالة طارئة؟", a: "توجّه فوراً إلى أقرب مستشفى أو مركز صحي، أو اتصل بالإسعاف، أو برقم الطوارئ {emergency}." },
          { q: "كيف تتواصلون معي؟", a: "بالطريقة التي تختارها من «كيف نتواصل معك»: داخل التطبيق فقط، أو رسالة نصية، أو مكالمة هاتفية، أو عبر العيادة. ويمكنك تحديد من يتلقى تذكيرات المواعيد." },
          { q: "كيف أقدّم شكوى أو أبلغ عن إساءة؟", a: "للشكاوى اتصل بالرقم {complaints}، أو استخدم «المساعدة والدعم» داخل التطبيق، بسرية تامة ودون أي أثر على حقك في الخدمة. وللإبلاغ عن أي استغلال أو انتهاك: {psea}." },
          { q: "هل يمكنني إغلاق حسابي؟", a: "نعم، من «موافقاتي» عبر «طلب إغلاق حسابي»." }
        ]
      },

      download: {
        eyebrow: "حمّل التطبيق",
        title: "ابدأ رعايتك من هاتفك",
        text: "التطبيق متاح حالياً لأجهزة Android.",
        groups: [
          { key: "patient", title: "للمستفيدين", text: "تطبيق Care Gate للاستشارات والمتابعة." },
          { key: "doctor",  title: "للمختصين ومقدّمي الخدمة", text: "تطبيق Care Gate لمقدّمي الرعاية.", policy: "سياسة مقدّمي الخدمة" }
        ],
        stores: {
          googlePlay: { label: "Google Play", small: "حمّله من" },
          appStore:   { label: "App Store",   small: "حمّله من" },
          direct:     { label: "تحميل مباشر", small: "ملف Android" }
        },
        socialTitle: "تابع جديدنا"
      },

      numbers: {
        eyebrow: "أرقام تهمّك",
        title: "نحن هنا عند الحاجة",
        items: [
          { key: "emergency",  icon: "alert",  title: "الطوارئ", text: "في الحالات العاجلة" },
          { key: "complaints", icon: "msg",    title: "الشكاوى", text: "لتقديم شكوى أو ملاحظة بسرية تامة" },
          { key: "psea",       icon: "shield", title: "الإبلاغ عن الاستغلال والانتهاك", text: "بسرية تامة ودون أثر على حقك في الخدمة" }
        ]
      },

      footer: {
        tagline: "مساحة آمنة لصحتك",
        privacy: "سياسة الخصوصية",
        partnersTitle: "الشركاء",
        attribution: "تُنفَّذ منصة Care Gate بالشراكة بين شركة جوليا للاستشارات ومؤسسة سورية اليمامة، بتمويل من صندوق المرأة للسلام والعمل الإنساني، وبدعم من صندوق الأمم المتحدة للسكان.",
        rights: "جميع الحقوق محفوظة."
      }
    },

    /* ------------------------------------------------ English */
    en: {
      ui: {
        skip: "Skip to content",
        menu: "Menu",
        close: "Close",
        langLabel: "العربية",
        quickExit: "Quick exit",
        quickExitHint: "Leaves this page instantly and opens another site",
        soon: "Soon",
        pause: "Pause animation",
        play: "Play animation",
        call: "Call",
        follow: "Follow our page",
        instagram: "Follow us on Instagram",
        backTop: "Back to top"
      },

      nav: [
        { label: "Services", href: "#services" },
        { label: "Book an appointment", href: "#how" },
        { label: "Your privacy", href: "#privacy" },
        { label: "FAQ", href: "#faq" }
      ],
      navCta: "Get the app",

      hero: {
        eyebrow: "Remote healthcare platform",
        title: "A safe space for your health",
        text: "Reproductive health, psychological and social support, and case management consultations, from your phone and in full confidence.",
        chips: ["Safe", "Confidential", "Remote"],
        primary: { label: "Get the app", href: "#download" },
        secondary: { label: "How to book?", href: "#how" },
        phoneTitle: "Create your account now",
        phoneSteps: ["Enter your details", "Choose your care provider preference", "Start your care from home"],
        phoneAlt: "Animated walkthrough of creating an account in the Care Gate app"
      },

      services: {
        eyebrow: "Our services",
        title: "Care that reaches you wherever you are",
        text: "Care Gate is a remote platform for healthcare and psychosocial support that connects you with specialists through an app on your phone.",
        items: [
          { icon: "heart", title: "Reproductive health", text: "Consultations with reproductive health specialists, remotely from your phone." },
          { icon: "mind",  title: "Talk to psychological support", text: "Sessions with psychosocial support specialists, in a safe space." },
          { icon: "path",  title: "Case management", text: "Follow-up and safe referral to the right services when needed." },
          { icon: "book",  title: "Awareness", text: "Reliable, simple health information to help you make your own decisions." }
        ]
      },

      features: {
        eyebrow: "What the app offers",
        title: "Everything you need in one app",
        items: [
          { icon: "bolt",     title: "Urgent consultation", text: "Start a consultation with the next available provider by video, voice or chat, around the clock." },
          { icon: "calendar", title: "Book an appointment", text: "Choose your governorate or “Any location” for a remote consultation, then the clinic, doctor and time." },
          { icon: "search",   title: "Find a doctor", text: "Search by specialty and use filters such as gender, rating and language." },
          { icon: "steth",    title: "Check my symptoms", text: "Send the symptoms you have, so the doctor can review your case before the consultation." },
          { icon: "folder",   title: "My health record", text: "Your diagnoses, documents, records, referrals and vital signs in one place." },
          { icon: "help",     title: "Help and support", text: "Report a technical issue, and submit and follow up on a complaint inside the app." }
        ],
        screens: [
          { src: "assets/img/screens/home.webp",   alt: "Care Gate app home screen" },
          { src: "assets/img/screens/urgent.webp", alt: "Urgent consultation screen" }
        ]
      },

      how: {
        eyebrow: "Step by step",
        title: "How to book an appointment with a doctor",
        text: "Three steps inside the app.",
        steps: [
          { title: "Find a doctor", text: "Choose a specialty or use the filters, then open the doctor’s profile to see their services and the earliest available slot.", src: "assets/img/screens/search.webp", alt: "Find a doctor screen" },
          { title: "Pick a time and send your request", text: "Choose your governorate or “Any location” for a remote consultation, then a suitable time, and send your request.", src: "assets/img/screens/time.webp", alt: "Appointment time screen" },
          { title: "Follow your request", text: "Track your request in “My appointments”. The specialist confirms or reschedules it, and you are notified in the app.", src: "assets/img/screens/appointments.webp", alt: "My appointments screen" }
        ]
      },

      privacy: {
        eyebrow: "Your privacy first",
        title: "You decide what you share",
        items: [
          { icon: "lock",    title: "Confidential consultation", text: "What you share stays between you and the specialist, and you decide what to share and when." },
          { icon: "shield",  title: "Your data for your treating doctor", text: "With “Limit my data to my treating doctor” on, only those treating you and the safeguarding officer can open your record. In urgent care, every access is logged with its reason." },
          { icon: "check",   title: "Your consents, your choice", text: "Required consents are needed to use the service; optional ones you can grant or withdraw at any time." },
          { icon: "user",    title: "Care preferences", text: "Choose a female doctor, a male doctor or “No preference”, and say if you need an interpreter." },
          { icon: "chat",    title: "How we contact you", text: "In the app only, by text message, by call, or through the clinic. You choose." },
          { icon: "family",  title: "You and your family", text: "Add a family member from “Me and my family” and manage their care from your account." },
          { icon: "exit",    title: "Safe use", text: "Leave a psychological support call instantly with the quick exit button, consult anonymously if you prefer, and clear your usage history in the app." }
        ],
        screens: [
          { src: "assets/img/screens/privacy.webp", alt: "My preferences and privacy screen" },
          { src: "assets/img/screens/family.webp",  alt: "Family and people you help screen" }
        ],
        notice: {
          title: "Service limits",
          text: "Consultations are not a final diagnosis and do not replace a clinical examination, and no prescriptions are issued through them. If your condition is serious, go to the nearest hospital or call an ambulance immediately, or call the emergency number {emergency}."
        }
      },

      faq: {
        eyebrow: "FAQ",
        title: "Questions that matter to you",
        items: [
          { q: "What is Care Gate?", a: "A remote platform for healthcare and psychosocial support that connects you with reproductive health, psychological support and case management specialists through an app on your phone." },
          { q: "Who is the platform for?", a: "Women of reproductive age in the countryside of Aleppo, Homs, Hama, Latakia and Tartus, especially where medical services are hard to reach. You can also use it from any location through remote doctors." },
          { q: "How do I create my account?", a: "Download the app and choose “Create account”, then complete the steps: your basic details, your phone number (you will receive a 6-digit verification code), a password, then your preferences. Optional steps can be skipped and completed later from “Complete your profile”." },
          { q: "What is the difference between an urgent consultation and booking an appointment?", a: "Urgent consultations are available around the clock and connect you with the next available provider, usually within minutes, by video, voice or chat. When booking, you choose a governorate or “Any location”, then the clinic, doctor and time; the doctor confirms or reschedules, and you follow it in “My appointments”." },
          { q: "Can I choose a female doctor?", a: "Yes. Choose “Female doctor” in your care provider preference, or use the “Female” filter when searching for a doctor. If you have no preference, choose “No preference”." },
          { q: "Is my information confidential?", a: "Yes. What you share stays within the team providing your care. You can turn on “Limit my data to my treating doctor” so only those treating you can open your record, and you can review your consents and grant or withdraw optional ones at any time." },
          { q: "Does a consultation replace a doctor’s visit?", a: "No. It is an initial consultation, not a final diagnosis, and it does not replace an in-person visit or clinical examination, and no prescriptions are issued through it. When needed, the specialist will refer you to the right place." },
          { q: "What should I do in an emergency?", a: "Go immediately to the nearest hospital or health center, call an ambulance, or call the emergency number {emergency}." },
          { q: "How will you contact me?", a: "The way you choose in “How we contact you”: in the app only, by text message, by phone call, or through the clinic. You can also choose who receives appointment reminders." },
          { q: "How do I make a complaint or report abuse?", a: "For complaints call {complaints}, or use “Help and support” in the app, in full confidence and without any effect on your right to the service. To report any exploitation or abuse: {psea}." },
          { q: "Can I close my account?", a: "Yes, from “My consents” using “Request to close my account”." }
        ]
      },

      download: {
        eyebrow: "Get the app",
        title: "Start your care from your phone",
        text: "The app is currently available for Android devices.",
        groups: [
          { key: "patient", title: "For beneficiaries", text: "The Care Gate app for consultations and follow-up." },
          { key: "doctor",  title: "For specialists and service providers", text: "The Care Gate app for care providers.", policy: "Service provider policy" }
        ],
        stores: {
          googlePlay: { label: "Google Play", small: "Get it on" },
          appStore:   { label: "App Store",   small: "Download on the" },
          direct:     { label: "Direct download", small: "Android file" }
        },
        socialTitle: "Follow our news"
      },

      numbers: {
        eyebrow: "Important numbers",
        title: "We are here when you need us",
        items: [
          { key: "emergency",  icon: "alert",  title: "Emergency", text: "For urgent situations" },
          { key: "complaints", icon: "msg",    title: "Complaints", text: "To share a complaint or feedback in confidence" },
          { key: "psea",       icon: "shield", title: "Report exploitation and abuse", text: "In confidence, without affecting your right to the service" }
        ]
      },

      footer: {
        tagline: "A safe space for your health",
        privacy: "Privacy policy",
        partnersTitle: "Partners",
        attribution: "Care Gate is implemented in partnership between Julia for Consulting and Syria Alyamamah Foundation, funded by the Women’s Peace and Humanitarian Fund (WPHF), with support from the United Nations Population Fund (UNFPA).",
        rights: "All rights reserved."
      }
    }
  }
};
