import type { L10n, ProjectContent } from "./types";
import { sharedSmallPrint, sharedAfterPayment } from "./sharedCtaCopy";

export const legacyModernizationContent: L10n<ProjectContent> = {
  en: {
    cta: {
      serviceName: "Legacy Software Modernization",
      buttonLabel: "Book a Free 30-Minute Meeting",
      smallPrint: sharedSmallPrint.en,
      afterPayment: sharedAfterPayment.en,
    },
    hero: {
      title: "Legacy Software Modernization",
      subtitle:
        "Your existing software still runs, but changes are slow, maintenance is expensive, integrations are difficult, and you are worried about what happens as the business grows. I assess your current system, build a practical modernization plan, and carry out the work in tested phases, scoped to the actual system and your business needs.",
    },
    warningSigns: {
      heading: "Warning signs you may recognize",
      items: [
        "Every change, even a small one, takes much longer than it should.",
        "Maintenance costs keep rising while the system ages.",
        "Integrating with new tools or services is painful or impossible.",
        "Only one or two people really understand how the system works.",
        "You avoid updating parts of the system because you are afraid something will break.",
        "You are worried the system will not keep up as the business grows. If the real problem is an unfinished or broken new build rather than an old system, [AI Code Rescue](/pricing/ai-code-rescue) is the better fit.",
      ],
    },
    whatAddressed: {
      heading: "What can be addressed",
      items: [
        "Outdated frameworks, libraries, and language versions",
        "Hard-to-maintain or poorly structured code",
        "Slow performance and reliability problems",
        "Difficult integrations and fragile dependencies",
        "Missing or outdated tests, documentation, and deployment processes",
        "Data and database structures that need careful migration",
      ],
    },
    whatToExpect: {
      heading: "What to expect",
      paragraphs: [
        "The work starts with an assessment of your existing system: its architecture, code quality, integrations, data, and the risks of changing it. From that, you receive a modernization plan that lays out the phases, what each phase delivers, and what it is expected to cost.",
        "The plan is then implemented in phases, so your system keeps working while it improves. Each phase is tested before it is handed over, and the final estimate is confirmed after the free 30-minute meeting and any needed technical discovery, because the real scope depends on your actual system, not a generic template.",
      ],
    },
    assessment: {
      heading: "The assessment: what it covers",
      paragraphs: [
        "The assessment reviews your existing architecture, code quality, integrations, data structures, migration requirements, testing coverage, and downtime constraints. It also looks at how the system is used day to day, so the modernization plan reflects real business needs rather than technical preferences alone.",
        "When it is done, you receive a written modernization plan with recommended phases, priorities, expected effort, and a practical migration approach for your data and integrations. The depth of the assessment scales with the size and complexity of your system.",
      ],
    },
    process: {
      heading: "How it works",
      phases: [
        {
          title: "Introductory meeting",
          description:
            "A free 30-minute call to understand your system, your situation, and whether this service fits. It is not a technical audit.",
        },
        {
          title: "Assessment",
          description:
            "I review your existing architecture, code, integrations, data, and constraints, and identify what actually needs to change and why.",
        },
        {
          title: "Modernization plan",
          description:
            "You receive a written plan: recommended phases, priorities, scope, expected effort, and price brackets for each phase.",
        },
        {
          title: "Phased implementation",
          description:
            "The plan is carried out in agreed phases, so the system keeps working while it improves, with progress updates and review points.",
        },
        {
          title: "Testing",
          description:
            "Each phase is tested, including regression checks, before it goes live, so modernized parts behave correctly and old behavior is preserved where needed.",
        },
        {
          title: "Handover",
          description:
            "You receive the modernized system, updated documentation, and guidance for operating and extending it after the engagement ends.",
        },
      ],
    },
    deliverables: {
      heading: "What you receive",
      items: [
        "A written assessment of your current system",
        "A practical, phased modernization plan",
        "Modernized modules delivered in tested phases",
        "Migrated or preserved data, verified during testing",
        "Updated documentation and deployment guidance",
        "A handover summary of what changed and what to watch",
      ],
    },
    pricing: {
      heading: "Pricing",
      intro:
        "Prices are estimated budget brackets based on the size and condition of your existing system and the expected effort. The final price is confirmed after the free 30-minute meeting and any needed technical discovery.",
      groups: [
        {
          groupName: "Project-based modernization",
          groupNote:
            "Scoped per system. The right bracket depends on your existing architecture, code quality, integrations, data, and migration requirements.",
          tiers: [
            {
              name: "Focused component",
              involvement: "40–80 hours",
              price: "$2,000–$4,000",
              description:
                "Modernizing one well-defined component or module of your system.",
              features: [
                "Assessment of the selected component",
                "Modernized code within the agreed scope",
                "Testing of the modernized part",
                "Documentation of what changed",
              ],
            },
            {
              name: "Multiple modules",
              involvement: "80–160 hours",
              price: "$4,000–$8,000",
              description:
                "Modernizing several connected modules with coordinated testing.",
              features: [
                "Assessment across the selected modules",
                "Phased modernization with review points",
                "Integration and regression testing",
                "Updated documentation",
              ],
            },
            {
              name: "Major modernization",
              involvement: "160–320 hours",
              price: "$8,000–$16,000",
              description:
                "A deep modernization across a large part of the system, often including data migration.",
              features: [
                "Full system assessment and plan",
                "Phased implementation across modules",
                "Data migration planning and execution",
                "Broader testing, including downtime planning",
              ],
            },
            {
              name: "Larger transformations",
              involvement: "320+ hours",
              price: "$16,000+",
              description:
                "Large-scale transformations of complex systems, quoted after assessment.",
              features: [
                "Comprehensive assessment and staged plan",
                "Multi-phase modernization and migration",
                "Extensive testing and rollout planning",
                "Full documentation and handover",
              ],
            },
          ],
        },
      ],
      note: "The estimate depends on your existing architecture, code quality, integrations, data, migration needs, testing requirements, and downtime constraints. These brackets are planning estimates, not promises that a complete system migration is included at the lowest price. The final estimate is confirmed after the free 30-minute meeting and any needed technical discovery. Displayed effort and prices are estimates, not fixed commitments, and a plus sign means the work can exceed the shown amount when scope requires it.",
    },
    faq: {
      heading: "Frequently asked questions",
      items: [
        {
          q: "Does the lowest price include a complete migration of my system?",
          a: "No. The brackets are planning estimates. The smallest tier covers a focused component. A complete system migration depends on your architecture, data, and integrations, and is scoped honestly after assessment, the lowest price is not a promise of a full migration.",
        },
        {
          q: "How is the final price decided?",
          a: "From the assessment of your actual system: its architecture, code quality, integrations, data, migration needs, testing requirements, and downtime constraints. You receive a written scope and final estimate before any work begins.",
        },
        {
          q: "Will my system keep running during modernization?",
          a: "Yes, that is the point of a phased approach. Work is done in stages with testing before each change goes live, and downtime constraints are planned for explicitly where they cannot be avoided.",
        },
        {
          q: "What happens to my data?",
          a: "Data is part of the assessment. Where migration is needed, it is planned and executed carefully with verification, so modernized modules work with your real data before handover.",
        },
        {
          q: "Is the 30-minute meeting a free technical audit?",
          a: "No. The free meeting is only to understand your situation and check whether the service is a good fit. The technical assessment is part of the paid engagement and is scoped per system.",
        },
        {
          q: "What if my system is too large for the shown brackets?",
          a: "Larger transformations beyond 320+ hours are quoted individually after assessment. A plus sign means the engagement can exceed the displayed amount when scope and effort require it.",
        },
      ],
    },
  },

  ar: {
    cta: {
      serviceName: "تحديث الأنظمة القديمة",
      buttonLabel: "خلينا ناخذ مكالمة 30 دقيقة مجاناً",
      smallPrint: sharedSmallPrint.ar,
      afterPayment: sharedAfterPayment.ar,
    },
    hero: {
      title: "تحديث الأنظمة القديمة (Legacy Software Modernization)",
      subtitle:
        "نظامك الحالي شغال، بس التعديلات بطيئة، والصيانة غالية، والربط مع الأدوات الجديدة صعب. وتخاف إنه ما يتحمل مع كبر المشروع. أنا أقيّم نظامك الحالي، أسوي لك خطة تحديث واضحة، وأنفذ الشغل على مراحل وكل مرحلة نختبرها، حسب نظامك الحقيقي واحتياجك أنت.",
    },
    warningSigns: {
      heading: "علامات ممكن تلاحظها",
      items: [
        "أي تعديل، حتى الصغير، ياخذ وقت أطول بكثير من اللي لازم.",
        "فلوس الصيانة تزيد باستمرار ونظامك يكبر في السن.",
        "الربط مع أدوات أو خدمات جديدة متعب أو مستحيل.",
        "شخص أو اثنين بس هم اللي فاهمين كيف النظام يشتغل.",
        "تتهرب من تحديث أجزاء من النظام خوفاً إنه ينكسر شيء.",
        "تخاف إنه النظام ما يتحمل مع كبر المشروع. وإذا مشكلتك الحقيقية مشروع جديد ناقص أو خربان مو نظام قديم، فخدمة [تصليح أكواد الذكاء الاصطناعي (AI Code Rescue)](/pricing/ai-code-rescue) هي الأنسب لك.",
      ],
    },
    whatAddressed: {
      heading: "وش نقدر نصلح؟",
      items: [
        "أدوات ومكتبات وإصدارات قديمة",
        "أكواد صعب صيانتها أو مرتبة بشكل سيء",
        "نظام بطيء وما يشتغل بثبات",
        "ربط صعب مع أدوات ثانية، وارتباطات هشة",
        "اختبارات وتوثيق وطريقة نشر ناقصة أو قديمة",
        "بيانات وقواعد بيانات تحتاج نقل دقيق",
      ],
    },
    whatToExpect: {
      heading: "وش تنتظر؟",
      paragraphs: [
        "نبدأ بتقييم نظامك الحالي: بنية النظام، جودة الأكواد، الربط مع الأدوات، البيانات، والمخاطر إذا تعدلت عليه. وبعدها تستلم خطة تحديث توضح لك المراحل، ووش بتستلم من كل مرحلة، وتكلفتها المتوقعة.",
        "وبعدين ننفذ الخطة على مراحل، فيظل نظامك شغال وهو يتحسن. كل مرحلة نختبرها قبل ما نسلمها، والسعر النهائي نثبته بعد المكالمة المجانية ٣٠ دقيقة وأي دراسة تقنية نحتاجها، لأن حجم الشغل الحقيقي يعتمد على نظامك أنت، مو على قالب جاهز.",
      ],
    },
    assessment: {
      heading: "التقييم، وش يشمل؟",
      paragraphs: [
        "التقييم يراجع بنية نظامك الحالية، وجودة الأكواد، والربط مع الأدوات، وهياكل البيانات، واحتياجات نقل البيانات، وتغطية الاختبارات، ووقت توقف النظام وقت الشغل. وكمان نشوف كيف تستخدم النظام يومياً، عشان خطة التحديث تناسب احتياجك الحقيقي، مو بس رغبات تقنية.",
        "لما نخلص، تستلم خطة تحديث مكتوبة فيها المراحل المقترحة، والأولويات، والجهد المتوقع، وطريقة عملية لنقل بياناتك وربطها. وعمق التقييم يتناسب مع حجم نظامك وتعقيده.",
      ],
    },
    process: {
      heading: "كيف نشتغل؟",
      phases: [
        {
          title: "مكالمة تعارف",
          description:
            "مكالمة مجانية ٣٠ دقيقة نتكلم فيها عن نظامك ووضعك، ونشوف إذا الخدمة تناسبك. مو تدقيق تقني.",
        },
        {
          title: "التقييم",
          description:
            "أراجع بنية نظامك الحالية وأكوادك وربطك وبياناتك وقيودك، وأحدد وش اللي يحتاج يتغير فعلاً وليش.",
        },
        {
          title: "خطة التحديث",
          description:
            "تستلم خطة مكتوبة: المراحل المقترحة، الأولويات، حجم الشغل، الجهد المتوقع، وفئات الأسعار لكل مرحلة.",
        },
        {
          title: "التنفيذ على مراحل",
          description:
            "ننفذ الخطة على مراحل نتفق عليها، فيظل النظام شغال وهو يتحسن، مع تحديثات عن التقدم ومحطات مراجعة.",
        },
        {
          title: "الاختبار",
          description:
            "كل مرحلة نختبرها، بما فيها اختبار إنه الأشياء القديمة ما انكسرت، قبل ما تطلع للناس، عشان الجزء المحدث يشتغل صح.",
        },
        {
          title: "التسليم",
          description:
            "تستلم النظام المحدث، والتوثيق المحدث، وإرشادات تشتغل عليها وتكبر المشروع بعد ما نخلص تعاوننا.",
        },
      ],
    },
    deliverables: {
      heading: "وش تستلم؟",
      items: [
        "تقييم مكتوب لنظامك الحالي",
        "خطة تحديث عملية على مراحل",
        "وحدات محدثة تستلمها على مراحل وكل وحدة نختبرها",
        "بيانات منقولة أو محفوظة، نتحقق منها وقت الاختبار",
        "توثيق محدث وإرشادات نشر",
        "ملخص تسليم فيه وش تغير ووش تنتبه له",
      ],
    },
    pricing: {
      heading: "الأسعار",
      intro:
        "الأسعار فئات تقديرية حسب حجم نظامك الحالي وحالته والجهد المتوقع. السعر النهائي نثبته بعد مكالمة تعارف مجانية ٣٠ دقيقة وأي دراسة تقنية إضافية.",
      groups: [
        {
          groupName: "تحديث بنظام المشروع",
          groupNote:
            "حجم الشغل يتحدد لكل نظام. الفئة المناسبة تعتمد على بنية نظامك الحالية، وجودة الأكواد، والربط مع الأدوات، والبيانات، واحتياجات نقل البيانات.",
          tiers: [
            {
              name: "مكوّن واحد محدد",
              involvement: "٤٠–٨٠ ساعة",
              price: "$2,000–$4,000",
              description:
                "تحديث مكوّن أو وحدة واحدة واضحة من نظامك.",
              features: [
                "تقييم للمكوّن المحدد",
                "أكواد محدثة حسب اللي اتفقنا عليه",
                "اختبار للجزء المحدث",
                "توثيق لكل اللي تغير",
              ],
            },
            {
              name: "وحدات متعددة",
              involvement: "٨٠–١٦٠ ساعة",
              price: "$4,000–$8,000",
              description:
                "تحديث عدة وحدات مترابطة مع اختبار منظم بينها.",
              features: [
                "تقييم يشمل الوحدات المحددة",
                "تحديث على مراحل مع محطات مراجعة",
                "اختبار ربط واختبار إنه ما انكسر شيء قديم",
                "توثيق محدث",
              ],
            },
            {
              name: "تحديث كبير",
              involvement: "١٦٠–٣٢٠ ساعة",
              price: "$8,000–$16,000",
              description:
                "تحديث عميق يشمل جزء كبير من النظام، وغالباً معه نقل البيانات.",
              features: [
                "تقييم كامل للنظام وخطة",
                "تنفيذ على مراحل يشمل عدة وحدات",
                "تخطيط وتنفيذ نقل البيانات",
                "اختبار أوسع، بما فيه تخطيط وقت توقف النظام",
              ],
            },
            {
              name: "تحويلات أكبر",
              involvement: "٣٢٠+ ساعة",
              price: "$16,000+",
              description:
                "تحويلات واسعة لأنظمة معقدة، نقدرها لك بعد التقييم.",
              features: [
                "تقييم شامل وخطة متدرجة",
                "تحديث ونقل بيانات على مراحل متعددة",
                "اختبار مكثف وتخطيط للإطلاق",
                "توثيق وتسليم كامل",
              ],
            },
          ],
        },
      ],
      note: "التقدير يعتمد على بنية نظامك الحالية، وجودة الأكواد، والربط مع الأدوات، والبيانات، واحتياجات نقل البيانات، ومتطلبات الاختبار، ووقت توقف النظام عن العمل. هذه الفئات تقديرات للتخطيط، مو وعد إن النقل الكامل للنظام مشمول بأدنى سعر. التقدير النهائي نثبته بعد مكالمة تعارف مجانية ٣٠ دقيقة وأي دراسة تقنية إضافية. الجهد والأسعار المعروضة تقديرية مو التزامات ثابتة، وعلامة + تعني إنه الشغل ممكن يزيد عن المبلغ المعروض إذا حجم الشغل يحتاج.",
    },
    faq: {
      heading: "الأسئلة الشائعة",
      items: [
        {
          q: "هل أدنى سعر يشمل نقل كامل لنظامي؟",
          a: "لا. الفئات تقديرات للتخطيط. الفئة الصغيرة تشيل مكوّن واحد محدد. أما النقل الكامل للنظام فيعتمد على بنية نظامك وبياناتك وربطك مع الأدوات، ونحدد حجمه بصراحة بعد التقييم. أدنى سعر مو وعد بنقل كامل.",
        },
        {
          q: "كيف نثبت السعر النهائي؟",
          a: "من تقييم نظامك الفعلي: بنيته، وجودة أكواده، وربطه مع الأدوات، وبياناته، واحتياجات نقل البيانات، ومتطلبات الاختبار، ووقت توقف النظام. تستلم نطاق مكتوب وتقدير نهائي قبل ما يبدأ أي شغل.",
        },
        {
          q: "هل نظامي يظل شغال وقت التحديث؟",
          a: "إيه، عشان كذا نشتغل على مراحل. كل تغيير نختبره قبل ما يطلع، ووقت توقف النظام نخطط له من البداية إذا ما نقدر نتجنبه.",
        },
        {
          q: "وش يصير على بياناتي؟",
          a: "البيانات جزء من التقييم. إذا نحتاج ننقلها، نخطط للنقل وننفذه بعناية مع تحقق، عشان الوحدات المحدثة تشتغل مع بياناتك الحقيقية قبل التسليم.",
        },
        {
          q: "هل مكالمة ال٣٠ دقيقة تدقيق تقني مجاني؟",
          a: "لا. المكالمة المجانية بس نتكلم فيها عن وضعك ونشوف إذا الخدمة تناسبك. التقييم التقني جزء من الشغل المدفوع ونحدد حجمه لكل نظام.",
        },
        {
          q: "وش لو نظامي أكبر من الفئات المعروضة؟",
          a: "التحويلات الأكبر من ٣٢٠+ ساعة نقدرها لك بشكل فردي بعد التقييم. علامة + تعني إنه الشغل ممكن يتجاوز المبلغ المعروض إذا حجم الشغل والجهد يحتاجون.",
        },
      ],
    },
  },

  id: {
    cta: {
      serviceName: "Modernisasi Perangkat Lunak Lama",
      buttonLabel: "Pesan Pertemuan Gratis 30 Menit",
      smallPrint: sharedSmallPrint.id,
      afterPayment: sharedAfterPayment.id,
    },
    hero: {
      title: "Modernisasi Perangkat Lunak Lama",
      subtitle:
        "Perangkat lunak Anda masih berjalan, tetapi perubahan lambat, pemeliharaan mahal, integrasi sulit, dan Anda khawatir tentang masa depannya saat bisnis berkembang. Saya menilai sistem Anda yang ada, menyusun rencana modernisasi yang praktis, dan menjalankan pekerjaan dalam fase teruji, sesuai dengan sistem yang sebenarnya dan kebutuhan bisnis Anda.",
    },
    warningSigns: {
      heading: "Tanda-tanda yang mungkin Anda kenali",
      items: [
        "Setiap perubahan, bahkan yang kecil, memakan waktu jauh lebih lama dari seharusnya.",
        "Biaya pemeliharaan terus naik seiring bertambah tuanya sistem.",
        "Integrasi dengan alat atau layanan baru terasa menyakitkan atau mustahil.",
        "Hanya satu atau dua orang yang benar-benar memahami cara kerja sistem.",
        "Anda menghindari memperbarui bagian sistem karena takut sesuatu akan rusak.",
        "Anda khawatir sistem tidak akan mengikuti pertumbuhan bisnis. Jika masalah sebenarnya adalah pembangunan baru yang belum selesai atau rusak, bukan sistem lama, layanan [AI Code Rescue](/pricing/ai-code-rescue) lebih sesuai.",
      ],
    },
    whatAddressed: {
      heading: "Apa yang bisa ditangani",
      items: [
        "Framework, library, dan versi bahasa yang usang",
        "Kode yang sulit dirawat atau buruk strukturnya",
        "Performa lambat dan masalah keandalan",
        "Integrasi yang sulit dan dependensi yang rapuh",
        "Kurangnya pengujian, dokumentasi, dan proses deployment yang usang",
        "Struktur data dan basis data yang membutuhkan migrasi yang hati-hati",
      ],
    },
    whatToExpect: {
      heading: "Apa yang bisa Anda harapkan",
      paragraphs: [
        "Pekerjaan dimulai dengan penilaian sistem Anda yang ada: arsitekturnya, kualitas kodenya, integrasinya, datanya, dan risiko mengubahnya. Dari situ Anda menerima rencana modernisasi yang menjelaskan fase-fasenya, apa yang dihasilkan setiap fase, dan perkiraan biayanya.",
        "Rencana kemudian dilaksanakan secara bertahap, sehingga sistem Anda tetap berjalan sambil membaik. Setiap fase diuji sebelum diserahkan, dan estimasi akhir dikonfirmasi setelah pertemuan gratis 30 menit dan penemuan teknis tambahan bila diperlukan, karena ruang lingkup yang sebenarnya bergantung pada sistem Anda, bukan templat umum.",
      ],
    },
    assessment: {
      heading: "Penilaian: apa yang dicakup",
      paragraphs: [
        "Penilaian meninjau arsitektur Anda saat ini, kualitas kode, integrasi, struktur data, persyaratan migrasi, cakupan pengujian, dan batasan downtime. Penilaian juga melihat cara sistem digunakan sehari-hari, agar rencana modernisasi mencerminkan kebutuhan bisnis nyata, bukan hanya preferensi teknis.",
        "Setelah selesai, Anda menerima rencana modernisasi tertulis dengan fase yang direkomendasikan, prioritas, upaya yang diharapkan, dan pendekatan migrasi yang praktis untuk data dan integrasi Anda. Kedalaman penilaian mengikuti ukuran dan kompleksitas sistem Anda.",
      ],
    },
    process: {
      heading: "Cara kerjanya",
      phases: [
        {
          title: "Pertemuan perkenalan",
          description:
            "Panggilan gratis 30 menit untuk memahami sistem, situasi Anda, dan memeriksa kelayakan layanan ini. Bukan audit teknis.",
        },
        {
          title: "Penilaian",
          description:
            "Saya meninjau arsitektur, kode, integrasi, data, dan batasan Anda yang ada, serta mengidentifikasi apa yang benar-benar perlu diubah dan mengapa.",
        },
        {
          title: "Rencana modernisasi",
          description:
            "Anda menerima rencana tertulis: fase yang direkomendasikan, prioritas, ruang lingkup, upaya yang diharapkan, dan kisaran harga untuk setiap fase.",
        },
        {
          title: "Implementasi bertahap",
          description:
            "Rencana dijalankan dalam fase yang disepakati, sehingga sistem tetap berjalan sambil membaik, dengan pembaruan kemajuan dan titik tinjauan.",
        },
        {
          title: "Pengujian",
          description:
            "Setiap fase diuji, termasuk pengujian regresi, sebelum tayang, agar bagian yang dimodernisasi berfungsi dengan benar dan perilaku lama dipertahankan bila diperlukan.",
        },
        {
          title: "Serah terima",
          description:
            "Anda menerima sistem yang sudah dimodernisasi, dokumentasi yang diperbarui, dan panduan untuk mengoperasikan dan mengembangkannya setelah kontrak berakhir.",
        },
      ],
    },
    deliverables: {
      heading: "Apa yang Anda terima",
      items: [
        "Penilaian tertulis tentang sistem Anda saat ini",
        "Rencana modernisasi praktis yang bertahap",
        "Modul yang dimodernisasi, diserahkan dalam fase teruji",
        "Data yang dimigrasi atau dipertahankan, diverifikasi selama pengujian",
        "Dokumentasi dan panduan deployment yang diperbarui",
        "Ringkasan serah terima tentang apa yang berubah dan yang perlu diperhatikan",
      ],
    },
    pricing: {
      heading: "Harga",
      intro:
        "Harga adalah kisaran anggaran estimasi berdasarkan ukuran dan kondisi sistem Anda yang ada serta upaya yang diharapkan. Harga akhir dikonfirmasi setelah pertemuan gratis 30 menit dan penemuan teknis tambahan bila diperlukan.",
      groups: [
        {
          groupName: "Modernisasi berbasis proyek",
          groupNote:
            "Ditentukan ruang lingkupnya per sistem. Bracket yang tepat bergantung pada arsitektur Anda yang ada, kualitas kode, integrasi, data, dan persyaratan migrasi.",
          tiers: [
            {
              name: "Komponen terfokus",
              involvement: "40–80 jam",
              price: "$2,000–$4,000",
              description:
                "Modernisasi satu komponen atau modul yang terdefinisi dengan jelas dari sistem Anda.",
              features: [
                "Penilaian komponen yang dipilih",
                "Kode yang dimodernisasi sesuai ruang lingkup yang disepakati",
                "Pengujian bagian yang dimodernisasi",
                "Dokumentasi tentang apa yang berubah",
              ],
            },
            {
              name: "Beberapa modul",
              involvement: "80–160 jam",
              price: "$4,000–$8,000",
              description:
                "Modernisasi beberapa modul yang terhubung dengan pengujian yang terkoordinasi.",
              features: [
                "Penilaian lintas modul yang dipilih",
                "Modernisasi bertahap dengan titik tinjauan",
                "Pengujian integrasi dan regresi",
                "Dokumentasi yang diperbarui",
              ],
            },
            {
              name: "Modernisasi besar",
              involvement: "160–320 jam",
              price: "$8,000–$16,000",
              description:
                "Modernisasi mendalam pada sebagian besar sistem, sering termasuk migrasi data.",
              features: [
                "Penilaian sistem penuh dan rencana",
                "Implementasi bertahap lintas modul",
                "Perencanaan dan pelaksanaan migrasi data",
                "Pengujian lebih luas, termasuk perencanaan downtime",
              ],
            },
            {
              name: "Transformasi lebih besar",
              involvement: "320+ jam",
              price: "$16,000+",
              description:
                "Transformasi skala besar untuk sistem kompleks, ditawarkan setelah penilaian.",
              features: [
                "Penilaian menyeluruh dan rencana bertahap",
                "Modernisasi dan migrasi multi-fase",
                "Pengujian ekstensif dan perencanaan rollout",
                "Dokumentasi dan serah terima penuh",
              ],
            },
          ],
        },
      ],
      note: "Estimasi bergantung pada arsitektur Anda yang ada, kualitas kode, integrasi, data, kebutuhan migrasi, persyaratan pengujian, dan batasan downtime. Bracket ini adalah estimasi perencanaan, bukan janji bahwa migrasi sistem lengkap sudah termasuk pada harga terendah. Estimasi akhir dikonfirmasi setelah pertemuan gratis 30 menit dan penemuan teknis tambahan bila diperlukan. Upaya dan harga yang ditampilkan adalah estimasi, bukan komitmen harga tetap, dan tanda + berarti pekerjaan dapat melebihi jumlah yang ditampilkan bila ruang lingkupnya membutuhkan.",
    },
    faq: {
      heading: "Pertanyaan yang sering diajukan",
      items: [
        {
          q: "Apakah harga terendah sudah termasuk migrasi lengkap sistem saya?",
          a: "Tidak. Bracket adalah estimasi perencanaan. Tier terkecil mencakup satu komponen terfokus. Migrasi sistem lengkap bergantung pada arsitektur, data, dan integrasi Anda, dan ruang lingkupnya ditentukan dengan jujur setelah penilaian, harga terendah bukan janji migrasi penuh.",
        },
        {
          q: "Bagaimana harga akhir ditentukan?",
          a: "Dari penilaian sistem Anda yang sebenarnya: arsitektur, kualitas kode, integrasi, data, kebutuhan migrasi, persyaratan pengujian, dan batasan downtime. Anda menerima ruang lingkup tertulis dan estimasi akhir sebelum pekerjaan dimulai.",
        },
        {
          q: "Apakah sistem saya tetap berjalan selama modernisasi?",
          a: "Ya, itulah tujuan pendekatan bertahap. Pekerjaan dilakukan dalam tahapan dengan pengujian sebelum setiap perubahan tayang, dan batasan downtime direncanakan secara eksplisit bila tidak dapat dihindari.",
        },
        {
          q: "Apa yang terjadi pada data saya?",
          a: "Data adalah bagian dari penilaian. Bila migrasi diperlukan, migrasi direncanakan dan dilaksanakan dengan hati-hati beserta verifikasi, sehingga modul yang dimodernisasi berfungsi dengan data nyata Anda sebelum serah terima.",
        },
        {
          q: "Apakah pertemuan 30 menit itu audit teknis gratis?",
          a: "Bukan. Pertemuan gratis hanya untuk memahami situasi Anda dan memeriksa kelayakan layanan ini. Penilaian teknis adalah bagian dari kontrak berbayar dan ruang lingkupnya ditentukan per sistem.",
        },
        {
          q: "Bagaimana jika sistem saya lebih besar dari bracket yang ditampilkan?",
          a: "Transformasi lebih besar dari 320+ jam ditawarkan secara individual setelah penilaian. Tanda + berarti kontrak dapat melebihi jumlah yang ditampilkan bila ruang lingkup dan upayanya membutuhkan.",
        },
      ],
    },
  },
};
