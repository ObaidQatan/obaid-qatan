import type { L10n, RetainerContent } from "./types";
import { sharedSmallPrint, sharedAfterPayment } from "./sharedCtaCopy";

export const aiDevelopmentSupervisionContent: L10n<RetainerContent> = {
  en: {
    cta: {
      serviceName: "AI Development Supervision",
      buttonLabel: "Book a Free 30-Minute Meeting",
      smallPrint: sharedSmallPrint.en,
      afterPayment: sharedAfterPayment.en,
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
        "You need quality guidance for your developers as they adopt AI-assisted development. If you do not have in-house developers yet and AI is building the product on its own, the [Technical Co-founder](/pricing/technical-co-founder) service covers hands-on building and technical leadership, and [AI Code Rescue](/pricing/ai-code-rescue) handles quality and repair.",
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
        "This is review and oversight at a defined capacity, not unlimited monitoring. You get a clear picture of what has been checked, what needs attention, and how your team can improve.",
      ],
    },
    responsibilities: {
      heading: "What I take care of, and what stays with you",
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
          a: "Response expectations match your plan's hours. Higher plans include faster responses, but I am not instantly available around the clock, agreed response times are part of the proposal.",
        },
        {
          q: "Does reviewed code mean guaranteed bug-free?",
          a: "No honest review can promise that. I identify and explain issues within the reviewed scope, which sharply reduces risk, but ultimate responsibility for production code stays with your team, including code that was not part of the review.",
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
      serviceName: "الإشراف على تطوير الذكاء الاصطناعي",
      buttonLabel: "خلينا ناخذ مكالمة 30 دقيقة مجاناً",
      smallPrint: sharedSmallPrint.ar,
      afterPayment: sharedAfterPayment.ar,
    },
    hero: {
      title: "الإشراف على تطوير الذكاء الاصطناعي",
      subtitle:
        "الذكاء الاصطناعي يخلي فريقك يبني أسرع، بس ما أنت متأكد إن الأكواد اللي كتبها الذكاء الاصطناعي مضبوطة وآمنة وسهلة التعديل بعدين ولا لا. أنا مهندس خبير، أراجع لك كل شهر شغل فريقك اللي كتبه الذكاء الاصطناعي، بساعات نتفق عليها.",
    },
    whoFor: {
      heading: "لمن هذه الخدمة",
      items: [
        "فريقك قاعد يستخدم أدوات الذكاء الاصطناعي عشان يكتب الأكواد، والنتايج طالعة أسرع من قدرتكم على مراجعتها.",
        "تنزل ميزات كتبها الذكاء الاصطناعي، بس ما أنت متأكد إنها آمنة ومتسوية زين.",
        "تبغى مهندس خبير يراجع الأكواد وبنية النظام اللي كتبها الذكاء الاصطناعي كل فترة.",
        "تبغى حد يضبط جودة شغل مطوريك وهم يشتغلون مع الذكاء الاصطناعي. وإذا ما عندك مطورين أصلاً والذكاء الاصطناعي قاعد يبني المنتج لحاله، خدمة [الشريك التقني المؤسس (Technical Co-founder)](/pricing/technical-co-founder) تشيل البناء الفعلي والقيادة التقنية، وخدمة [تصليح أكواد الذكاء الاصطناعي (AI Code Rescue)](/pricing/ai-code-rescue) تشيل الجودة والإصلاح.",
      ],
    },
    problem: {
      heading: "المشكلة اللي تواجهك",
      items: [
        "الذكاء الاصطناعي يكتب الأكواد بسرعة، بس ما فيه أحد خبير تأكد إنها تشتغل صح وبأمان.",
        "أخطاء خفية وفجوات أمنية وبنية ضعيفة تنزل على الكود بدون ما أحد يلاحظها.",
        "مطوريك يسرعون شغلهم مع أدوات الذكاء الاصطناعي، بس يتعلمون عادات تسوي مشاكل صيانة بعدين.",
        "وأنت اللي شايل المخاطرة لأن ما فيه أحد كبير راجع الأكواد فعلياً.",
      ],
    },
    whatToExpect: {
      heading: "وش تتوقع؟",
      paragraphs: [
        "في الساعات الشهرية اللي نتفق عليها، أراجع الأكواد وبنية النظام اللي كتبها الذكاء الاصطناعي، أحدد المشاكل، أعطيك ملاحظات عملية، وأوجه مطوريك كيف يستخدمون أدوات الذكاء الاصطناعي بدون مشاكل.",
        "هذي مراجعة وإشراف بحجم معين، مو مراقبة على طول اليوم. بتشوف صورة واضحة: وش انفحص، ووش يحتاج انتباهك، وكيف فريقك يتحسن.",
      ],
    },
    responsibilities: {
      heading: "أنا وش أشيل، ووش يبقى عليك؟",
      includedHeading: "أنا أشيلها",
      included: [
        "مراجعة الأكواد وبنية النظام اللي كتبها الذكاء الاصطناعي والمتفق عليها",
        "تحديد الأخطاء والفجوات الأمنية ومشاكل سهولة التعديل",
        "ملاحظات عملية مطوريك يقدرون يمشون عليها زين",
        "ضبط جودة لممارسات التطوير مع الذكاء الاصطناعي",
        "مراجعة الأولويات وأماكن الخطورة في الشغل اللي كتبه الذكاء الاصطناعي",
        "أخبارك عن التقدم في نقاط المراجعة المتفق عليها",
      ],
      excludedHeading: "أنا ما أشيلها",
      excluded: [
        "مراقبة كل شي ينتجه فريقك بدون حدود",
        "إني أكون متوفر فورياً كل ما يطلع سؤال",
        "المسؤولية عن أكواد ما انراجعت",
        "ضمان نتائج ما أملك السيطرة عليها",
      ],
    },
    deliverables: {
      heading: "وش تستلم؟",
      items: [
        "أكواد وبنية نظام منراجعين بنتائج واضحة",
        "قائمة مرتبة بالمشاكل والمخاطر اللي لقيناها في الشغل اللي كتبه الذكاء الاصطناعي",
        "ملاحظات عملية لمطوريك",
        "توجيه لممارسات التطوير مع الذكاء الاصطناعي",
        "أخبارك عن التقدم في نقاط المراجعة المتفق عليها",
      ],
    },
    plans: {
      heading: "الأسعار",
      intro:
        "الأسعار خانات شهرية تقريبية حسب حجم الشغل. السعر النهائي نثبته بعد مكالمة تعارف مجانية ٣٠ دقيقة ونتكلم ونشوف وضعك.",
      tiers: [
        {
          name: "إشراف خفيف",
          involvement: "٤ ساعات/شهر",
          price: "$300–$400/شهر",
          description:
            "مراجعة كل فترة للشغل اللي كتبه الذكاء الاصطناعي. زين لما فريقك يستخدم الذكاء الاصطناعي أحياناً وتبغى أحد خبير يطالع اللي طلع منه.",
          features: [
            "مراجعة كل فترة للأكواد المتفق عليها",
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
            "مراجعات منتظمة للأكواد وبنية النظام مع توجيه لمطوريك. زين لما صار الذكاء الاصطناعي جزء من شغلك اليومي وتبغى إشراف ثابت.",
          features: [
            "كل اللي في الإشراف الخفيف",
            "مراجعات منتظمة للأكواد وبنية النظام",
            "توجيه مطوريك على الممارسات الصح مع الذكاء الاصطناعي",
            "قائمة مخاطر مرتبة للشغل اللي كتبه الذكاء الاصطناعي",
            "استجابة أسرع من الإشراف الخفيف",
          ],
        },
        {
          name: "إشراف مكثف",
          involvement: "١٦ ساعة/شهر",
          price: "$1,000+/شهر",
          description:
            "إشراف هندسي أكثر تكراراً على الشغل اللي كتبه الذكاء الاصطناعي. زين لما شغل الذكاء الاصطناعي هو الأساس عندك وتبغى مشاركة أعمق.",
          features: [
            "كل اللي في الإشراف المنتظم",
            "مراجعات أكثر خلال الشهر",
            "توجيه أقرب لبنية النظام والجودة",
            "مراجعة التغييرات الخطرة من الشغل اللي كتبه الذكاء الاصطناعي",
            "استجابة أعلى في الساعات المتفق عليها",
          ],
        },
      ],
      note: "هذي أرقام تقريبية، مو أسعار نهائية. تستلم السعر النهائي بعد مكالمة تعارف مجانية ٣٠ دقيقة ونتكلم ونشوف وضعك. حجم الشغل والجدول وشروط الدفع نعطيك إياها قبل لا نبدأ.",
    },
    howItWorks: {
      heading: "كيف نشتغل؟",
      steps: [
        "خلينا ناخذ مكالمة 30 دقيقة مجاناً ونتكلم عن وضعك وأهدافك.",
        "نتفق على حجم الشغل وسعة المراجعة والخطة الشهرية اللي تناسبك.",
        "تستلم عرض مكتوب فيه حجم الشغل والجدول والسعر.",
        "بعد ما توافق وتدفع الدفعة الأولى، نبدأ التجهيز.",
        "أبدأ أراجع شغلك اللي كتبه الذكاء الاصطناعي مع أخبارك ونقاط مراجعة كل فترة.",
      ],
    },
    faq: {
      heading: "الأسئلة الشائعة",
      items: [
        {
          q: "هل تراجع كل شي ينتجه فريقنا؟",
          a: "لا. أراجع الشغل اللي نتفق عليه في ساعات خطتك الشهرية. نحدد أولويات المراجعة مع بعض أثناء التجهيز، والتغييرات الأكثر خطورة نبدأ فيها أول.",
        },
        {
          q: "كم سرعة ردك على الأسئلة؟",
          a: "سرعة الرد حسب ساعات خطتك. الخطط الأعلى فيها رد أسرع، بس ما أنا متوفر فورياً ٢٤ ساعة، وأوقات الرد المتفق عليها تكون مكتوبة في العرض.",
        },
        {
          q: "هل معناها إن الكود المنراجع مضمون بدون أخطاء؟",
          a: "ما فيه مراجعة صادقة تقدر تضمن كذا. أحدد المشاكل وأشرحها في اللي انراجع، وهذا يقلل الخطر بشكل كبير، بس المسؤولية النهائية عن أكواد النظام الشغال تبقى مع فريقك، حتى الأكواد اللي ما انراجعت أصلاً.",
        },
        {
          q: "كيف يمشي الدفع؟",
          a: "الاشتراك الشهري يُدفع حسب الشروط المتفق عليها، غالباً بداية كل شهر. تشوف حجم الشغل والجدول وشروط الدفع في العرض قبل لا تلتزم.",
        },
        {
          q: "أقدر أغير الخطة أو أوقف التعاون؟",
          a: "أكيد. الاشتراك شهري. إذا تغيرت احتياجاتك، نعدل الخطة أو ننهي التعاون بنهاية شهر الدفع، حسب شروط العرض.",
        },
      ],
    },
  },

  id: {
    cta: {
      serviceName: "AI Development Supervision",
      buttonLabel: "Pesan Pertemuan Gratis 30 Menit",
      smallPrint: sharedSmallPrint.id,
      afterPayment: sharedAfterPayment.id,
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
        "Anda butuh panduan kualitas bagi developer saat mereka mengadopsi pengembangan berbantuan AI. Jika Anda belum punya developer internal dan AI yang membangun produk sendirian, layanan [Technical Co-founder](/pricing/technical-co-founder) mencakup pembangunan dan kepemimpinan teknis langsung, dan [AI Code Rescue](/pricing/ai-code-rescue) menangani kualitas dan perbaikan.",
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
        "Ini adalah ulasan dan pengawasan dengan kapasitas yang jelas, bukan pemantauan tanpa batas. Anda mendapat gambaran jelas tentang apa yang sudah diperiksa, apa yang perlu perhatian, dan bagaimana tim Anda bisa membaik.",
      ],
    },
    responsibilities: {
      heading: "Apa yang saya tangani, dan apa yang tetap menjadi tanggung jawab Anda",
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
          a: "Ekspektasi respons mengikuti jam paket Anda. Paket lebih tinggi mencakup respons lebih cepat, tetapi saya tidak tersedia instan sepanjang waktu, waktu respons yang disepakati merupakan bagian dari proposal.",
        },
        {
          q: "Apakah kode yang ditinjau berarti dijamin bebas bug?",
          a: "Tidak ada ulasan yang jujur bisa menjanjikan itu. Saya mengidentifikasi dan menjelaskan masalah dalam ruang lingkup yang ditinjau, yang sangat menurunkan risiko, tetapi tanggung jawab akhir atas kode produksi tetap di tim Anda, termasuk kode yang bukan bagian dari ulasan.",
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
