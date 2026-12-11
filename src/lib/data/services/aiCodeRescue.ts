import type { L10n, ProjectContent } from "./types";
import { sharedSmallPrint, sharedAfterPayment } from "./sharedCtaCopy";

export const aiCodeRescueContent: L10n<ProjectContent> = {
  en: {
    cta: {
      serviceName: "AI Code Rescue",
      buttonLabel: "Book a Free 30-Minute Meeting",
      smallPrint: sharedSmallPrint.en,
      afterPayment: sharedAfterPayment.en,
    },
    hero: {
      title: "AI Code Rescue",
      subtitle:
        "Your AI-built app looks promising, but bugs, unreliable behavior, security concerns, or messy code make you nervous about launching it. First, a paid technical assessment with a clear findings report and repair priorities, then, if you approve, a separately scoped repair and production-readiness engagement.",
    },
    warningSigns: {
      heading: "Warning signs you may recognize",
      items: [
        "The app works in demos but breaks in real use.",
        "Bugs you thought were fixed keep coming back.",
        "You are not sure the code is secure or how to check.",
        "Every small change seems to break something else.",
        "Nobody on your team can confidently explain how the code fits together.",
        "You are worried about what happens when real users arrive. If you have not started building yet but plan heavy AI-assisted development, [AI Development Supervision](/pricing/ai-development-supervision) fits better; if you need ongoing technical leadership, see [Fractional CTO](/pricing/fractional-cto).",
      ],
    },
    whatAddressed: {
      heading: "What can be addressed",
      items: [
        "Recurring bugs and unstable behavior",
        "Security weaknesses and risky code patterns",
        "Messy or hard-to-maintain AI-generated code",
        "Missing error handling, logging, and tests",
        "Performance problems and slow pages",
        "Deployment and production-readiness gaps",
      ],
    },
    whatToExpect: {
      heading: "What to expect",
      paragraphs: [
        "This service happens in two separate steps. The first step is a paid technical assessment: I review your codebase, find what is actually wrong, and give you a written report with prioritized risks and a practical repair plan. You own that report whether or not we continue.",
        "The second step is repair and productionization, and it only starts if you approve it. It is scoped and priced separately, based on the issues the assessment found. You are never committed to the second step to get the first one.",
      ],
    },
    assessment: {
      heading: "The technical assessment: what it covers",
      paragraphs: [
        "The assessment reviews your codebase, architecture, and current behavior. The depth of review matches the bracket you choose: a small focused review for a compact app, or a deep investigation for a larger, more complex system.",
        "When it is done, you receive a findings report with prioritized risks and issues, technical recommendations, and a practical repair plan. The smallest bracket is a focused review, it is not a comprehensive audit of a large or complex application.",
      ],
    },
    process: {
      heading: "How it works",
      phases: [
        {
          title: "Introductory meeting",
          description:
            "A free 30-minute call to understand your situation and check whether this service fits. It is not a technical consultation or code review.",
        },
        {
          title: "Paid technical assessment",
          description:
            "I review your code at the depth of the selected bracket and deliver a written report with findings, prioritized risks, recommendations, and a repair plan.",
        },
        {
          title: "Repair estimate",
          description:
            "Based on the assessment, you receive a separate written estimate for repair and productionization work: scope, timeline, and price.",
        },
        {
          title: "Repair and productionization",
          description:
            "If you approve, I fix the prioritized issues, stabilize the app, and prepare it for real production use, with testing and review points.",
        },
        {
          title: "Handover",
          description:
            "You receive the stabilized codebase, a summary of what changed, and guidance for keeping it healthy after launch.",
        },
      ],
    },
    deliverables: {
      heading: "What you receive",
      items: [
        "A written assessment report with findings",
        "A prioritized list of risks and issues",
        "Technical recommendations you can act on",
        "A practical, staged repair plan",
        "Repaired and stabilized code (after approved repair work)",
        "A production-readiness summary after handover",
      ],
    },
    pricing: {
      heading: "Pricing",
      intro:
        "Prices are estimated budget brackets based on scope and expected effort. The final price is confirmed after the free 30-minute meeting and any needed discovery.",
      groups: [
        {
          groupName: "Technical assessment",
          groupNote:
            "A paid, separate engagement. You receive the findings report whether or not you continue to repair work.",
          tiers: [
            {
              name: "Small codebase / focused review",
              involvement: "4–6 hours",
              price: "$250–$350",
              description:
                "A focused review of a compact app or a specific problem area.",
              features: [
                "Code and architecture review",
                "Findings report",
                "Prioritized risks and issues",
                "Repair recommendations",
              ],
            },
            {
              name: "Medium codebase / broader review",
              involvement: "8–14 hours",
              price: "$450–$750",
              description:
                "A broader review across multiple parts of the application.",
              features: [
                "Everything in the small review",
                "Wider coverage of modules and flows",
                "Security and maintainability checks",
                "Practical repair plan",
              ],
            },
            {
              name: "Complex system / deep investigation",
              involvement: "16–30 hours",
              price: "$900+",
              description:
                "A deep investigation of a larger or more complex system.",
              features: [
                "Everything in the medium review",
                "Deep architecture and data-flow analysis",
                "Performance and production-readiness review",
                "Detailed staged repair plan",
              ],
            },
          ],
        },
        {
          groupName: "Repair & productionization",
          groupNote:
            "Estimated after the assessment, based on the actual issues found. Priced separately from the assessment fee.",
          tiers: [
            {
              name: "Isolated fixes",
              involvement: "10–20 hours",
              price: "$500–$1,000",
              description:
                "Fixing specific, well-defined issues found in the assessment.",
              features: [
                "Prioritized bug fixes",
                "Targeted testing of fixed areas",
                "Progress updates",
              ],
            },
            {
              name: "Stabilization",
              involvement: "20–50 hours",
              price: "$1,000–$2,500",
              description:
                "Making the app reliable enough for real production use.",
              features: [
                "Broader bug fixing and hardening",
                "Error handling and logging improvements",
                "Regression testing",
                "Review points during the work",
              ],
            },
            {
              name: "Productionization",
              involvement: "50–100 hours",
              price: "$2,500+",
              description:
                "Taking the app from promising prototype to production-ready software.",
              features: [
                "Everything in Stabilization",
                "Security and performance work",
                "Deployment and monitoring readiness",
                "Documentation and handover",
              ],
            },
          ],
        },
      ],
      note: "The assessment is paid and separate from repair work. Repair is estimated after the assessment, based on the issues found. The lowest assessment tier is a focused review, not a comprehensive audit. The final estimate is confirmed after the free 30-minute meeting and any needed discovery. Displayed effort and prices are estimates, not fixed commitments, and a plus sign means the work can exceed the shown amount when scope requires it.",
    },
    faq: {
      heading: "Frequently asked questions",
      items: [
        {
          q: "Is the 30-minute meeting a free consultation or code review?",
          a: "No. The free meeting is only to understand your situation and check whether the service is a good fit. Any technical review, audit, or code review is the paid assessment.",
        },
        {
          q: "Is the assessment free if I continue to repair work?",
          a: "No. The assessment is always a separate paid engagement. You receive the findings report and repair plan regardless of whether we continue, and repair pricing is quoted separately.",
        },
        {
          q: "Do I have to commit to repair work after the assessment?",
          a: "No. The report is yours either way. You can proceed with me, take the plan to another developer, or use it internally.",
        },
        {
          q: "How is the repair price decided?",
          a: "Based on the issues the assessment actually finds. You receive a written estimate with scope, timeline, and price before any repair work begins.",
        },
        {
          q: "Can the cheapest assessment tier cover a large app?",
          a: "No. The smallest tier is a focused review of a compact app or a specific area. A large or complex system needs a broader review to be meaningful.",
        },
        {
          q: "Will my app be production-ready at the lowest repair tier?",
          a: "Not necessarily. Isolated fixes address specific issues. If the assessment shows broader problems, stabilization or productionization is the honest recommendation, this is decided from evidence, not upselling.",
        },
      ],
    },
  },

  ar: {
    cta: {
      serviceName: "تصليح أكواد الذكاء الاصطناعي",
      buttonLabel: "خلينا ناخذ مكالمة 30 دقيقة مجاناً",
      smallPrint: sharedSmallPrint.ar,
      afterPayment: sharedAfterPayment.ar,
    },
    hero: {
      title: "تصليح أكواد الذكاء الاصطناعي (AI Code Rescue)",
      subtitle:
        "تطبيقك اللي بنيته بالذكاء الاصطناعي واعد، بس الأخطاء والتقطيع في الأداء ومخاوف الحماية والأكواد الغير منظمة خلّتك متردد تطلق المشروع. أول خطوة: تقييم تقني مدفوع يعطيك تقرير واضح بالنتائج وأولويات الإصلاح. بعدها، إذا وافقت، نشتغل ضمن عقد منفصل للإصلاح وتجهيز المشروع للنشر.",
    },
    warningSigns: {
      heading: "علامات ممكن تلاحظها",
      items: [
        "المشروع يشتغل في العرض التجريبي بس ينكسر مع الاستخدام الحقيقي.",
        "أخطاء حسبتها اتصلحت ترجع تطلع مرة ثانية.",
        "ما أنت متأكد إن الأكواد آمنة، وما تدري كيف تتأكد.",
        "كل تعديل صغير يكسر شي ثاني.",
        "ما فيه أحد في فريقك يقدر يشرح لك كيف الأكواد مربوطة ببعضها.",
        "تخاف من اليوم اللي يجون فيه مستخدمين حقيقيين. إذا لسى ما بديت في بناء المشروع لكن تبغى تعتمد على الذكاء الاصطناعي في التطوير، خدمة [الإشراف على تطوير الذكاء الاصطناعي (AI Development Supervision)](/pricing/ai-development-supervision) أحسن لك؛ وإذا تبغى قيادة تقنية مستمرة، شوف [المدير التقني الجزئي (Fractional CTO)](/pricing/fractional-cto).",
      ],
    },
    whatAddressed: {
      heading: "وش نقدر نعالج؟",
      items: [
        "أخطاء متتكررة و تجربة غير مستقرة ",
        "ثغرات حماية وأنماط أكواد خطرة",
        "أكواد كتبها الذكاء الاصطناعي وغير منظمة وصعبة الصيانة",
        "ما فيه معالجة أخطاء ولا تسجيل (logging) ولا اختبارات",
        "مشاكل في الأداء وصفحات بطيئة",
        "نواقص في النشر والجاهزية للمستخدمين",
      ],
    },
    whatToExpect: {
      heading: "وش تتوقع؟",
      paragraphs: [
        "الخدمة تمشي على خطوتين منفصلتين. الخطوة الأولى تقييم تقني مدفوع: أراجع أكوادك، أشوف وش المكسور فعلاً، وأعطيك تقرير مكتوب فيه المخاطر مرتبة حسب الأهمية وخطة إصلاح عملية. التقرير لك سواء كمّلنا مع بعض ولا لا.",
        "الخطوة الثانية هي الإصلاح والتجهيز للنشر، وما تبدأ إلا برضاك. نحدد نطاقها وسعرها بشكل منفصل حسب المشاكل اللي طلعها التقييم. مو شرط تكمل للخطوة الثانية عشان تاخذ الأولى.",
      ],
    },
    assessment: {
      heading: "التقييم التقني، وش يشمل؟",
      paragraphs: [
        "التقييم يراجع أكوادك وبنية النظام وسلوك المشروع الحالي. وعمق المراجعة على حسب الفئة اللي تختارها: مراجعة مركزة لتطبيق صغير، أو تحقيق عميق لنظام أكبر وأعقد.",
        "لما نخلص، تستلم تقرير نتائج فيه المخاطر والمشاكل مرتبة حسب الأهمية، وتوصيات تقنية، وخطة إصلاح عملية. أصغر فئة هي مراجعة مركزة، مو تدقيق شامل لتطبيق كبير أو معقد.",
      ],
    },
    process: {
      heading: "كيف نشتغل؟",
      phases: [
        {
          title: "مكالمة تقييم للوضع",
          description:
            "مكالمة مجانية ٣٠ دقيقة نتكلم فيها عن وضعك ونتأكد إن الخدمة تناسبك. مو استشارة تقنية ولا مراجعة أكواد.",
        },
        {
          title: "التقييم التقني المدفوع",
          description:
            "أراجع أكوادك بعمق حسب الفئة اللي اخترتها وأسلمك تقرير مكتوب فيه النتائج والمخاطر مرتبة والتوصيات وخطة الإصلاح.",
        },
        {
          title: "تقدير الإصلاح",
          description:
            "بناءً على التقييم، تستلم تقدير مكتوب منفصل لشغل الإصلاح والتجهيز: حجم الشغل والمدة والسعر.",
        },
        {
          title: "الإصلاح والتجهيز للنشر",
          description:
            "إذا وافقت، أصلح المشاكل حسب أهميتها، وأجهز المشروع للاستخدام الحقيقي، مع الاختبار.",
        },
        {
          title: "التسليم",
          description:
            "تستلم الأكواد وملخص لكل اللي تغير، وإرشادات تحافظ بها على المشروع بعد النشر.",
        },
      ],
    },
    deliverables: {
      heading: "وش تستلم؟",
      items: [
        "تقرير تقييم مكتوب بالنتائج",
        "قائمة مخاطر ومشاكل مرتبة حسب الأهمية",
        "توصيات تقنية تقدر تنفذها",
        "خطة إصلاح عملية على مراحل",
        "أكواد سليمة ومنظمة (بعد ما توافق على شغل الإصلاح)",
        "ملخص جاهزية للنشر بعد التسليم",
      ],
    },
    pricing: {
      heading: "الأسعار",
      intro:
        "الأسعار تقديرات تقريبية على حسب حجم الشغل والجهد المتوقع. السعر النهائي نثبته بعد المكالمة المجانية ٣٠ دقيقة وأي توضيحات إضافية.",
      groups: [
        {
          groupName: "التقييم التقني",
          groupNote:
            "تعاقد مدفوع ومنفصل. تستلم تقرير النتائج سواء كملت للإصلاح ولا لا.",
          tiers: [
            {
              name: "أكواد صغيرة / مراجعة مركزة",
              involvement: "٤–٦ ساعات",
              price: "$250–$350",
              description:
                "مراجعة مركزة لتطبيق صغير أو منطقة مشكلة محددة.",
              features: [
                "مراجعة الأكواد وبنية النظام",
                "تقرير بالنتائج",
                "مخاطر ومشاكل مرتبة حسب الأهمية",
                "توصيات الإصلاح",
              ],
            },
            {
              name: "أكواد متوسطة / مراجعة أوسع",
              involvement: "٨–١٤ ساعة",
              price: "$450–$750",
              description:
                "مراجعة أوسع تغطي أجزاء كثيرة من المشروع.",
              features: [
                "كل اللي في المراجعة الصغيرة",
                "تغطية أوسع للأجزاء والتدفقات",
                "فحوصات حماية وسهولة صيانة",
                "خطة إصلاح عملية",
              ],
            },
            {
              name: "نظام معقد / تحقيق عميق",
              involvement: "١٦–٣٠ ساعة",
              price: "$900+",
              description:
                "تحقيق عميق لنظام أكبر أو أعقد.",
              features: [
                "كل اللي في المراجعة المتوسطة",
                "تحليل عميق لبنية النظام وتدفق البيانات",
                "مراجعة الأداء والجاهزية للنشر",
                "خطة إصلاح مفصلة على مراحل",
              ],
            },
          ],
        },
        {
          groupName: "الإصلاح والتجهيز للنشر",
          groupNote:
            "يُقدَّر بعد التقييم بناءً على المشاكل الفعلية، وله سعر منفصل عن رسوم التقييم.",
          tiers: [
            {
              name: "إصلاحات محددة",
              involvement: "١٠–٢٠ ساعة",
              price: "$500–$1,000",
              description:
                "إصلاح مشاكل محددة وواضحة طلعها التقييم.",
              features: [
                "إصلاح أخطاء مرتبة حسب الأهمية",
                "اختبار موجّه للأجزاء اللي أصلحتها",
                "تحديثات عن التقدم",
              ],
            },
            {
              name: "الاستقرار",
              involvement: "٢٠–٥٠ ساعة",
              price: "$1,000–$2,500",
              description:
                "نوصل المشروع لدرجة من الاستقرار يكفي للاستخدام الحقيقي.",
              features: [
                "إصلاح أخطاء على نطاق أوسع",
                "تحسين معالجة الأخطاء والتسجيل (logging)",
                "اختبارات ما ترجع المشاكل القديمة (Regression)",
                "نقاط مراجعة أثناء الشغل",
              ],
            },
            {
              name: "التجهيز للنشر",
              involvement: "٥٠–١٠٠ ساعة",
              price: "$2,500+",
              description:
                "نحول المشروع من نموذج واعد إلى برنامج جاهز للاستخدام الحقيقي.",
              features: [
                "كل اللي في خطة الاستقرار",
                "شغل حماية وأداء",
                "جاهزية نشر ومراقبة",
                "توثيق وتسليم",
              ],
            },
          ],
        },
      ],
      note: "التقييم مدفوع ومنفصل عن شغل الإصلاح. الإصلاح نقدّره بعد التقييم حسب المشاكل اللي نكتشفها. أصغر فئة تقييم هي مراجعة مركزة، مو تدقيق شامل. التقدير النهائي نثبته بعد المكالمة المجانية ٣٠ دقيقة وأي توضيحات إضافية. الجهد والأسعار المعروضة تقديرية مو التزامات ثابتة، وعلامة + معناها إن الشغل ممكن يتجاوز المبلغ المعروض حسب حجم الشغل.",
    },
    faq: {
      heading: "الأسئلة الشائعة",
      items: [
        {
          q: "هل المكالمة المجانية استشارة تقنية ولا مراجعة أكواد مجانية؟",
          a: "لا. المكالمة المجانية بس عشان نفهم وضعك ونتأكد إن الخدمة تناسبك. أي مراجعة تقنية أو تدقيق أو مراجعة أكواد يكون ضمن التقييم المدفوع.",
        },
        {
          q: "هل التقييم مجاني إذا كملت للإصلاح؟",
          a: "لا. التقييم دائماً تعاقد مدفوع ومنفصل. تستلم تقرير النتائج وخطة الإصلاح في كل الأحوال، وسعر الإصلاح يتحدد بشكل منفصل.",
        },
        {
          q: "هل أنا ملزم بطلب خدمة الإصلاح بعد خدمة الفحص؟",
          a: "لا. التقرير لك في كل الأحوال. تقدر تكمّل معي، أو تاخذ الخطة لمطور ثاني، أو تنفذها أنت وفريقك.",
        },
        {
          q: "كيف يتحدد سعر الإصلاح؟",
          a: "على حسب المشاكل اللي تظهر خلال عملية الفحص والتقييم. تستلم تقدير مكتوب فيه حجم الشغل والمدة والسعر قبل ما يبدأ أي إصلاح.",
        },
        {
          q: "هل الفئة الأرخص في التقييم تغطي المشاريع الكبيرة؟",
          a: "لا. الفئة الأصغر مراجعة مركزة لمشروع صغير أو جزئية محددة من مشروع. النظام الكبير أو المعقد يحتاج مراجعة أوسع عشان يكون التقييم مفيد.",
        },
        {
          q: "هل تطبيقي بيكون جاهز للنشر مع أصغر فئة إصلاح؟",
          a: "مو بالضرورة. الإصلاحات المحددة تعالج مشاكل معينة. إذا التقييم يبيّن مشاكل أوسع، فخيارك الأنسب حيكون خطة الاستقرار أو خطة التجهيز للنشر، و هذا القرار حسب التقرير.",
        },
      ],
    },
  },

  id: {
    cta: {
      serviceName: "AI Code Rescue",
      buttonLabel: "Pesan Pertemuan Gratis 30 Menit",
      smallPrint: sharedSmallPrint.id,
      afterPayment: sharedAfterPayment.id,
    },
    hero: {
      title: "AI Code Rescue",
      subtitle:
        "Aplikasi yang dibangun AI Anda menjanjikan, tetapi bug, perilaku tidak stabil, kekhawatiran keamanan, atau kode yang berantakan membuat Anda ragu untuk meluncurkannya. Langkah pertama: penilaian teknis berbayar dengan laporan temuan dan prioritas perbaikan yang jelas, lalu, jika Anda menyetujui, kontrak perbaikan dan kesiapan produksi yang terpisah.",
    },
    warningSigns: {
      heading: "Tanda-tanda yang mungkin Anda kenali",
      items: [
        "Aplikasi berfungsi saat demo tetapi rusak saat digunakan nyata.",
        "Bug yang Anda kira sudah diperbaiki terus muncul kembali.",
        "Anda tidak yakin kode Anda aman atau tidak tahu cara memeriksanya.",
        "Setiap perubahan kecil tampak merusak sesuatu yang lain.",
        "Tidak ada di tim Anda yang bisa menjelaskan bagaimana kode saling terhubung.",
        "Anda khawatir tentang apa yang terjadi saat pengguna nyata datang. Jika Anda belum mulai membangun tetapi berencana melakukan pengembangan berbantuan AI secara intensif, layanan [AI Development Supervision](/pricing/ai-development-supervision) lebih sesuai; jika Anda butuh kepemimpinan teknis berkelanjutan, lihat layanan [Fractional CTO](/pricing/fractional-cto).",
      ],
    },
    whatAddressed: {
      heading: "Apa yang bisa ditangani",
      items: [
        "Bug berulang dan perilaku tidak stabil",
        "Kelemahan keamanan dan pola kode berisiko",
        "Kode hasil AI yang berantakan atau sulit dirawat",
        "Kurangnya penanganan error, logging, dan pengujian",
        "Masalah performa dan halaman lambat",
        "Kesenjapan deployment dan kesiapan produksi",
      ],
    },
    whatToExpect: {
      heading: "Apa yang bisa Anda harapkan",
      paragraphs: [
        "Layanan ini berlangsung dalam dua langkah terpisah. Langkah pertama adalah penilaian teknis berbayar: saya meninjau basis kode Anda, menemukan apa yang benar-benar salah, dan memberi Anda laporan tertulis berisi risiko berprioritas dan rencana perbaikan praktis. Laporan itu menjadi milik Anda apa pun keputusan Anda.",
        "Langkah kedua adalah perbaikan dan kesiapan produksi, dan hanya dimulai jika Anda menyetujuinya. Ruang lingkup dan harganya ditetapkan secara terpisah, berdasarkan masalah yang ditemukan penilaian. Anda tidak berkewajiban melanjutkan ke langkah kedua untuk mendapatkan langkah pertama.",
      ],
    },
    assessment: {
      heading: "Penilaian teknis: apa yang dicakup",
      paragraphs: [
        "Penilaian meninjau basis kode, arsitektur, dan perilaku Anda saat ini. Kedalaman tinjauan mengikuti bracket yang Anda pilih: tinjauan terfokus untuk aplikasi kecil, atau investigasi mendalam untuk sistem yang lebih besar dan kompleks.",
        "Setelah selesai, Anda menerima laporan temuan berisi risiko dan masalah berprioritas, rekomendasi teknis, dan rencana perbaikan praktis. Bracket terkecil adalah tinjauan terfokus, bukan audit menyeluruh untuk aplikasi besar atau kompleks.",
      ],
    },
    process: {
      heading: "Cara kerjanya",
      phases: [
        {
          title: "Pertemuan perkenalan",
          description:
            "Panggilan gratis 30 menit untuk memahami situasi Anda dan memeriksa kelayakan layanan ini. Bukan konsultasi teknis atau ulasan kode.",
        },
        {
          title: "Penilaian teknis berbayar",
          description:
            "Saya meninjau kode Anda pada kedalaman bracket yang dipilih dan memberikan laporan tertulis berisi temuan, risiko berprioritas, rekomendasi, dan rencana perbaikan.",
        },
        {
          title: "Estimasi perbaikan",
          description:
            "Berdasarkan penilaian, Anda menerima estimasi tertulis terpisah untuk pekerjaan perbaikan dan kesiapan produksi: ruang lingkup, jadwal, dan harga.",
        },
        {
          title: "Perbaikan dan kesiapan produksi",
          description:
            "Jika Anda menyetujui, saya memperbaiki masalah berprioritas, menstabilkan aplikasi, dan menyiapkannya untuk penggunaan produksi nyata, dengan pengujian dan titik tinjauan.",
        },
        {
          title: "Serah terima",
          description:
            "Anda menerima basis kode yang stabil, ringkasan perubahan, dan panduan menjaganya tetap sehat setelah peluncuran.",
        },
      ],
    },
    deliverables: {
      heading: "Apa yang Anda terima",
      items: [
        "Laporan penilaian tertulis berisi temuan",
        "Daftar risiko dan masalah berprioritas",
        "Rekomendasi teknis yang dapat ditindaklanjuti",
        "Rencana perbaikan praktis bertahap",
        "Kode yang diperbaiki dan distabilkan (setelah pekerjaan perbaikan disetujui)",
        "Ringkasan kesiapan produksi setelah serah terima",
      ],
    },
    pricing: {
      heading: "Harga",
      intro:
        "Harga adalah kisaran anggaran estimasi berdasarkan ruang lingkup dan upaya yang diharapkan. Harga akhir dikonfirmasi setelah pertemuan gratis 30 menit dan penemuan tambahan bila diperlukan.",
      groups: [
        {
          groupName: "Penilaian teknis",
          groupNote:
            "Kontrak berbayar yang terpisah. Anda menerima laporan temuan terlepas dari kelanjutan ke pekerjaan perbaikan.",
          tiers: [
            {
              name: "Basis kode kecil / tinjauan terfokus",
              involvement: "4–6 jam",
              price: "$250–$350",
              description:
                "Tinjauan terfokus pada aplikasi kecil atau satu area masalah tertentu.",
              features: [
                "Tinjauan kode dan arsitektur",
                "Laporan temuan",
                "Risiko dan masalah berprioritas",
                "Rekomendasi perbaikan",
              ],
            },
            {
              name: "Basis kode menengah / tinjauan lebih luas",
              involvement: "8–14 jam",
              price: "$450–$750",
              description:
                "Tinjauan lebih luas mencakup beberapa bagian aplikasi.",
              features: [
                "Semua fitur tinjauan kecil",
                "Cakupan modul dan alur lebih luas",
                "Pemeriksaan keamanan dan kemudahan perawatan",
                "Rencana perbaikan praktis",
              ],
            },
            {
              name: "Sistem kompleks / investigasi mendalam",
              involvement: "16–30 jam",
              price: "$900+",
              description:
                "Investigasi mendalam pada sistem yang lebih besar atau kompleks.",
              features: [
                "Semua fitur tinjauan menengah",
                "Analisis arsitektur dan alur data mendalam",
                "Tinjauan performa dan kesiapan produksi",
                "Rencana perbaikan bertahap terperinci",
              ],
            },
          ],
        },
        {
          groupName: "Perbaikan & kesiapan produksi",
          groupNote:
            "Diestimasi setelah penilaian, berdasarkan masalah yang benar-benar ditemukan. Dihargai terpisah dari biaya penilaian.",
          tiers: [
            {
              name: "Perbaikan terisolasi",
              involvement: "10–20 jam",
              price: "$500–$1,000",
              description:
                "Memperbaiki masalah spesifik yang terdefinisi dengan jelas dari hasil penilaian.",
              features: [
                "Perbaikan bug berprioritas",
                "Pengujian terarah pada area yang diperbaiki",
                "Pembaruan kemajuan",
              ],
            },
            {
              name: "Stabilisasi",
              involvement: "20–50 jam",
              price: "$1,000–$2,500",
              description:
                "Membuat aplikasi cukup andal untuk penggunaan produksi nyata.",
              features: [
                "Perbaikan bug dan penguatan lebih luas",
                "Peningkatan penanganan error dan logging",
                "Pengujian regresi",
                "Titik tinjauan selama pengerjaan",
              ],
            },
            {
              name: "Kesiapan produksi (Productionization)",
              involvement: "50–100 jam",
              price: "$2,500+",
              description:
                "Mengubah aplikasi dari prototipe yang menjanjikan menjadi perangkat lunak siap produksi.",
              features: [
                "Semua fitur Stabilisasi",
                "Pekerjaan keamanan dan performa",
                "Kesiapan deployment dan pemantauan",
                "Dokumentasi dan serah terima",
              ],
            },
          ],
        },
      ],
      note: "Penilaian berbayar dan terpisah dari pekerjaan perbaikan. Perbaikan diestimasi setelah penilaian, berdasarkan masalah yang ditemukan. Bracket penilaian terendah adalah tinjauan terfokus, bukan audit menyeluruh. Estimasi akhir dikonfirmasi setelah pertemuan gratis 30 menit dan penemuan tambahan bila diperlukan. Upaya dan harga yang ditampilkan adalah estimasi, bukan komitmen harga tetap, dan tanda + berarti pekerjaan dapat melebihi jumlah yang ditampilkan bila ruang lingkupnya membutuhkan.",
    },
    faq: {
      heading: "Pertanyaan yang sering diajukan",
      items: [
        {
          q: "Apakah pertemuan 30 menit itu konsultasi teknis atau ulasan kode gratis?",
          a: "Bukan. Pertemuan gratis hanya untuk memahami situasi Anda dan memeriksa kelayakan layanan ini. Setiap tinjauan teknis, audit, atau ulasan kode adalah penilaian berbayar.",
        },
        {
          q: "Apakah penilaian gratis jika saya melanjutkan ke pekerjaan perbaikan?",
          a: "Tidak. Penilaian selalu kontrak berbayar yang terpisah. Anda menerima laporan temuan dan rencana perbaikan apa pun keputusan Anda, dan harga perbaikan ditawarkan terpisah.",
        },
        {
          q: "Apakah saya harus berkomitmen pada pekerjaan perbaikan setelah penilaian?",
          a: "Tidak. Laporan menjadi milik Anda dalam segala keadaan. Anda bisa melanjutkan bersama saya, membawa rencana ke developer lain, atau menjalankannya secara internal.",
        },
        {
          q: "Bagaimana harga perbaikan ditentukan?",
          a: "Berdasarkan masalah yang benar-benar ditemukan penilaian. Anda menerima estimasi tertulis berisi ruang lingkup, jadwal, dan harga sebelum pekerjaan perbaikan dimulai.",
        },
        {
          q: "Bisakah bracket penilaian termurah mencakup aplikasi besar?",
          a: "Tidak. Bracket terkecil adalah tinjauan terfokus untuk aplikasi kecil atau satu area. Sistem besar atau kompleks membutuhkan tinjauan lebih luas agar bermakna.",
        },
        {
          q: "Apakah aplikasi saya siap produksi di bracket perbaikan terendah?",
          a: "Belum tentu. Perbaikan terisolasi menangani masalah spesifik. Jika penilaian menunjukkan masalah yang lebih luas, stabilisasi atau kesiapan produksi adalah rekomendasi yang jujur, keputusan ini berdasarkan bukti, bukan penjualan.",
        },
      ],
    },
  },
};
