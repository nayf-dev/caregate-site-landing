/* =====================================================================
   Care Gate — ملف بيانات المساعد العائم
   ---------------------------------------------------------------------
   - enabled: true لإظهار المساعد، false لإخفائه.
   - questions: الأسئلة الجاهزة. featured: true تظهر أولاً، والباقي تحت
     «أسئلة أخرى».
   - {emergency} و{complaints} و{psea} و{support} و{attribution} تُؤخذ من data.js،
     فلا تُكتب الأرقام هنا.
   - action (اختياري): زر تحت الإجابة. call لرقم، أو href لقسم في الصفحة.
   - support: true يضيف تحت الإجابة زرَّي واتساب والاتصال بفريق الدعم.
   - always: true يُبقي السؤال ظاهراً دائماً.
   ===================================================================== */

window.CG_ASSISTANT = {

  enabled: true,

  /* رابط وسيط Cloudflare الذي يجيب عن الأسئلة المكتوبة.
     إن كان فارغاً "" تبقى خانة الكتابة مقفلة، وتعمل الأسئلة الجاهزة وحدها. */
  endpoint: "https://care-gate-assistant.madlinalshilli1.workers.dev/",

  /* ------------------------------------------------ العربية */
  ar: {
    open: "اسأل المساعد",
    title: "مساعد Care Gate",
    subtitle: "مساعد آلي",
    close: "إغلاق المساعد",
    welcome: "أهلاً بك في Care Gate 💙\nأنا مساعد آلي أجيب عن أسئلتك حول المنصة وخدماتها وطريقة استخدامها. لا أقدّم استشارات طبية.",
    unknown: "ليست لديّ معلومة مؤكدة عن هذا الأمر. يمكنك التواصل مع فريق الدعم وسيساعدك: {support}",
    supportChat: "واتساب الدعم",
    supportCall: "اتصال بالدعم",
    callEmergency: "اتصال بالطوارئ",
    choose: "اختر سؤالاً",
    more: "أسئلة أخرى",
    inputLabel: "اكتب سؤالك",
    inputSoon: "كتابة الأسئلة متاحة قريباً",
    inputHint: "اكتب سؤالك هنا",
    privacy: "لا تكتب اسمك أو رقمك أو تفاصيل حالتك.",
    typing: "المساعد يكتب",
    urgentReplies: {
      medical: "ما تصفه قد يحتاج إلى رعاية عاجلة. توجّه فوراً إلى أقرب مركز صحي، أو اتصل بالرقم {emergency}. لا تنتظر موعداً عبر التطبيق.",
      self_harm: "يؤسفني أنك تمر بهذا الألم، وشكراً لأنك تحدثت عنه. سلامتك هي الأهم الآن. اتصل بالرقم {emergency} أو توجّه إلى أقرب مركز صحي، وابقَ مع شخص تثق به ولا تبقَ وحدك. أنا مساعد آلي ولا أستطيع متابعة حالتك، لكن هناك من يستطيع مساعدتك.",
      violence: "ما يحدث ليس ذنبك، ومن حقك أن تكون بأمان. إذا كان الخطر قائماً الآن، فابتعد إلى مكان آمن إن أمكن، واتصل بالرقم {emergency}. وعندما يكون الوقت آمناً، يمكنك طلب الدعم النفسي والاجتماعي أو إدارة الحالة عبر التطبيق بسرية. وإن كان أحد يراقب جهازك، فاستخدم زر «خروج سريع» أعلى النافذة."
    },
    staffAbuse: "لا يحق لأي شخص يعمل باسم المنصة أن يطلب منك أي مقابل شخصي أو هدية أو خدمة. يمكنك الإبلاغ على الرقم {psea}.",
    complaint: "نأسف لذلك، وملاحظتك تهمنا. يمكنك تقديم شكوى على الرقم {complaints} بسرية تامة، ودون أي أثر على حقك في الخدمة.",
    busy: "وصلت أسئلة كثيرة في وقت قصير. انتظر دقيقة ثم حاول مرة أخرى.",
    limit: "كتابة الأسئلة متوقفة لبقية اليوم. يمكنك اختيار سؤال من القائمة، أو التواصل مع فريق الدعم: {support}",
    error: "تعذّر الرد الآن. حاول مرة أخرى بعد قليل، أو تواصل مع فريق الدعم: {support}. في الحالات الطارئة، اتصل بالرقم {emergency}.",
    send: "إرسال",
    disclaimer: "لا يغني عن المختص. للطوارئ: {emergency}",
    questions: [
      { featured: true, q: "ما هي Care Gate؟",
        a: "منصة للرعاية الصحية والدعم النفسي والاجتماعي عن بُعد. نصلك بمختصين في الصحة الإنجابية والدعم النفسي والاجتماعي وإدارة الحالة، من خلال تطبيق على هاتفك." },
      { featured: true, q: "ما الخدمات المتوفرة؟",
        a: "• صحة إنجابية: استشارات مع مختصين، عن بُعد ومن هاتفك.\n• الدعم النفسي والاجتماعي: جلسات مع مختصين في مساحة آمنة.\n• إدارة الحالة: متابعة وإحالة آمنة إلى الخدمات المناسبة عند الحاجة.\n• توعية: معلومات صحية موثوقة ومبسّطة.",
        action: { label: "عرض الخدمات", href: "#services" } },
      { featured: true, q: "كيف أحجز موعداً؟",
        a: "1. ابحث عن طبيب حسب التخصص، وافتح ملفه للاطلاع على خدماته وأقرب موعد متاح.\n2. اختر محافظتك أو «أي موقع» للاستشارة عن بُعد، ثم الوقت المناسب، وأرسل طلبك.\n3. تابع حالة الطلب من «مواعيدي».",
        action: { label: "خطوات الحجز بالصور", href: "#how" } },
      { featured: true, q: "هل معلوماتي سرية؟",
        a: "نعم، ما تشاركه في الاستشارة يبقى بينك وبين المختص. ويمكنك من إعدادات التطبيق تفعيل «اقتصار بياناتي على طبيبي المعالج».",
        action: { label: "المزيد عن خصوصيتك", href: "#privacy" } },
      { featured: true, always: true, urgent: true, q: "أحتاج إلى مساعدة عاجلة",
        a: "إذا كان هناك خطر على الحياة أو السلامة، فتوجّه فوراً إلى أقرب مركز صحي، أو اتصل بالرقم {emergency}. لا تنتظر موعداً عبر التطبيق.",
        action: { label: "اتصال بالطوارئ", call: "emergency" } },

      { featured: true, always: true, support: true, q: "لم أجد إجابة سؤالي",
        a: "يمكنك التواصل مع فريق الدعم وسيساعدك: {support}" },

      { q: "لمن صُمّمت المنصة؟",
        a: "للنساء في الفئة العمرية الإنجابية في أرياف حلب وحمص وحماة واللاذقية وطرطوس، وخصوصاً في المناطق التي يصعب فيها الوصول إلى الخدمات الطبية. ويمكن أيضاً الاستفادة من أي موقع من خلال أطباء عن بُعد." },
      { q: "كيف أبدأ؟",
        a: "1. حمّل التطبيق من قسم «حمّل التطبيق» على هذه الصفحة.\n2. ابحث عن مختص واختر الموعد المناسب.\n3. أرسل طلبك، وتابعه من «مواعيدي».",
        action: { label: "قسم التحميل", href: "#download" } },
      { q: "هل يمكنني اختيار طبيبة؟",
        a: "نعم. من تفضيلات الرعاية في التطبيق يمكنك اختيار طبيبة أو طبيب، أو ترك الخيار على «لا تفضيل»." },
      { q: "هل تم تأكيد موعدي؟",
        a: "لا أستطيع الاطلاع على المواعيد. افتح «مواعيدي» في التطبيق لمتابعة حالة الطلب، وستصلك النتيجة هناك بعد أن يؤكد المختص الموعد أو يعيد جدولته." },
      { q: "أشعر بقلق وحزن منذ فترة",
        a: "ما تشعر به يستحق الاهتمام، وطلب الدعم خطوة جيدة. يمكنك حجز جلسة مع مختص في الدعم النفسي والاجتماعي عبر التطبيق، في مساحة آمنة.\nوإن راودتك أفكار بإيذاء نفسك، فاتصل فوراً بالرقم {emergency}.",
        action: { label: "اتصال بالطوارئ", call: "emergency" } },
      { q: "هل تغني الاستشارة عن الطوارئ؟",
        a: "لا. الاستشارة عن بُعد لا تغني عن الفحص السريري أو الطوارئ. في الحالة الطارئة، توجّه فوراً إلى أقرب مركز صحي أو اتصل بالرقم {emergency}." },
      { q: "كيف أقدّم شكوى أو أبلغ عن إساءة؟",
        a: "للشكاوى: {complaints}\nللإبلاغ عن الاستغلال والانتهاك: {psea}\nالشكوى سرية، ولا تؤثر على حقك في الخدمة." },
      { q: "أنا خارج المحافظات الخمس",
        a: "نعم. اختر «أي موقع» في التطبيق، واستشر الأطباء عن بُعد من مكانك." },
      { q: "من يقف وراء المنصة؟",
        a: "{attribution}" }
    ]
  },

  /* ------------------------------------------------ English */
  en: {
    open: "Ask the assistant",
    title: "Care Gate",
    subtitle: "Automated assistant",
    close: "Close the assistant",
    welcome: "Welcome to Care Gate 💙\nI am an automated assistant. I answer questions about the platform, its services and how to use it. I do not give medical advice.",
    unknown: "I do not have confirmed information about this. You can contact our support team for help: {support}",
    supportChat: "WhatsApp support",
    supportCall: "Call support",
    callEmergency: "Call emergency",
    choose: "Choose a question",
    more: "More questions",
    inputLabel: "Type your question",
    inputSoon: "Typing questions is coming soon",
    inputHint: "Type your question here",
    privacy: "Do not write your name, number or health details.",
    typing: "The assistant is typing",
    urgentReplies: {
      medical: "What you describe may need urgent care. Go immediately to the nearest health center, or call {emergency}. Do not wait for an appointment in the app.",
      self_harm: "I am sorry you are going through this pain, and thank you for talking about it. Your safety matters most right now. Call {emergency} or go to the nearest health center, and stay with someone you trust. Do not stay alone. I am an automated assistant and cannot follow your case, but there are people who can help you.",
      violence: "What is happening is not your fault, and you have the right to be safe. If the danger is present now, move to a safe place if you can, and call {emergency}. When it is safe, you can ask for psychosocial support or case management in the app, in confidence. If someone monitors your device, use the “Quick exit” button at the top of this window."
    },
    staffAbuse: "No one working on behalf of the platform may ask you for any personal payment, gift or favor. You can report it at {psea}.",
    complaint: "We are sorry about that, and your feedback matters to us. You can make a complaint at {complaints} in full confidence, without any effect on your right to the service.",
    busy: "Many questions arrived in a short time. Wait a minute, then try again.",
    limit: "Typing questions is paused for the rest of today. You can choose a question from the list, or contact our support team: {support}",
    error: "I cannot answer right now. Try again shortly, or contact our support team: {support}. In an emergency, call {emergency}.",
    send: "Send",
    disclaimer: "Does not replace a specialist. Emergency: {emergency}",
    questions: [
      { featured: true, q: "What is Care Gate?",
        a: "A remote platform for healthcare and psychosocial support. We connect you with specialists in reproductive health, psychosocial support and case management, through an app on your phone." },
      { featured: true, q: "What services are available?",
        a: "• Reproductive health: consultations with specialists, remotely from your phone.\n• Psychosocial support: sessions with specialists in a safe space.\n• Case management: follow-up and safe referral to the right services when needed.\n• Awareness: reliable, simple health information.",
        action: { label: "See the services", href: "#services" } },
      { featured: true, q: "How do I book an appointment?",
        a: "1. Find a doctor by specialty, and open their profile to see their services and the earliest available slot.\n2. Choose your governorate or “Any location” for a remote consultation, then a suitable time, and send your request.\n3. Follow your request in “My appointments”.",
        action: { label: "Booking steps in pictures", href: "#how" } },
      { featured: true, q: "Is my information confidential?",
        a: "Yes, what you share in a consultation stays between you and the specialist. In the app settings you can also turn on “Limit my data to my treating doctor”.",
        action: { label: "More about your privacy", href: "#privacy" } },
      { featured: true, always: true, urgent: true, q: "I need urgent help",
        a: "If there is a risk to life or safety, go immediately to the nearest health center, or call {emergency}. Do not wait for an appointment in the app.",
        action: { label: "Call emergency", call: "emergency" } },

      { featured: true, always: true, support: true, q: "I did not find my answer",
        a: "You can contact our support team for help: {support}" },

      { q: "Who is the platform for?",
        a: "Women of reproductive age in the countryside of Aleppo, Homs, Hama, Latakia and Tartus, especially where medical services are hard to reach. You can also use it from any location through remote doctors." },
      { q: "How do I start?",
        a: "1. Download the app from the “Get the app” section on this page.\n2. Find a specialist and choose a suitable time.\n3. Send your request, and follow it in “My appointments”.",
        action: { label: "Download section", href: "#download" } },
      { q: "Can I choose a female doctor?",
        a: "Yes. In the app’s care preferences you can choose a female doctor, a male doctor or “No preference”." },
      { q: "Is my appointment confirmed?",
        a: "I cannot see appointments. Open “My appointments” in the app to follow your request. You will get the result there once the specialist confirms or reschedules it." },
      { q: "I have felt anxious and sad for a while",
        a: "What you feel deserves attention, and asking for support is a good step. You can book a session with a psychosocial support specialist in the app, in a safe space.\nIf you have thoughts of harming yourself, call {emergency} immediately.",
        action: { label: "Call emergency", call: "emergency" } },
      { q: "Does a consultation replace emergency care?",
        a: "No. A remote consultation does not replace a clinical examination or emergency care. In an emergency, go immediately to the nearest health center or call {emergency}." },
      { q: "How do I make a complaint or report abuse?",
        a: "Complaints: {complaints}\nTo report exploitation or abuse: {psea}\nComplaints are confidential and do not affect your right to the service." },
      { q: "I live outside the five governorates",
        a: "Yes. Choose “Any location” in the app and consult doctors remotely from where you are." },
      { q: "Who is behind the platform?",
        a: "{attribution}" }
    ]
  }
};
