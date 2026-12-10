import type { L10n, RetainerContent } from "./types";

const smallPrint = {
  en: "In this meeting, we'll discuss your goals, current situation, key requirements, and whether the service is a good fit. You'll then receive a proposed scope, estimated timeline, and final price. If you decide to proceed, work begins after the proposal is approved, the agreement is confirmed, and the required initial payment is received.",
  ar: "في هذا الاجتماع سنناقش أهدافك ووضعك الحالي ومتطلباتك الأساسية وما إذا كانت الخدمة مناسبة لك. بعدها ستتلقى نطاق العمل المقترح والجدول الزمني التقديري والسعر النهائي. إذا قررت المتابعة، يبدأ العمل بعد الموافقة على العرض وتأكيد الاتفاق واستلام الدفعة الأولى المتفق عليها.",
  id: "Dalam pertemuan ini, kami akan membahas tujuan Anda, situasi saat ini, persyaratan utama, dan apakah layanan ini cocok untuk Anda. Setelah itu Anda akan menerima ruang lingkup yang diusulkan, perkiraan jadwal, dan harga akhir. Jika Anda memutuskan untuk melanjutkan, pekerjaan dimulai setelah proposal disetujui, perjanjian dikonfirmasi, dan pembayaran awal yang disepakati diterima.",
};

const afterPaymentSteps = {
  en: [
    "You approve the written proposal and scope.",
    "You complete the agreed initial payment.",
    "The engagement is confirmed and onboarding begins.",
    "Access, materials, requirements, and communication channels are arranged as needed.",
    "Work starts according to the agreed plan, with progress updates and review points.",
  ],
  ar: [
    "توافق على العرض المكتوب ونطاق العمل.",
    "تسدد الدفعة الأولى المتفق عليها.",
    "يتم تأكيد التعاون ويبدأ التجهيز والاندماج.",
    "يتم ترتيب الوصول والمواد والمتطلبات وقنوات التواصل حسب الحاجة.",
    "يبدأ العمل وفق الخطة المتفق عليها، مع تحديثات دورية عن التقدم ونقاط مراجعة.",
  ],
  id: [
    "Anda menyetujui proposal tertulis dan ruang lingkupnya.",
    "Anda menyelesaikan pembayaran awal yang disepakati.",
    "Kemitraan dikonfirmasi dan onboarding dimulai.",
    "Akses, materi, persyaratan, dan saluran komunikasi diatur sesuai kebutuhan.",
    "Pekerjaan dimulai sesuai rencana yang disepakati, dengan pembaruan kemajuan dan titik tinjauan.",
  ],
};

