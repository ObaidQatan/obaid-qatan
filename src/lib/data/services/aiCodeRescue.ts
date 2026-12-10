import type { L10n, ProjectContent } from "./types";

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

export const aiCodeRescueContent: L10n<ProjectContent> = {
  en: {
    cta: {
      serviceName: "AI Code Rescue",
      buttonLabel: "Book a Free 30-Minute Meeting",
      smallPrint: smallPrint.en,
      afterPayment: {
        heading: "What happens after payment",
        steps: afterPaymentSteps.en,
      },
    },
    hero: {
      title: "AI Code Rescue",
      subtitle:
        "Your AI-built app looks promising, but bugs, unreliable behavior, security concerns, or messy code make you nervous about launching it. First, a paid technical assessment with a clear findings report and repair priorities — then, if you approve, a separately scoped repair and production-readiness engagement.",
    },
    warningSigns: {
      heading: "Warning signs you may recognize",
      items: [
        "The app works in demos but breaks in real use.",
        "Bugs you thought were fixed keep coming back.",
        "You are not sure the code is secure or how to check.",
        "Every small change seems to break something else.",
        "Nobody on your team can confidently explain how the code fits together.",
        "You are worried about what happens when real users arrive.",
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
      heading: "The technical assessment — what it covers",
      paragraphs: [
        "The assessment reviews your codebase, architecture, and current behavior. The depth of review matches the bracket you choose: a small focused review for a compact app, or a deep investigation for a larger, more complex system.",
        "When it is done, you receive a findings report with prioritized risks and issues, technical recommendations, and a practical repair plan. The smallest bracket is a focused review — it is not a comprehensive audit of a large or complex application.",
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
          a: "Not necessarily. Isolated fixes address specific issues. If the assessment shows broader problems, stabilization or productionization is the honest recommendation — this is decided from evidence, not upselling.",
        },
      ],
    },
  },

  ar: {
    cta: {
      serviceName: "إنقاذ الشيفرة المبنية بالذكاء الاصطناعي",
      buttonLabel: "احجز اجتماعاً تعريفياً مجانياً لمدة ٣٠ دقيقة",
      smallPrint: smallPrint.ar,
      afterPayment: {
        heading: "ماذا يحدث بعد الدفع",
        steps: afterPaymentSteps.ar,
      },
    },
    hero: {
      title: "إنقاذ الشيفرة المبنية بالذكاء الاصطناعي (AI Code Rescue)",
      subtitle:
        "تطبيقك المبني بالذكاء الاصطناعي واعد، لكن الأخطاء والسلوك غير المستقر ومخاوف الأمان أو الشيفرة المسيّدة تجعلك متردداً في إطلاقه. الخطوة الأولى تقييم تقني مدفوع يقدم تقريراً واضحاً بالنتائج وأولويات الإصلاح — ثم، إذا وافقت، تعاقد منفصل لإصلاح التطبيق وتجهيزه للإنتاج.",
    },
    warningSigns: {
      heading: "علامات قد تلاحظها",
      items: [
        "التطبيق يعمل في العروض التجريبية لكنه يتعطل في الاستخدام الحقيقي.",
        "أخطاء ظننت أنها أُصلحت تظهر من جديد.",
        "لست متأكداً من أمان الشيفرة ولا تعرف كيف تتحقق منها.",
        "كل تعديل بسيط يبدو أنه يكسر شيئاً آخر.",
        "لا أحد في فريقك يستطيع أن يشرح بوضوح كيف تترابط أجزاء الشيفرة.",
        "قلق مما سيحدث عندما يصل المستخدمون الحقيقيون.",
      ],
    },
    whatAddressed: {
      heading: "ما الذي يمكن معالجته",
      items: [
        "الأخطاء المتكررة والسلوك غير المستقر",
        "نقاط الضعف الأمنية وأنماط الشيفرة الخطرة",
        "الشيفرة المبنية بالذكاء الاصطناعي والمسيّدة أو صعبة الصيانة",
        "غياب معالجة الأخطاء والتسجيل (logging) والاختبارات",
        "مشاكل الأداء والصفحات البطيئة",
        "فجوات النشر والجاهزية للإنتاج",
      ],
    },
    whatToExpect: {
      heading: "ماذا تتوقع",
      paragraphs: [
        "هذه الخدمة تتم على خطوتين منفصلتين. الخطوة الأولى تقييم تقني مدفوع: أراجع شيفرتك، وأحدد ما هو خاطئ فعلاً، وأقدم لك تقريراً مكتوباً بالمخاطر مرتبة حسب الأولوية وخطة إصلاح عملية. التقرير ملك لك سواء تابعنا معاً أم لا.",
        "الخطوة الثانية هي الإصلاح والتجهيز للإنتاج، ولا تبدأ إلا بموافقتك. تحدد أسعارها وتنفذ بشكل منفصل بناءً على المشاكل التي كشفها التقييم. لست ملزماً بالخطوة الثانية كي تحصل على الأولى.",
      ],
    },
    assessment: {
      heading: "التقييم التقني — ماذا يشمل",
      paragraphs: [
        "يراجع التقييم شيفرتك وبنيتك التقنية وسلوكك الحالي. وعمق المراجعة يتوافق مع الفئة التي تختارها: مراجعة مركزة لتطبيق صغير، أو تحقيق عميق لنظام أكبر وأكثر تعقيداً.",
        "عند الانتهاء، تستلم تقريراً بالنتائج يتضمن مخاطر ومشاكل مرتبة حسب الأولوية، وتوصيات تقنية، وخطة إصلاح عملية. الفئة الأصغر مراجعة مركزة — وليست تدقيقاً شاملًا لتطبيق كبير أو معقد.",
      ],
    },
    process: {
      heading: "كيف تعمل الخدمة",
      phases: [
        {
          title: "الاجتماع التعريفي",
          description:
            "مكالمة مجانية لمدة ٣٠ دقيقة لفهم وضعك والتأكد من أن الخدمة مناسبة. ليست استشارة تقنية ولا مراجعة شيفرة.",
        },
        {
          title: "التقييم التقني المدفوع",
          description:
            "أراجع شيفرتك بعمق الفئة المختارة وأقدم تقريراً مكتوباً بالنتائج والمخاطر مرتبة حسب الأولوية والتوصيات وخطة الإصلاح.",
        },
        {
          title: "تقدير الإصلاح",
          description:
            "بناءً على التقييم، تستلم تقديراً مكتوباً منفصلاً لعمل الإصلاح والتجهيز للإنتاج: النطاق والجدول الزمني والسعر.",
        },
        {
          title: "الإصلاح والتجهيز للإنتاج",
          description:
            "إذا وافقت، أصلح المشاكل المحددة أولويتها، وأُستقر التطبيق، وأجهزه للاستخدام الإنتاجي الحقيقي مع اختبار ونقاط مراجعة.",
        },
        {
          title: "التسليم",
          description:
            "تستلم الشيفرة المستقرة وملخصاً بما تغير وإرشادات للحفاظ على سلامتها بعد الإطلاق.",
        },
      ],
    },
    deliverables: {
      heading: "ماذا تستلم",
      items: [
        "تقرير تقييم مكتوب بالنتائج",
        "قائمة بالمخاطر والمشاكل مرتبة حسب الأولوية",
        "توصيات تقنية قابلة للتنفيذ",
        "خطة إصلاح عملية ومرحلية",
        "شيفرة مصلحة ومستقرة (بعد اعتماد عمل الإصلاح)",
        "ملخص جاهزية للإنتاج بعد التسليم",
      ],
    },
    pricing: {
      heading: "الأسعار",
      intro:
        "الأسعار فئات تقديرية مبنية على النطاق والجهد المتوقع. يُؤكد السعر النهائي بعد اجتماع تعريفي مجاني لمدة ٣٠ دقيقة وأي دراسة إضافية لاحقة.",
      groups: [
        {
          groupName: "التقييم التقني",
          groupNote:
            "تعاقد مدفوع ومنفصل. تستلم تقرير النتائج سواء تابعت إلى الإصلاح أم لا.",
          tiers: [
            {
              name: "شيفرة صغيرة / مراجعة مركزة",
              involvement: "٤–٦ ساعات",
              price: "$250–$350",
              description:
                "مراجعة مركزة لتطبيق مضغوط أو منطقة مشكلة محددة.",
              features: [
                "مراجعة الشيفرة والمعمارية",
                "تقرير بالنتائج",
                "مخاطر ومشاكل مرتبة حسب الأولوية",
                "توصيات الإصلاح",
              ],
            },
            {
              name: "شيفرة متوسطة / مراجعة أوسع",
              involvement: "٨–١٤ ساعة",
              price: "$450–$750",
              description:
                "مراجعة أوسع تغطي عدة أجزاء من التطبيق.",
              features: [
                "كل ما في المراجعة الصغيرة",
                "تغطية أوسع للوحدات والتدفقات",
                "فحوصات الأمان وقابلية الصيانة",
                "خطة إصلاح عملية",
              ],
            },
            {
              name: "نظام معقد / تحقيق عميق",
              involvement: "١٦–٣٠ ساعة",
              price: "$900+",
              description:
                "تحقيق عميق لنظام أكبر أو أكثر تعقيداً.",
              features: [
                "كل ما في المراجعة المتوسطة",
                "تحليل عميق للمعمارية وتدفق البيانات",
                "مراجعة الأداء والجاهزية للإنتاج",
                "خطة إصلاح مرحلية مفصلة",
              ],
            },
          ],
        },
        {
          groupName: "الإصلاح والتجهيز للإنتاج",
          groupNote:
            "يُقدَّر بعد التقييم بناءً على المشاكل الفعلية المكتشفة، ويُسعَّر بشكل منفصل عن رسوم التقييم.",
          tiers: [
            {
              name: "إصلاحات معزولة",
              involvement: "١٠–٢٠ ساعة",
              price: "$500–$1,000",
              description:
                "إصلاح مشاكل محددة وواضحة اكتشفها التقييم.",
              features: [
                "إصلاح أخطاء مرتبة حسب الأولوية",
                "اختبار موجه للمناطق المصلاة",
                "تحديثات عن التقدم",
              ],
            },
            {
              name: "التثبيت",
              involvement: "٢٠–٥٠ ساعة",
              price: "$1,000–$2,500",
              description:
                "جعل التطبيق موثوقاً بما يكفي للاستخدام الإنتاجي الحقيقي.",
              features: [
                "إصلاح أخطاء أوسع وتقوية",
                "تحسينات في معالجة الأخطاء والتسجيل",
                "اختبارات انحدارية",
                "نقاط مراجعة أثناء العمل",
              ],
            },
            {
              name: "التجهيز للإنتاج",
              involvement: "٥٠–١٠٠ ساعة",
              price: "$2,500+",
              description:
                "نقل التطبيق من نموذج واعد إلى برنامج جاهز للإنتاج.",
              features: [
                "كل ما في التثبيت",
                "عمل أمان وأداء",
                "جاهزية النشر والمراقبة",
                "توثيق وتسليم",
              ],
            },
          ],
        },
      ],
      note: "التقييم مدفوع ومنفصل عن عمل الإصلاح. الإصلاح يُقدَّر بعد التقييم بناءً على المشاكل المكتشفة. الفئة الأدنى في التقييم مراجعة مركزة وليست تدقيقاً شاملًا. يُؤكد التقدير النهائي بعد الاجتماع التعريفي المجاني لمدة ٣٠ دقيقة وأي دراسة إضافية لاحقة. الجهد والأسعار المعروضة تقديرية وليست التزامات ثابتة، وعلامة + تعني أن العمل قد يتجاوز المبلغ المعروض عندما يتطلب النطاق ذلك.",
    },
    faq: {
      heading: "أسئلة شائعة",
      items: [
        {
          q: "هل الاجتماع التعريفي لمدة ٣٠ دقيقة استشارة تقنية أو مراجعة شيفرة مجانية؟",
          a: "لا. الاجتماع المجاني مخصص فقط لفهم وضعك والتأكد من أن الخدمة مناسبة لك. أما أي مراجعة تقنية أو تدقيق أو مراجعة شيفرة فهي التقييم المدفوع.",
        },
        {
          q: "هل التقييم مجاني إذا تابعت إلى عمل الإصلاح؟",
          a: "لا. التقييم دائماً تعاقد مدفوع ومنفصل. تستلم تقرير النتائج وخطة الإصلاح في كل الأحوال، ويُقدَّر سعر الإصلاح بشكل منفصل.",
        },
        {
          q: "هل ألتزم بعمل الإصلاح بعد التقييم؟",
          a: "لا. التقرير ملك لك في كل الأحوال. يمكنك المتابعة معي، أو أخذ الخطة لمطور آخر، أو تنفيذها داخلياً.",
        },
        {
          q: "كيف يُحدد سعر الإصلاح؟",
          a: "بناءً على المشاكل التي يكتشفها التقييم فعلاً. تستلم تقديراً مكتوباً يتضمن النطاق والجدول الزمني والسعر قبل أن يبدأ أي عمل إصلاح.",
        },
        {
          q: "هل يمكن أن تغطي الفئة الأرخص في التقييم تطبيقاً كبيراً؟",
          a: "لا. الفئة الأصغر مراجعة مركزة لتطبيق مضغوط أو منطقة محددة. النظام الكبير أو المعقد يحتاج مراجعة أوسع ليكون التقييم مفيداً.",
        },
        {
          q: "هل سيكون تطبيقي جاهزاً للإنتاج مع فئة الإصلاح الأدنى؟",
          a: "ليس بالضرورة. الإصلاحات المعزولة تعالج مشاكل محددة. إذا أظهر التقييم مشاكل أوسع، فإن التثبيت أو التجهيز للإنتاج هو التوصية الصادقة — ويُحدد ذلك بالأدلة لا بالتسويق.",
        },
      ],
    },
  },

  id: {
    cta: {
      serviceName: "AI Code Rescue",
      buttonLabel: "Pesan Pertemuan Gratis 30 Menit",
      smallPrint: smallPrint.id,
      afterPayment: {
        heading: "Apa yang terjadi setelah pembayaran",
        steps: afterPaymentSteps.id,
      },
    },
    hero: {
      title: "AI Code Rescue",
      subtitle:
        "Aplikasi yang dibangun AI Anda menjanjikan, tetapi bug, perilaku tidak stabil, kekhawatiran keamanan, atau kode yang berantakan membuat Anda ragu untuk meluncurkannya. Langkah pertama: penilaian teknis berbayar dengan laporan temuan dan prioritas perbaikan yang jelas — lalu, jika Anda menyetujui, kontrak perbaikan dan kesiapan produksi yang terpisah.",
    },
    warningSigns: {
      heading: "Tanda-tanda yang mungkin Anda kenali",
      items: [
        "Aplikasi berfungsi saat demo tetapi rusak saat digunakan nyata.",
        "Bug yang Anda kira sudah diperbaiki terus muncul kembali.",
        "Anda tidak yakin kode Anda aman atau tidak tahu cara memeriksanya.",
        "Setiap perubahan kecil tampak merusak sesuatu yang lain.",
        "Tidak ada di tim Anda yang bisa menjelaskan bagaimana kode saling terhubung.",
        "Anda khawatir tentang apa yang terjadi saat pengguna nyata datang.",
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
      heading: "Penilaian teknis — apa yang dicakup",
      paragraphs: [
        "Penilaian meninjau basis kode, arsitektur, dan perilaku Anda saat ini. Kedalaman tinjauan mengikuti bracket yang Anda pilih: tinjauan terfokus untuk aplikasi kecil, atau investigasi mendalam untuk sistem yang lebih besar dan kompleks.",
        "Setelah selesai, Anda menerima laporan temuan berisi risiko dan masalah berprioritas, rekomendasi teknis, dan rencana perbaikan praktis. Bracket terkecil adalah tinjauan terfokus — bukan audit menyeluruh untuk aplikasi besar atau kompleks.",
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
          a: "Belum tentu. Perbaikan terisolasi menangani masalah spesifik. Jika penilaian menunjukkan masalah yang lebih luas, stabilisasi atau kesiapan produksi adalah rekomendasi yang jujur — keputusan ini berdasarkan bukti, bukan penjualan.",
        },
      ],
    },
  },
};
