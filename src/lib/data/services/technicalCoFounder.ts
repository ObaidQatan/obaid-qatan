import type { L10n, PartnershipContent } from "./types";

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

export const technicalCoFounderContent: L10n<PartnershipContent> = {
  en: {
    cta: {
      serviceName: "Technical Co-founder",
      buttonLabel: "Book a Free 30-Minute Meeting",
      smallPrint: smallPrint.en,
      afterPayment: {
        heading: "What happens after payment",
        steps: afterPaymentSteps.en,
      },
    },
    hero: {
      title: "Technical Co-founder",
      subtitle:
        "You know what you want to build, but you need an experienced technical partner to turn the idea into a real product and lead its technical execution. This is a paid technical partnership: clear scope, clear responsibilities, and a monthly engagement you control — with no equity arrangement and no unpaid work.",
    },
    whoFor: {
      heading: "Who this is for",
      items: [
        "You are a non-technical founder with a business or product vision that needs technical leadership to become real.",
        "You have started building, but there is no experienced engineer making the technical decisions.",
        "You need someone to own architecture, execution, and developer coordination so you can focus on the business.",
        "You want senior technical involvement without hiring a full-time CTO or technical lead.",
      ],
    },
    whatToExpect: {
      heading: "What to expect",
      paragraphs: [
        "You get an experienced technical partner who works on your product at a defined monthly capacity that we agree on together. I plan the product and technical roadmap, design the architecture, lead implementation, coordinate developers, and keep you informed with regular progress reviews.",
        "This is a paid engagement with a written scope, clear deliverables, and agreed payment terms. It is not an equity arrangement: I do not take ownership shares, and the work is never unpaid. You remain in control of your company and your decisions, with a clear view of what is happening technically.",
      ],
    },
    whatIBring: {
      heading: "What I bring",
      items: [
        "Product and technical planning: turning your vision into a concrete roadmap and build plan.",
        "Architecture and technology decisions that fit your stage and can grow with the product.",
        "Hands-on engineering leadership and execution within the agreed capacity.",
        "Developer supervision: hiring guidance, code review, and day-to-day coordination.",
        "Delivery ownership: priorities, milestones, and progress visibility for you.",
      ],
    },
    responsibilities: {
      heading: "What I can own — and what remains yours",
      partnerHeading: "What the technical partner owns",
      partner: [
        "Technical roadmap, architecture, and technology choices",
        "Implementation planning and hands-on engineering within the agreed capacity",
        "Developer coordination, code review, and technical quality",
        "Delivery milestones, progress updates, and risk flags",
      ],
      clientHeading: "What remains the client's responsibility",
      client: [
        "Company ownership, legal structure, and business registration",
        "Business strategy, pricing, marketing, and sales",
        "Funding, budgets, and financial decisions",
        "Final decisions on product direction and priorities",
      ],
    },
    engagementModel: {
      heading: "Engagement model",
      paragraphs: [
        "This is a paid technical partnership. Every engagement is paid: there is no equity arrangement, no ownership shares, and no unpaid work. Engagements are structured as project-based work, milestone-based work, or an agreed ongoing monthly retainer, depending on what your product needs.",
        "The engagement is defined in writing before work starts: scope, deliverables, expected involvement, payment terms, and review points. You can adjust the level of involvement as your needs change, and either side can end the engagement at the end of a billing period under the agreed terms.",
      ],
    },
    howWeWork: {
      heading: "How we work",
      steps: [
        "Free 30-minute introductory meeting to understand your goals and check fit.",
        "Discovery: a deeper look at your idea, current state, and technical needs.",
        "Written scope and proposal: deliverables, involvement, timeline, and price.",
        "Agreement on scope and payment terms.",
        "Payment according to the agreed terms.",
        "Onboarding: access, materials, and communication channels.",
        "Execution: engineering, coordination, and delivery against the plan.",
        "Regular progress reviews so you always know where things stand.",
      ],
    },
    pricing: {
      heading: "Partnership levels and pricing",
      intro:
        "Monthly engagement estimates based on expected involvement. The final price is confirmed after the introductory meeting and discovery, once scope is understood.",
      tiers: [
        {
          name: "Limited partnership",
          involvement: "20–30 hours/month",
          price: "$1,800–$2,500/month",
          description:
            "Defined technical guidance and planning: roadmap, architecture decisions, and oversight of execution carried out by others.",
          features: [
            "Technical roadmap and priorities",
            "Architecture and technology decisions",
            "Regular progress reviews",
            "Developer guidance and code review",
          ],
        },
        {
          name: "Active partnership",
          involvement: "40–60 hours/month",
          price: "$3,000–$4,500/month",
          description:
            "Active product and engineering leadership: hands-on implementation alongside planning, coordination, and delivery oversight.",
          features: [
            "Everything in Limited partnership",
            "Hands-on engineering within the agreed capacity",
            "Developer coordination and supervision",
            "Delivery milestones and ownership",
          ],
        },
        {
          name: "Extensive partnership",
          involvement: "60–80 hours/month",
          price: "$4,500+/month",
          description:
            "Substantial execution and technical leadership for founders who need deep, near-full-time technical involvement.",
          features: [
            "Everything in Active partnership",
            "Substantial hands-on execution",
            "Deep technical ownership across the product",
            "Priority availability during the engagement",
          ],
        },
      ],
      note: "Larger commitments beyond the displayed brackets can be quoted based on scope and effort. Displayed hours are estimates to indicate the scale of involvement, not exact-hour promises. All engagements are paid; there is no equity arrangement.",
    },
    faq: {
      heading: "Frequently asked questions",
      items: [
        {
          q: "Is this an equity arrangement? Do you take ownership shares?",
          a: "No. This is a paid technical partnership with no equity arrangement. I do not take ownership shares, and all work is paid under the agreed terms. The engagement is defined in writing before any work starts.",
        },
        {
          q: "Are you becoming a legal co-founder of my company?",
          a: "No. The name describes the role — a technical partner with founder-level involvement in the product — not a legal company position. Your company, its ownership, and its legal structure remain entirely yours.",
        },
        {
          q: "What does the free meeting include?",
          a: "It is an introductory meeting only: we discuss your goals, current situation, and requirements, and check whether the partnership is a good fit. It does not include a technical audit, code review, or a final quote. The final estimate follows discovery, once scope is sufficiently understood.",
        },
        {
          q: "How is payment structured?",
          a: "Payment terms are agreed in writing before work starts — typically monthly retainer payments for ongoing partnerships, or milestone-based payments for project work. You always receive the proposed scope, timeline, and final price before deciding to proceed.",
        },
        {
          q: "Can I change the level of involvement later?",
          a: "Yes. The partnership level can be adjusted as your needs change, and larger commitments beyond the displayed brackets can be quoted based on scope and effort. Either side can end the engagement at the end of a billing period under the agreed terms.",
        },
      ],
    },
  },
  ar: {
    cta: {
      serviceName: "شريك تقني مؤسس",
      buttonLabel: "احجز اجتماعًا تعريفيًا مجانيًا لمدة ٣٠ دقيقة",
      smallPrint: smallPrint.ar,
      afterPayment: {
        heading: "ماذا يحدث بعد الدفع",
        steps: afterPaymentSteps.ar,
      },
    },
    hero: {
      title: "شريك تقني مؤسس",
      subtitle:
        "تعرف ما تريد بناءه، لكنك تحتاج شريكًا تقنيًا ذو خبرة ليحوّل الفكرة إلى منتج حقيقي ويقود تنفيذها التقني. هذه شراكة تقنية مدفوعة: نطاق واضح، ومسؤوليات واضحة، والتزام شهري تتحكم به — دون أي ترتيب للأسهم أو ملكية، ودون أي عمل غير مدفوع.",
    },
    whoFor: {
      heading: "لمن هذه الخدمة",
      items: [
        "أنت مؤسس غير تقني لديك رؤية تجارية أو منتجية تحتاج إلى قيادة تقنية لتصبح حقيقة.",
        "بدأت البناء، لكن لا يوجد مهندس خبير يتخذ القرارات التقنية.",
        "تحتاج من يتولى المعمارية والتنفيذ وتنسيق المطورين لتتفرغ أنت للعمل التجاري.",
        "تريد مشاركة تقنية بمستوى خبير دون توظيف مدير تقني بدوام كامل.",
      ],
    },
    whatToExpect: {
      heading: "ماذا تتوقع",
      paragraphs: [
        "تحصل على شريك تقني خبير يعمل على منتجك ضمن سعة شهرية محددة نتفق عليها معًا. أخطط للمنتج والخارطة التقنية، وأصمم المعمارية، وأقود التنفيذ، وأنسّق المطورين، وأبقيك على اطلاع عبر مراجعات دورية للتقدم.",
        "هذا التزام مدفوع بنطاق مكتوب ونتائج واضحة وشروط دفع متفق عليها. ليس ترتيبًا للأسهم: لا آخذ حصص ملكية، والعمل لا يكون مجانًا أبدًا. أنت تبقى المسيطر على شركتك وقراراتك، مع رؤية واضحة لما يحدث تقنيًا.",
      ],
    },
    whatIBring: {
      heading: "ماذا أقدم",
      items: [
        "تخطيط المنتج والجانب التقني: تحويل رؤيتك إلى خارطة طريق وخطة بناء ملموسة.",
        "قرارات المعمارية والتقنية المناسبة لمرحلتك والقابلة للنمو مع المنتج.",
        "قيادة هندسية وتنفيذ عملي ضمن السعة المتفق عليها.",
        "إشراف على المطورين: توجيه التوظيف، ومراجعة الكود، والتنسيق اليومي.",
        "ملكية التسليم: أولويات، ومراحل، ووضوح دائم في التقدم أمامك.",
      ],
    },
    responsibilities: {
      heading: "ما يمكنني توليه — وما يبقى مسؤوليتك",
      partnerHeading: "ما يتولاه الشريك التقني",
      partner: [
        "الخارطة التقنية والمعمارية واختيارات التقنية",
        "تخطيط التنفيذ والهندسة العملية ضمن السعة المتفق عليها",
        "تنسيق المطورين ومراجعة الكود والجودة التقنية",
        "مراحل التسليم وتحديثات التقدم وتنبيهات المخاطر",
      ],
      clientHeading: "ما يبقى مسؤولية العميل",
      client: [
        "ملكية الشركة والهيكل القانوني وتسجيل النشاط التجاري",
        "الاستراتيجية التجارية والتسعير والتسويق والمبيعات",
        "التمويل والميزانيات والقرارات المالية",
        "القرارات النهائية في اتجاه المنتج وأولوياته",
      ],
    },
    engagementModel: {
      heading: "نموذج التعاون",
      paragraphs: [
        "هذه شراكة تقنية مدفوعة. كل التزامات مدفوعة: لا يوجد أي ترتيب للأسهم أو ملكية، ولا حصص ملكية، ولا عمل غير مدفوع. تُبنى الالتزامات كعمل قائم على المشاريع، أو قائم على المراحل، أو استحقاق شهري مستمر متفق عليه، حسب ما يحتاجه منتجك.",
        "يُعرَّف التعاون كتابيًا قبل بدء العمل: النطاق، والنتائج، والمشاركة المتوقعة، وشروط الدفع، ونقاط المراجعة. يمكنك تعديل مستوى المشاركة عندما تتغير احتياجاتك، ويمكن لأي طرف إنهاء التعاون بنهاية فترة الفوترة وفق الشروط المتفق عليها.",
      ],
    },
    howWeWork: {
      heading: "كيف نعمل",
      steps: [
        "اجتماع تعريفي مجاني لمدة ٣٠ دقيقة لفهم أهدافك والتحقق من الملاءمة.",
        "الاكتشاف: نظرة أعمق على فكرتك ووضعك الحالي واحتياجاتك التقنية.",
        "نطاق مكتوب وعرض: النتائج، والمشاركة، والجدول الزمني، والسعر.",
        "الاتفاق على النطاق وشروط الدفع.",
        "الدفع وفق الشروط المتفق عليها.",
        "الاندماج والتجهيز: الوصول والمواد وقنوات التواصل.",
        "التنفيذ: هندسة وتنسيق وتسليم وفق الخطة.",
        "مراجعات دورية للتقدم لتعرف دائمًا أين وصلنا.",
      ],
    },
    pricing: {
      heading: "مستويات الشراكة والأسعار",
      intro:
        "تقديرات التزام شهرية بناءً على المشاركة المتوقعة. يتم تأكيد السعر النهائي بعد الاجتماع التعريفي والاكتشاف، بمجرد فهم النطاق.",
      tiers: [
        {
          name: "شراكة محدودة",
          involvement: "٢٠–٣٠ ساعة/شهر",
          price: "$1,800–$2,500/شهر",
          description:
            "توجيه وتخطيط تقني محدد: خارطة طريق، وقرارات معمارية، وإشراف على تنفيذ يقوم به آخرون.",
          features: [
            "خارطة طريق تقنية وأولويات",
            "قرارات المعمارية والتقنية",
            "مراجعات دورية للتقدم",
            "توجيه المطورين ومراجعة الكود",
          ],
        },
        {
          name: "شراكة نشطة",
          involvement: "٤٠–٦٠ ساعة/شهر",
          price: "$3,000–$4,500/شهر",
          description:
            "قيادة فعالة للمنتج والهندسة: تنفيذ عملي إلى جانب التخطيط والتنسيق والإشراف على التسليم.",
          features: [
            "كل ما في الشراكة المحدودة",
            "هندسة عملية ضمن السعة المتفق عليها",
            "تنسيق المطورين والإشراف عليهم",
            "مراحل التسليم وملكيته",
          ],
        },
        {
          name: "شراكة مكثفة",
          involvement: "٦٠–٨٠ ساعة/شهر",
          price: "$4,500+/شهر",
          description:
            "تنفيذ وقيادة تقنية واسعة للمؤسسين الذين يحتاجون مشاركة تقنية عميقة وشبه بدوام كامل.",
          features: [
            "كل ما في الشراكة النشطة",
            "تنفيذ عملي واسع",
            "ملكية تقنية عميقة في جميع أجزاء المنتج",
            "توافر بأولوية خلال فترة التعاون",
          ],
        },
      ],
      note: "يمكن تسعير التزامات أكبر من النطاقات المعروضة بناءً على نطاق العمل والجهد. الساعات المعروضة تقديرات توضح حجم المشاركة وليست وعدًا بساعات محددة. جميع الالتزامات مدفوعة؛ لا يوجد أي ترتيب للأسهم أو ملكية.",
    },
    faq: {
      heading: "أسئلة شائعة",
      items: [
        {
          q: "هل هذا ترتيب أسهم أو ملكية؟ هل تأخذ حصصًا في الشركة؟",
          a: "لا. هذه شراكة تقنية مدفوعة دون أي ترتيب للأسهم أو الملكية. لا آخذ حصص ملكية، وكل العمل مدفوع وفق الشروط المتفق عليها. يُعرَّف التعاون كتابيًا قبل بدء أي عمل.",
        },
        {
          q: "هل ستصبح شريكًا قانونيًا مؤسسًا في شركتي؟",
          a: "لا. الاسم يصف الدور — شريك تقني بمشاركة بمستوى المؤسسين في المنتج — وليس منصبًا قانونيًا في الشركة. شركتك وملكيتها وهيكلها القانوني تبقى كلها لك بالكامل.",
        },
        {
          q: "ماذا يشمل الاجتماع المجاني؟",
          a: "هو اجتماع تعريفي فقط: نناقش أهدافك ووضعك الحالي ومتطلباتك، ونتحقق من ملاءمة الشراكة. لا يشمل تدقيقًا تقنيًا أو مراجعة كود أو عرض سعر نهائي. التقدير النهائي يأتي بعد الاكتشاف بمجرد فهم النطاق بشكل كافٍ.",
        },
        {
          q: "كيف يتم هيكلة الدفع؟",
          a: "تُتفق شروط الدفع كتابيًا قبل بدء العمل — عادة مدفوعات شهرية للشراكات المستمرة، أو مدفوعات مبنية على المراحل لعمل المشاريع. تتلقى دائمًا النطاق المقترح والجدول الزمني والسعر النهائي قبل اتخاذ قرار المتابعة.",
        },
        {
          q: "هل يمكنني تغيير مستوى المشاركة لاحقًا؟",
          a: "نعم. يمكن تعديل مستوى الشراكة عندما تتغير احتياجاتك، ويمكن تسعير التزامات أكبر من النطاقات المعروضة بناءً على نطاق العمل والجهد. يمكن لأي طرف إنهاء التعاون بنهاية فترة الفوترة وفق الشروط المتفق عليها.",
        },
      ],
    },
  },
  id: {
    cta: {
      serviceName: "Co-founder Teknis",
      buttonLabel: "Pesan Pertemuan Gratis 30 Menit",
      smallPrint: smallPrint.id,
      afterPayment: {
        heading: "Apa yang terjadi setelah pembayaran",
        steps: afterPaymentSteps.id,
      },
    },
    hero: {
      title: "Co-founder Teknis",
      subtitle:
        "Anda tahu apa yang ingin dibangun, tetapi Anda membutuhkan mitra teknis berpengalaman untuk mengubah ide menjadi produk nyata dan memimpin eksekusi teknisnya. Ini adalah kemitraan teknis berbayar: ruang lingkup jelas, tanggung jawab jelas, dan keterlibatan bulanan yang Anda kendalikan — tanpa pengaturan ekuitas dan tanpa pekerjaan tanpa bayaran.",
    },
    whoFor: {
      heading: "Untuk siapa layanan ini",
      items: [
        "Anda adalah pendiri non-teknis dengan visi bisnis atau produk yang membutuhkan kepemimpinan teknis untuk menjadi nyata.",
        "Anda sudah mulai membangun, tetapi tidak ada engineer berpengalaman yang mengambil keputusan teknis.",
        "Anda membutuhkan seseorang yang mengelola arsitektur, eksekusi, dan koordinasi developer agar Anda bisa fokus pada bisnis.",
        "Anda menginginkan keterlibatan teknis senior tanpa merekrut CTO atau technical lead penuh waktu.",
      ],
    },
    whatToExpect: {
      heading: "Apa yang bisa diharapkan",
      paragraphs: [
        "Anda mendapatkan mitra teknis berpengalaman yang bekerja pada produk Anda dengan kapasitas bulanan yang ditentukan dan kita sepakati bersama. Saya merencanakan produk dan peta jalan teknis, merancang arsitektur, memimpin implementasi, mengoordinasikan developer, dan memberi Anda informasi melalui tinjauan kemajuan secara berkala.",
        "Ini adalah keterlibatan berbayar dengan ruang lingkup tertulis, hasil yang jelas, dan ketentuan pembayaran yang disepakati. Bukan pengaturan ekuitas: saya tidak mengambil saham kepemilikan, dan pekerjaan tidak pernah tanpa bayaran. Anda tetap mengendalikan perusahaan dan keputusan Anda, dengan visibilitas yang jelas atas apa yang terjadi secara teknis.",
      ],
    },
    whatIBring: {
      heading: "Apa yang saya bawa",
      items: [
        "Perencanaan produk dan teknis: mengubah visi Anda menjadi peta jalan dan rencana pembangunan yang konkret.",
        "Keputusan arsitektur dan teknologi yang sesuai dengan tahap Anda dan dapat berkembang bersama produk.",
        "Kepemimpinan rekayasa dan eksekusi langsung dalam kapasitas yang disepakati.",
        "Supervisi developer: panduan perekrutan, tinjauan kode, dan koordinasi sehari-hari.",
        "Kepemilikan pengiriman: prioritas, tonggak, dan visibilitas kemajuan untuk Anda.",
      ],
    },
    responsibilities: {
      heading: "Apa yang bisa saya ambil alih — dan apa yang tetap menjadi milik Anda",
      partnerHeading: "Yang diambil alih mitra teknis",
      partner: [
        "Peta jalan teknis, arsitektur, dan pilihan teknologi",
        "Perencanaan implementasi dan rekayasa langsung dalam kapasitas yang disepakati",
        "Koordinasi developer, tinjauan kode, dan kualitas teknis",
        "Tonggak pengiriman, pembaruan kemajuan, dan penandaan risiko",
      ],
      clientHeading: "Yang tetap menjadi tanggung jawab klien",
      client: [
        "Kepemilikan perusahaan, struktur hukum, dan registrasi bisnis",
        "Strategi bisnis, harga, pemasaran, dan penjualan",
        "Pendanaan, anggaran, dan keputusan keuangan",
        "Keputusan akhir tentang arah dan prioritas produk",
      ],
    },
    engagementModel: {
      heading: "Model keterlibatan",
      paragraphs: [
        "Ini adalah kemitraan teknis berbayar. Setiap keterlibatan berbayar: tidak ada pengaturan ekuitas, tidak ada saham kepemilikan, dan tidak ada pekerjaan tanpa bayaran. Keterlibatan disusun sebagai pekerjaan berbasis proyek, berbasis tonggak, atau retainer bulanan yang disepakati, tergantung kebutuhan produk Anda.",
        "Keterlibatan didefinisikan secara tertulis sebelum pekerjaan dimulai: ruang lingkup, hasil, keterlibatan yang diharapkan, ketentuan pembayaran, dan titik tinjauan. Anda dapat menyesuaikan tingkat keterlibatan seiring perubahan kebutuhan, dan kedua pihak dapat mengakhiri kemitraan di akhir periode penagihan sesuai ketentuan yang disepakati.",
      ],
    },
    howWeWork: {
      heading: "Cara kami bekerja",
      steps: [
        "Pertemuan pengenal gratis 30 menit untuk memahami tujuan Anda dan memeriksa kelayakan.",
        "Discovery: penelaahan lebih dalam tentang ide, keadaan saat ini, dan kebutuhan teknis Anda.",
        "Ruang lingkup tertulis dan proposal: hasil, keterlibatan, jadwal, dan harga.",
        "Kesepakatan tentang ruang lingkup dan ketentuan pembayaran.",
        "Pembayaran sesuai ketentuan yang disepakati.",
        "Onboarding: akses, materi, dan saluran komunikasi.",
        "Eksekusi: rekayasa, koordinasi, dan pengiriman sesuai rencana.",
        "Tinjauan kemajuan berkala agar Anda selalu tahu posisi terkini.",
      ],
    },
    pricing: {
      heading: "Tingkat kemitraan dan harga",
      intro:
        "Perkiraan keterlibatan bulanan berdasarkan keterlibatan yang diharapkan. Harga akhir dikonfirmasi setelah pertemuan pengenal dan discovery, setelah ruang lingkup dipahami.",
      tiers: [
        {
          name: "Kemitraan terbatas",
          involvement: "20–30 jam/bulan",
          price: "$1,800–$2,500/bulan",
          description:
            "Bimbingan dan perencanaan teknis yang terdefinisi: peta jalan, keputusan arsitektur, dan pengawasan eksekusi yang dilakukan pihak lain.",
          features: [
            "Peta jalan dan prioritas teknis",
            "Keputusan arsitektur dan teknologi",
            "Tinjauan kemajuan berkala",
            "Bimbingan developer dan tinjauan kode",
          ],
        },
        {
          name: "Kemitraan aktif",
          involvement: "40–60 jam/bulan",
          price: "$3,000–$4,500/bulan",
          description:
            "Kepemimpinan produk dan rekayasa yang aktif: eksekusi langsung di samping perencanaan, koordinasi, dan pengawasan pengiriman.",
          features: [
            "Semua yang ada di Kemitraan terbatas",
            "Rekayasa langsung dalam kapasitas yang disepakati",
            "Koordinasi dan supervisi developer",
            "Tonggak dan kepemilikan pengiriman",
          ],
        },
        {
          name: "Kemitraan ekstensif",
          involvement: "60–80 jam/bulan",
          price: "$4,500+/bulan",
          description:
            "Eksekusi dan kepemimpinan teknis yang besar bagi pendiri yang membutuhkan keterlibatan teknis mendalam dan hampir penuh waktu.",
          features: [
            "Semua yang ada di Kemitraan aktif",
            "Eksekusi langsung yang besar",
            "Kepemilikan teknis yang mendalam di seluruh produk",
            "Ketersediaan prioritas selama keterlibatan",
          ],
        },
      ],
      note: "Keterlibatan yang lebih besar dari rentang yang ditampilkan dapat ditawarkan berdasarkan ruang lingkup dan upaya. Jam yang ditampilkan adalah perkiraan untuk menunjukkan skala keterlibatan, bukan janji jam pasti. Semua keterlibatan berbayar; tidak ada pengaturan ekuitas.",
    },
    faq: {
      heading: "Pertanyaan yang sering diajukan",
      items: [
        {
          q: "Apakah ini pengaturan ekuitas? Apakah Anda mengambil saham kepemilikan?",
          a: "Tidak. Ini adalah kemitraan teknis berbayar tanpa pengaturan ekuitas. Saya tidak mengambil saham kepemilikan, dan semua pekerjaan dibayar sesuai ketentuan yang disepakati. Keterlibatan didefinisikan secara tertulis sebelum pekerjaan dimulai.",
        },
        {
          q: "Apakah Anda akan menjadi co-founder hukum perusahaan saya?",
          a: "Tidak. Nama ini menggambarkan peran — mitra teknis dengan keterlibatan setara pendiri dalam produk — bukan posisi hukum dalam perusahaan. Perusahaan, kepemilikannya, dan struktur hukumnya tetap sepenuhnya milik Anda.",
        },
        {
          q: "Apa yang termasuk dalam pertemuan gratis?",
          a: "Ini hanya pertemuan pengenal: kita membahas tujuan, situasi saat ini, dan persyaratan Anda, serta memeriksa kelayakan kemitraan. Pertemuan tidak termasuk audit teknis, tinjauan kode, atau penawaran harga akhir. Perkiraan akhir diberikan setelah discovery, setelah ruang lingkup cukup dipahami.",
        },
        {
          q: "Bagaimana struktur pembayarannya?",
          a: "Ketentuan pembayaran disepakati secara tertulis sebelum pekerjaan dimulai — biasanya pembayaran retainer bulanan untuk kemitraan berkelanjutan, atau pembayaran berbasis tonggak untuk pekerjaan proyek. Anda selalu menerima ruang lingkup yang diusulkan, jadwal, dan harga akhir sebelum memutuskan untuk melanjutkan.",
        },
        {
          q: "Bisakah saya mengubah tingkat keterlibatan nanti?",
          a: "Ya. Tingkat kemitraan dapat disesuaikan seiring perubahan kebutuhan Anda, dan keterlibatan yang lebih besar dari rentang yang ditampilkan dapat ditawarkan berdasarkan ruang lingkup dan upaya. Kedua pihak dapat mengakhiri kemitraan di akhir periode penagihan sesuai ketentuan yang disepakati.",
        },
      ],
    },
  },
};