export const aiDevelopmentSupervisionContent: L10n<RetainerContent> = {
  en: {
    cta: {
      serviceName: "AI Development Supervision",
      buttonLabel: "Book a Free 30-Minute Meeting",
      smallPrint: smallPrint.en,
      afterPayment: {
        heading: "What happens after payment",
        steps: afterPaymentSteps.en,
      },
    },
    hero: {
      title: "AI Development Supervision",
      subtitle:
        "AI helps your team build faster, but you are unsure whether the generated code is reliable, secure, maintainable, or architecturally sound. Get an experienced engineer reviewing your AI-generated work at an agreed monthly capacity.",
    },
    whoFor: {
      heading: "Who this is for",
      items: [
        "Your team uses AI tools to write code, and output is growing faster than it can be checked.",
        "You are shipping AI-generated features but are not sure they are safe and well built.",
        "You want an experienced engineer to review AI-generated code and architecture regularly.",
        "You need quality guidance for your developers as they adopt AI-assisted development.",
      ],
    },
    problem: {
      heading: "The problem you face",
      items: [
        "AI writes code quickly, but no one experienced has verified it works correctly and securely.",
        "Subtle bugs, security gaps, and poor structure slip into your codebase unnoticed.",
        "Your developers move fast with AI tools but learn habits that create maintenance problems later.",
        "You carry the risk of code nobody senior has actually reviewed.",
      ],
    },
    whatToExpect: {
      heading: "What to expect",
      paragraphs: [
        "Within the monthly hours we agree on, I review your AI-generated code and architecture, identify problems, give practical feedback, and guide your developers on how to use AI tools responsibly.",
        "This is review and oversight at a defined capacity — not unlimited monitoring. You get a clear picture of what has been checked, what needs attention, and how your team can improve.",
      ],
    },
    responsibilities: {
      heading: "What I take care of — and what stays with you",
      includedHeading: "Included",
      included: [
        "Review of agreed AI-generated code and architecture",
        "Identification of bugs, security gaps, and maintainability issues",
        "Practical feedback your developers can act on",
        "Quality guidance for AI-assisted development practices",
        "Review of priorities and risk areas in AI-generated work",
        "Progress updates at agreed review points",
      ],
      excludedHeading: "Not included",
      excluded: [
        "Unlimited monitoring of everything your team produces",
        "Instant availability whenever a question comes up",
        "Responsibility for code that has not been reviewed",
        "Guarantees of outcomes I do not control",
      ],
    },
    deliverables: {
      heading: "What you receive",
      items: [
        "Reviewed code and architecture with clear findings",
        "A prioritized list of issues and risks found in AI-generated work",
        "Actionable feedback for your developers",
        "Guidance on AI-assisted development practices",
        "Progress updates at agreed review points",
      ],
    },
    plans: {
      heading: "Monthly plans",
      intro:
        "Prices are monthly estimated budget brackets based on engagement scope. Final pricing is confirmed after a free 30-minute meeting and any needed discovery.",
      tiers: [
        {
          name: "Light oversight",
          involvement: "4 hours/month",
          price: "$300–$400/month",
          description:
            "Periodic review of AI-generated work. Best when your team uses AI occasionally and you want an experienced check of what it produces.",
          features: [
            "Periodic review of agreed AI-generated code",
            "Identification of bugs and security gaps",
            "Written feedback after each review",
            "Summary of findings and priorities",
          ],
        },
        {
          name: "Regular supervision",
          involvement: "8 hours/month",
          price: "$500–$750/month",
          description:
            "Regular code and architecture reviews plus developer guidance. Best when AI is part of your daily workflow and you want steady oversight.",
          features: [
            "Everything in Light oversight",
            "Regular code and architecture reviews",
            "Developer guidance on AI-assisted practices",
            "Prioritized risk list for AI-generated work",
            "Faster response expectations than Light oversight",
          ],
        },
        {
          name: "Intensive supervision",
          involvement: "16 hours/month",
          price: "$1,000+/month",
          description:
            "More frequent engineering oversight of AI-generated work. Best when AI output is central to your delivery and you want deeper involvement.",
          features: [
            "Everything in Regular supervision",
            "More frequent reviews during the month",
            "Closer guidance on architecture and quality",
            "Review of higher-risk AI-generated changes",
            "Higher response expectations within agreed hours",
          ],
        },
      ],
      note: "These are estimates, not fixed prices. You receive the final quote after a free 30-minute meeting and any needed discovery. Scope, timeline, and payment terms are provided before we proceed.",
    },
    howItWorks: {
      heading: "How it works",
      steps: [
        "Book a free 30-minute meeting to discuss your situation and goals.",
        "We agree on scope, review capacity, and the monthly plan that fits.",
        "You receive a written proposal with scope, timeline, and price.",
        "After approval and the initial payment, onboarding begins.",
        "I start reviewing your AI-generated work with regular updates and review points.",
      ],
    },
    faq: {
      heading: "Frequently asked questions",
      items: [
        {
          q: "Do you review everything our team produces?",
          a: "No. I review the AI-generated work we agree on within your plan's monthly hours. We set review priorities together during onboarding, and higher-risk changes get attention first.",
        },
        {
          q: "How fast do you respond to questions?",
          a: "Response expectations match your plan's hours. Higher plans include faster responses, but I am not instantly available around the clock — agreed response times are part of the proposal.",
        },
        {
          q: "Does reviewed code mean guaranteed bug-free?",
          a: "No honest review can promise that. I identify and explain issues within the reviewed scope, which sharply reduces risk, but ultimate responsibility for production code stays with your team — including code that was not part of the review.",
        },
        {
          q: "How does payment work?",
          a: "Monthly retainers are paid per the agreed terms, typically at the start of each month. You always see scope, timeline, and payment terms in the proposal before committing.",
        },
        {
          q: "Can I change or end the engagement?",
          a: "Yes. Retainers are month-to-month. If your needs change, we adjust the plan or wrap up at the end of a billing month, per the terms in the proposal.",
        },
      ],
    },
  },

  ar: {
    cta: {
      serviceName: "الإشراف على التطوير بالذكاء الاصطناعي",
      buttonLabel: "احجز اجتماعاً تعريفياً مجانياً لمدة ٣٠ دقيقة",
      smallPrint: smallPrint.ar,
      afterPayment: {
        heading: "ماذا يحدث بعد الدفع",
        steps: afterPaymentSteps.ar,
      },
    },
    hero: {
      title: "الإشراف على التطوير بالذكاء الاصطناعي",
      subtitle:
        "الذكاء الاصطناعي يساعد فريقك على البناء أسرع، لكنك غير متأكد من أن الشيفرة المولدة موثوقة وآمنة وقابلة للصيانة وسليمة معمارياً. احصل على مهندس خبير يراجع عمل فريقك المولد بالذكاء الاصطناعي بسعة شهرية متفق عليها.",
    },
    whoFor: {
      heading: "لمن هذه الخدمة",
      items: [
        "فريقك يستخدم أدوات الذكاء الاصطناعي لكتابة الشيفرة، والمخرجات تنمو أسرع من القدرة على مراجعتها.",
        "تطلق ميزات مولدة بالذكاء الاصطناعي لكنك غير متأكد من أنها آمنة ومبنية جيداً.",
        "تريد مهندساً خبيراً يراجع الشيفرة والمعمارية المولدة بالذكاء الاصطناعي بانتظام.",
        "تحتاج إلى توجيه جودي لمطوريك بينما يعتمدون التطوير المدعوم بالذكاء الاصطناعي.",
      ],
    },
    problem: {
      heading: "المشكلة التي تواجهها",
      items: [
        "الذكاء الاصطناعي يكتب الشيفرة بسرعة، لكن لا أحد خبير تحقق من أنها تعمل بشكل صحيح وآمن.",
        "أخطاء خفية وفجوات أمنية وبنية ضعيفة تتسلل إلى قاعدة الشيفرة دون أن يلاحظها أحد.",
        "مطوروك يسرعون بأدوات الذكاء الاصطناعي لكنهم يكتسبون عادات تخلق مشاكل صيانة لاحقاً.",
        "أنت تتحمل مخاطرة شيفرة لم يراجعها أحد من كبار الخبرة فعلياً.",
      ],
    },
    whatToExpect: {
      heading: "ماذا تتوقع",
      paragraphs: [
        "ضمن الساعات الشهرية التي نتفق عليها، أراجع شيفرتك ومعماريتك المولدة بالذكاء الاصطناعي، وأحدد المشاكل، وأقدم ملاحظات عملية، وأوجه مطوريك على استخدام أدوات الذكاء الاصطناعي بمسؤولية.",
        "هذه مراجعة وإشراف بسعة محددة — وليست مراقبة غير محدودة. تحصل على صورة واضحة عمّا تم فحصه وما يحتاج انتباهاً وكيف يمكن لفريقك التحسن.",
      ],
    },
    responsibilities: {
      heading: "ما أتولاه — وما يبقى معك",
      includedHeading: "ضمن النطاق",
      included: [
        "مراجعة الشيفرة والمعمارية المولدة بالذكاء الاصطناعي المتفق عليها",
        "تحديد الأخطاء والفجوات الأمنية ومشاكل قابلية الصيانة",
        "ملاحظات عملية يمكن لمطوريك العمل عليها",
        "توجيه جودي لممارسات التطوير المدعوم بالذكاء الاصطناعي",
        "مراجعة الأولويات ومناطق الخطورة في العمل المولد",
        "تحديثات عن التقدم عند نقاط المراجعة المتفق عليها",
      ],
      excludedHeading: "خارج النطاق",
      excluded: [
        "مراقبة غير محدودة لكل ما ينتجه فريقك",
        "التوفر الفوري متى ظهر سؤال",
        "المسؤولية عن شيفرة لم تُراجع",
        "ضمان نتائج لا أملك السيطرة عليها",
      ],
    },
    deliverables: {
      heading: "ماذا تستلم",
      items: [
        "شيفرة ومعمارية مراجعة بنتائج واضحة",
        "قائمة مرتبة بالمشاكل والمخاطر الموجودة في العمل المولد",
        "ملاحظات عملية لمطوريك",
        "توجيه لممارسات التطوير المدعوم بالذكاء الاصطناعي",
        "تحديثات عن التقدم عند نقاط المراجعة المتفق عليها",
      ],
    },
    plans: {
      heading: "الخطط الشهرية",
      intro:
        "الأسعار فئات شهرية تقديرية مبنية على نطاق التعاون. يُؤكد السعر النهائي بعد اجتماع تعريفي مجاني لمدة ٣٠ دقيقة وأي دراسة إضافية لاحقة.",
      tiers: [
        {
          name: "إشراف خفيف",
          involvement: "٤ ساعات/شهر",
          price: "$300–$400/شهر",
          description:
            "مراجعة دورية للعمل المولد بالذكاء الاصطناعي. الأنسب عندما يستخدم فريقك الذكاء الاصطناعي أحياناً وتريد فحصاً خبيراً لما ينتجه.",
          features: [
            "مراجعة دورية للشيفرة المتفق عليها",
            "تحديد الأخطاء والفجوات الأمنية",
            "ملاحظات مكتوبة بعد كل مراجعة",
            "ملخص بالنتائج والأولويات",
          ],
        },
        {
          name: "إشراف منتظم",
          involvement: "٨ ساعات/شهر",
          price: "$500–$750/شهر",
          description:
            "مراجعات منتظمة للشيفرة والمعمارية مع توجيه للمطورين. الأنسب عندما أصبح الذكاء الاصطناعي جزءاً من سير عملك اليومي وتريد إشرافاً مستمراً.",
          features: [
            "كل ما في الإشراف الخفيف",
            "مراجعات منتظمة للشيفرة والمعمارية",
            "توجيه المطورين على الممارسات المدعومة بالذكاء الاصطناعي",
            "قائمة مخاطر مرتبة للعمل المولد",
            "استجابة أسرع من الإشراف الخفيف",
          ],
        },
        {
          name: "إشراف مكثف",
          involvement: "١٦ ساعة/شهر",
          price: "$1,000+/شهر",
          description:
            "إشراف هندسي أكثر تكراراً على العمل المولد. الأنسب عندما يكون مخرج الذكاء الاصطناعي محورياً في تسليمك وتريد مشاركة أعمق.",
          features: [
            "كل ما في الإشراف المنتظم",
            "مراجعات أكثر تكراراً خلال الشهر",
            "توجيه أقرب للمعمارية والجودة",
            "مراجعة التغييرات عالية الخطورة المولدة",
            "استجابة أعلى ضمن الساعات المتفق عليها",
          ],
        },
      ],
      note: "هذه أسعار تقديرية وليست أسعاراً ثابتة. تستلم السعر النهائي بعد اجتماع تعريفي مجاني لمدة ٣٠ دقيقة وأي دراسة إضافية. يُقدم نطاق العمل والجدول الزمني وشروط الدفع قبل أن نبدأ.",
    },
    howItWorks: {
      heading: "كيف تعمل الخدمة",
      steps: [
        "احجز اجتماعاً تعريفياً مجانياً لمدة ٣٠ دقيقة لنناقش وضعك وأهدافك.",
        "نتفق على النطاق وسعة المراجعة والخطة الشهرية المناسبة.",
        "تستلم عرضاً مكتوباً يتضمن النطاق والجدول الزمني والسعر.",
        "بعد الموافقة والدفعة الأولى يبدأ التجهيز.",
        "أبدأ مراجعة عملك المولد مع تحديثات ونقاط مراجعة دورية.",
      ],
    },
    faq: {
      heading: "أسئلة شائعة",
      items: [
        {
          q: "هل تراجع كل ما ينتجه فريقنا؟",
          a: "لا. أراجع العمل المتفق عليه ضمن ساعات خطتك الشهرية. نحدد أولويات المراجعة معاً أثناء التجهيز، وتحظى التغييرات الأكثر خطورة بالاهتمام أولاً.",
        },
        {
          q: "ما سرعة استجابتك للأسئلة؟",
          a: "توقعات الاستجابة تتوافق مع ساعات خطتك. الخطط الأعلى تشمل استجابة أسرع، لكنني لست متاحاً فورياً على مدار الساعة — أزمنة الاستجابة المتفق عليها جزء من العرض.",
        },
        {
          q: "هل تعني المراجعة شيفرة خالية من الأخطاء مضمونة؟",
          a: "لا مراجعة صادقة يمكن أن تعد بذلك. أحدد المشاكل وأشرحها ضمن النطاق المراجع مما يقلل الخطورة كثيراً، لكن المسؤولية النهائية عن شيفرة الإنتاج تبقى مع فريقك — بما فيها الشيفرة التي لم تكن جزءاً من المراجعة.",
        },
        {
          q: "كيف يتم الدفع؟",
          a: "تُدفع الاستحقاقات الشهرية وفق الشروط المتفق عليها، عادة في بداية كل شهر. ترى دائماً النطاق والجدول الزمني وشروط الدفع في العرض قبل الالتزام.",
        },
        {
          q: "هل يمكنني تغيير الخطة أو إنهاء التعاون؟",
          a: "نعم. الاستحقاقات شهرية. إذا تغيرت احتياجاتك، نعدل الخطة أو ننهي التعاون في نهاية شهر الفوترة، وفق شروط العرض.",
        },
      ],
    },
  },

  id: {
    cta: {
      serviceName: "AI Development Supervision",
      buttonLabel: "Pesan Pertemuan Gratis 30 Menit",
      smallPrint: smallPrint.id,
      afterPayment: {
        heading: "Apa yang terjadi setelah pembayaran",
        steps: afterPaymentSteps.id,
      },
    },
    hero: {
      title: "AI Development Supervision",
      subtitle:
        "AI membantu tim Anda membangun lebih cepat, tetapi Anda ragu apakah kode yang dihasilkan andal, aman, mudah dirawat, dan arsitekturnya kuat. Dapatkan engineer berpengalaman yang meninjau pekerjaan berbasis AI Anda dengan kapasitas bulanan yang disepakati.",
    },
    whoFor: {
      heading: "Untuk siapa layanan ini",
      items: [
        "Tim Anda menggunakan tools AI untuk menulis kode, dan outputnya bertumbuh lebih cepat dari yang bisa diperiksa.",
        "Anda merilis fitur hasil AI tetapi tidak yakin fitur itu aman dan dibangun dengan baik.",
        "Anda ingin engineer berpengalaman meninjau kode dan arsitektur hasil AI secara rutin.",
        "Anda butuh panduan kualitas bagi developer saat mereka mengadopsi pengembangan berbantuan AI.",
      ],
    },
    problem: {
      heading: "Masalah yang Anda hadapi",
      items: [
        "AI menulis kode dengan cepat, tetapi tidak ada yang berpengalaman memverifikasi bahwa kodenya bekerja dengan benar dan aman.",
        "Bug halus, celah keamanan, dan struktur buruk menyelinap ke codebase tanpa disadari.",
        "Developer Anda bergerak cepat dengan tools AI tetapi membiasakan pola yang menimbulkan masalah perawatan di kemudian hari.",
        "Anda menanggung risiko kode yang tidak pernah ditinjau oleh siapa pun yang senior.",
      ],
    },
    whatToExpect: {
      heading: "Apa yang bisa Anda harapkan",
      paragraphs: [
        "Dalam batas jam bulanan yang kita sepakati, saya meninjau kode dan arsitektur hasil AI Anda, mengidentifikasi masalah, memberikan masukan yang praktis, dan membimbing developer tentang cara menggunakan tools AI secara bertanggung jawab.",
        "Ini adalah ulasan dan pengawasan dengan kapasitas yang jelas — bukan pemantauan tanpa batas. Anda mendapat gambaran jelas tentang apa yang sudah diperiksa, apa yang perlu perhatian, dan bagaimana tim Anda bisa membaik.",
      ],
    },
    responsibilities: {
      heading: "Apa yang saya tangani — dan apa yang tetap menjadi tanggung jawab Anda",
      includedHeading: "Termasuk",
      included: [
        "Ulasan kode dan arsitektur hasil AI yang disepakati",
        "Identifikasi bug, celah keamanan, dan masalah kemudahan perawatan",
        "Masukan praktis yang bisa langsung ditindaklanjuti developer",
        "Panduan kualitas untuk praktik pengembangan berbantuan AI",
        "Tinjauan prioritas dan area risiko dalam pekerjaan hasil AI",
        "Pembaruan kemajuan pada titik tinjauan yang disepakati",
      ],
      excludedHeading: "Tidak termasuk",
      excluded: [
        "Pemantauan tanpa batas atas semua yang dihasilkan tim Anda",
        "Ketersediaan instan setiap kali ada pertanyaan",
        "Tanggung jawab atas kode yang belum ditinjau",
        "Jaminan hasil yang tidak saya kendalikan",
      ],
    },
    deliverables: {
      heading: "Apa yang Anda terima",
      items: [
        "Kode dan arsitektur yang telah ditinjau dengan temuan yang jelas",
        "Daftar masalah dan risiko berprioritas dalam pekerjaan hasil AI",
        "Masukan yang dapat ditindaklanjuti untuk developer Anda",
        "Panduan praktik pengembangan berbantuan AI",
        "Pembaruan kemajuan pada titik tinjauan yang disepakati",
      ],
    },
    plans: {
      heading: "Paket bulanan",
      intro:
        "Harga adalah kisaran anggaran bulanan estimasi berdasarkan ruang lingkup kemitraan. Harga akhir dikonfirmasi setelah pertemuan gratis 30 menit dan penemuan tambahan bila diperlukan.",
      tiers: [
        {
          name: "Pengawasan ringan",
          involvement: "4 jam/bulan",
          price: "$300–$400/bulan",
          description:
            "Ulasan berkala atas pekerjaan hasil AI. Paling cocok bila tim Anda sesekali menggunakan AI dan Anda ingin pemeriksaan berpengalaman atas hasilnya.",
          features: [
            "Ulasan berkala atas kode hasil AI yang disepakati",
            "Identifikasi bug dan celah keamanan",
            "Masukan tertulis setelah setiap ulasan",
            "Ringkasan temuan dan prioritas",
          ],
        },
        {
          name: "Pengawasan reguler",
          involvement: "8 jam/bulan",
          price: "$500–$750/bulan",
          description:
            "Ulasan kode dan arsitektur rutin plus bimbingan developer. Paling cocok bila AI menjadi bagian dari alur kerja harian Anda dan Anda ingin pengawasan berkelanjutan.",
          features: [
            "Semua fitur Pengawasan ringan",
            "Ulasan kode dan arsitektur rutin",
            "Bimbingan developer tentang praktik berbantuan AI",
            "Daftar risiko berprioritas untuk pekerjaan hasil AI",
            "Ekspektasi respons lebih cepat dari Pengawasan ringan",
          ],
        },
        {
          name: "Pengawasan intensif",
          involvement: "16 jam/bulan",
          price: "$1,000+/bulan",
          description:
            "Pengawasan teknik yang lebih sering atas pekerjaan hasil AI. Paling cocok bila output AI menjadi tulang punggung pengiriman Anda dan Anda ingin keterlibatan lebih dalam.",
          features: [
            "Semua fitur Pengawasan reguler",
            "Ulasan lebih sering selama bulan berjalan",
            "Bimbingan lebih dekat untuk arsitektur dan kualitas",
            "Ulasan perubahan hasil AI berisiko tinggi",
            "Ekspektasi respons lebih tinggi dalam jam yang disepakati",
          ],
        },
      ],
      note: "Ini adalah estimasi, bukan harga tetap. Anda menerima penawaran akhir setelah pertemuan gratis 30 menit dan penemuan tambahan bila diperlukan. Ruang lingkup, jadwal, dan syarat pembayaran diberikan sebelum kita mulai.",
    },
    howItWorks: {
      heading: "Cara kerjanya",
      steps: [
        "Pesan pertemuan gratis 30 menit untuk membahas situasi dan tujuan Anda.",
        "Kita sepakati ruang lingkup, kapasitas ulasan, dan paket bulanan yang sesuai.",
        "Anda menerima proposal tertulis berisi ruang lingkup, jadwal, dan harga.",
        "Setelah disetujui dan pembayaran awal, onboarding dimulai.",
        "Saya mulai meninjau pekerjaan hasil AI Anda dengan pembaruan dan titik tinjauan rutin.",
      ],
    },
    faq: {
      heading: "Pertanyaan yang sering diajukan",
      items: [
        {
          q: "Apakah Anda meninjau semua yang dihasilkan tim kami?",
          a: "Tidak. Saya meninjau pekerjaan yang kita sepakati dalam jam bulanan paket Anda. Kita menentukan prioritas ulasan bersama saat onboarding, dan perubahan berisiko lebih tinggi didahulukan.",
        },
        {
          q: "Seberapa cepat Anda merespons pertanyaan?",
          a: "Ekspektasi respons mengikuti jam paket Anda. Paket lebih tinggi mencakup respons lebih cepat, tetapi saya tidak tersedia instan sepanjang waktu — waktu respons yang disepakati merupakan bagian dari proposal.",
        },
        {
          q: "Apakah kode yang ditinjau berarti dijamin bebas bug?",
          a: "Tidak ada ulasan yang jujur bisa menjanjikan itu. Saya mengidentifikasi dan menjelaskan masalah dalam ruang lingkup yang ditinjau, yang sangat menurunkan risiko, tetapi tanggung jawab akhir atas kode produksi tetap di tim Anda — termasuk kode yang bukan bagian dari ulasan.",
        },
        {
          q: "Bagaimana sistem pembayarannya?",
          a: "Retainer bulanan dibayar sesuai syarat yang disepakati, biasanya di awal bulan. Anda selalu melihat ruang lingkup, jadwal, dan syarat pembayaran dalam proposal sebelum berkomitmen.",
        },
        {
          q: "Bisakah saya mengubah atau mengakhiri kemitraan?",
          a: "Bisa. Retainer berjalan per bulan. Jika kebutuhan Anda berubah, kita sesuaikan paket atau akhiri di akhir bulan tagihan, sesuai syarat dalam proposal.",
        },
      ],
    },
  },
};
