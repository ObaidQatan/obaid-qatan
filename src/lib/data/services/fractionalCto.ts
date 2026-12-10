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

export const fractionalCtoContent: L10n<RetainerContent> = {
  en: {
    cta: {
      serviceName: "Fractional CTO",
      buttonLabel: "Book a Free 30-Minute Meeting",
      smallPrint: smallPrint.en,
      afterPayment: {
        heading: "What happens after payment",
        steps: afterPaymentSteps.en,
      },
    },
    hero: {
      title: "Fractional CTO",
      subtitle:
        "You need someone experienced to make technical decisions, guide your developers, and keep the product moving — but hiring a full-time CTO is too expensive or too early. Get senior technical leadership at an agreed monthly capacity.",
    },
    whoFor: {
      heading: "Who this is for",
      items: [
        "You have a product or MVP and a development team, but no senior technical leader.",
        "You are a founder making technical decisions without an experienced engineer to check them.",
        "Your developers are capable, but they need direction, review, and priorities.",
        "You are scaling and need architecture and technology decisions made carefully.",
      ],
    },
    problem: {
      heading: "The problem you face",
      items: [
        "Technical decisions get made late, or by whoever happens to decide that day.",
        "Bugs and rework keep coming back because nobody owns the technical direction.",
        "You are not sure your architecture will hold as the product grows.",
        "Hiring a full-time CTO costs far more than your stage justifies.",
      ],
    },
    whatToExpect: {
      heading: "What to expect",
      paragraphs: [
        "You get senior technical direction at a fixed monthly capacity that we agree on together. I review your architecture and technology choices, guide your developers, help prioritize technical risks, and keep an eye on delivery so the product keeps moving.",
        "This is leadership and oversight, not full-time hands-on development. Within your plan's hours, I act as your technical decision-maker and your team's senior guide.",
      ],
    },
    responsibilities: {
      heading: "What I take care of — and what stays with you",
      includedHeading: "Included",
      included: [
        "Architecture and technology decisions",
        "Technical roadmap and priorities",
        "Code and design review at the agreed capacity",
        "Guidance and mentoring for your developers",
        "Risk assessment and mitigation planning",
        "Delivery oversight and progress review",
        "Hiring and technical interview support when needed",
      ],
      excludedHeading: "Not included",
      excluded: [
        "Full-time hands-on development",
        "Daily management of your team",
        "24/7 emergency availability",
        "Guarantees of outcomes I do not control",
      ],
    },
    deliverables: {
      heading: "What you receive",
      items: [
        "A clear technical direction and decision record",
        "Architecture and technology recommendations",
        "Regular reviews with actionable feedback",
        "A prioritized technical risk list",
        "Progress updates at agreed review points",
      ],
    },
    plans: {
      heading: "Monthly plans",
      intro:
        "Prices are monthly estimated budget brackets based on engagement scope. Final pricing is confirmed after a free 30-minute meeting and any needed discovery.",
      tiers: [
        {
          name: "Advisory",
          involvement: "4–6 hours/month",
          price: "$500–$700/month",
          description:
            "Occasional senior guidance and help with key decisions. Best when you mostly need an experienced opinion at important moments.",
          features: [
            "Scheduled advisory sessions",
            "Guidance on key technical decisions",
            "Architecture questions answered",
            "Email follow-up between sessions",
          ],
        },
        {
          name: "Active leadership",
          involvement: "8–12 hours/month",
          price: "$900–$1,400/month",
          description:
            "Regular oversight of architecture, team, and delivery. Best when you want steady technical direction and review every month.",
          features: [
            "Everything in Advisory",
            "Regular code and design review",
            "Technical roadmap and priorities",
            "Developer guidance and mentoring",
            "Risk tracking and review points",
          ],
        },
        {
          name: "Extensive leadership",
          involvement: "16–24 hours/month",
          price: "$1,800+/month",
          description:
            "Broader ongoing technical leadership and ownership. Best when you want a hands-on technical leader deeply involved in your product.",
          features: [
            "Everything in Active leadership",
            "Deep involvement in architecture and delivery",
            "Close developer coordination",
            "Hiring and interview support",
            "Stakeholder communication support",
          ],
        },
      ],
      note: "These are estimates, not fixed prices. You receive the final quote after a free 30-minute meeting and any needed discovery. Scope, timeline, and payment terms are provided before we proceed.",
    },
    howItWorks: {
      heading: "How it works",
      steps: [
        "Book a free 30-minute meeting to discuss your situation and goals.",
        "We agree on scope, capacity, and the monthly plan that fits.",
        "You receive a written proposal with scope, timeline, and price.",
        "After approval and the initial payment, onboarding begins.",
        "I start providing technical leadership with regular updates and review points.",
      ],
    },
    faq: {
      heading: "Frequently asked questions",
      items: [
        {
          q: "How available are you during the month?",
          a: "Availability matches your plan's hours. Advisory is scheduled sessions; higher plans add regular reviews and faster responses. I am not on call 24/7, but agreed response expectations are part of the proposal.",
        },
        {
          q: "How do we communicate?",
          a: "Usually a mix of scheduled video calls and a chat channel such as WhatsApp or Slack, plus email for records. We set the channels that work for your team during onboarding.",
        },
        {
          q: "What is included in the scope?",
          a: "Exactly what we agree in the written proposal: technical direction, reviews, developer guidance, and oversight within your plan's monthly hours. Anything outside that is discussed before it is added.",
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
      serviceName: "المدير التقني الجزئي",
      buttonLabel: "احجز اجتماعاً تعريفياً مجانياً لمدة ٣٠ دقيقة",
      smallPrint: smallPrint.ar,
      afterPayment: {
        heading: "ماذا يحدث بعد الدفع",
        steps: afterPaymentSteps.ar,
      },
    },
    hero: {
      title: "المدير التقني الجزئي (Fractional CTO)",
      subtitle:
        "تحتاج إلى شخص خبير يتخذ القرارات التقنية ويوجه مطوريك ويُبقي المنتج في تقدم، لكن توظيف مدير تقني بدوام كامل مكلف جداً أو مبكر جداً في هذه المرحلة. احصل على قيادة تقنية خبيرة بسعة شهرية متفق عليها.",
    },
    whoFor: {
      heading: "لمن هذه الخدمة",
      items: [
        "لديك منتج أو نسخة أولية وفريق تطوير، لكن لا يوجد قائد تقني خبير.",
        "أنت مؤسس تتخذ قرارات تقنية دون مهندس خبير يراجعها معك.",
        "مطوروك أكفاء لكنهم يحتاجون إلى توجيه ومراجعة وأولويات.",
        "منتجك ينمو وتحتاج إلى قرارات معمارية وتقنية مدروسة.",
      ],
    },
    problem: {
      heading: "المشكلة التي تواجهها",
      items: [
        "القرارات التقنية تُتخذ متأخرة، أو يتخذها من يحضر في ذلك اليوم.",
        "الأخطاء وإعادة العمل تتكرر لأن لا أحد يملك التوجه التقني.",
        "لست متأكداً من أن بنيتك التقنية ستصمد مع نمو المنتج.",
        "توظيف مدير تقني بدوام كامل يكلف أكثر بكثير مما تبرره مرحلتك.",
      ],
    },
    whatToExpect: {
      heading: "ماذا تتوقع",
      paragraphs: [
        "تحصل على توجيه تقني خبير بسعة شهرية ثابتة نتفق عليها معاً. أراجع اختياراتك المعمارية والتقنية، وأوجه مطوريك، وأساعدك في ترتيب الأولويات التقنية، وأتابع التنفيذ ليبقى المنتج في تقدم.",
        "هذه قيادة وإشراف وليست تطويراً يومياً بدوام كامل. ضمن ساعات خطتك، أعمل كصانع القرار التقني وكالمرشد الأكبر لفريقك.",
      ],
    },
    responsibilities: {
      heading: "ما أتولاه — وما يبقى معك",
      includedHeading: "ضمن النطاق",
      included: [
        "قرارات المعمارية والتقنيات",
        "خارطة الطريق التقنية والأولويات",
        "مراجعة الشيفرة والتصميم ضمن السعة المتفق عليها",
        "توجيه وإرشاد مطوريك",
        "تقييم المخاطر وخطط معالجتها",
        "إشراف على التنفيذ ومراجعة التقدم",
        "دعم التوظيف والمقابلات التقنية عند الحاجة",
      ],
      excludedHeading: "خارج النطاق",
      excluded: [
        "تطوير يدوي بدوام كامل",
        "إدارة يومية لفريقك",
        "التوفر على مدار الساعة",
        "ضمان نتائج لا أملك السيطرة عليها",
      ],
    },
    deliverables: {
      heading: "ماذا تستلم",
      items: [
        "توجه تقني واضح وسجل بالقرارات",
        "توصيات معمارية وتقنية",
        "مراجعات دورية بملاحظات عملية",
        "قائمة مخاطر تقنية مرتبة بالأولوية",
        "تحديثات عن التقدم عند نقاط المراجعة المتفق عليها",
      ],
    },
    plans: {
      heading: "الخطط الشهرية",
      intro:
        "الأسعار فئات شهرية تقديرية مبنية على نطاق التعاون. يُؤكد السعر النهائي بعد اجتماع تعريفي مجاني لمدة ٣٠ دقيقة وأي دراسة إضافية لاحقة.",
      tiers: [
        {
          name: "استشاري",
          involvement: "٤–٦ ساعات/شهر",
          price: "$500–$700/شهر",
          description:
            "توجيه خبير متقطع ومساعدة في القرارات المفتاحية. الأنسب عندما تحتاج رأياً خبيراً في اللحظات المهمة.",
          features: [
            "جلسات استشارية مجدولة",
            "توجيه في القرارات التقنية المفتاحية",
            "إجابة أسئلة المعمارية",
            "متابعة عبر البريد بين الجلسات",
          ],
        },
        {
          name: "قيادة نشطة",
          involvement: "٨–١٢ ساعة/شهر",
          price: "$900–$1,400/شهر",
          description:
            "إشراف منتظم على المعمارية والفريق والتسليم. الأنسب عندما تريد توجهاً تقنياً ومراجعات شهرية ثابتة.",
          features: [
            "كل ما في الخطة الاستشارية",
            "مراجعة دورية للشيفرة والتصميم",
            "خارطة طريق تقنية وأولويات",
            "توجيه وإرشاد للمطورين",
            "تتبع المخاطر ونقاط مراجعة",
          ],
        },
        {
          name: "قيادة موسعة",
          involvement: "١٦–٢٤ ساعة/شهر",
          price: "$1,800+/شهر",
          description:
            "قيادة تقنية مستمرة أوسع وملكية أكبر. الأنسب عندما تريد قائداً تقنياً متعمقاً ومشاركاً بقوة في منتجك.",
          features: [
            "كل ما في خطة القيادة النشطة",
            "مشاركة عميقة في المعمارية والتسليم",
            "تنسيق وثيق مع المطورين",
            "دعم التوظيف والمقابلات",
            "دعم التواصل مع أصحاب المصلحة",
          ],
        },
      ],
      note: "هذه أسعار تقديرية وليست أسعاراً ثابتة. تستلم السعر النهائي بعد اجتماع تعريفي مجاني لمدة ٣٠ دقيقة وأي دراسة إضافية. يُقدم نطاق العمل والجدول الزمني وشروط الدفع قبل أن نبدأ.",
    },
    howItWorks: {
      heading: "كيف تعمل الخدمة",
      steps: [
        "احجز اجتماعاً تعريفياً مجانياً لمدة ٣٠ دقيقة لنناقش وضعك وأهدافك.",
        "نتفق على النطاق والسعة والخطة الشهرية المناسبة.",
        "تستلم عرضاً مكتوباً يتضمن النطاق والجدول الزمني والسعر.",
        "بعد الموافقة والدفعة الأولى يبدأ التجهيز.",
        "أبدأ تقديم القيادة التقنية مع تحديثات ونقاط مراجعة دورية.",
      ],
    },
    faq: {
      heading: "أسئلة شائعة",
      items: [
        {
          q: "ما مدى تواصلك خلال الشهر؟",
          a: "التوفر يتوافق مع ساعات خطتك. الخطة الاستشارية جلسات مجدولة، والخطط الأعلى تضيف مراجعات منتظمة واستجابة أسرع. لست متاحاً على مدار الساعة، لكن توقعات الاستجابة المتفق عليها جزء من العرض.",
        },
        {
          q: "كيف نتواصل؟",
          a: "عادة مزيج من مكالمات مرئية مجدولة وقناة دردشة مثل واتساب أو سلاك، مع البريد الإلكتروني للسجلات. نحدد القنوات المناسبة لفريقك أثناء التجهيز.",
        },
        {
          q: "ما المشمول في النطاق؟",
          a: "بالضبط ما نتفق عليه في العرض المكتوب: التوجه التقني والمراجعات وتوجيه المطورين والإشراف ضمن ساعات الخطة الشهرية. أي شيء خارج ذلك يُناقش قبل إضافته.",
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
      serviceName: "Fractional CTO",
      buttonLabel: "Pesan Pertemuan Gratis 30 Menit",
      smallPrint: smallPrint.id,
      afterPayment: {
        heading: "Apa yang terjadi setelah pembayaran",
        steps: afterPaymentSteps.id,
      },
    },
    hero: {
      title: "Fractional CTO",
      subtitle:
        "Anda butuh orang berpengalaman untuk mengambil keputusan teknis, membimbing developer, dan menjaga produk tetap berjalan — tetapi merekrut CTO penuh waktu terlalu mahal atau terlalu dini. Dapatkan kepemimpinan teknis senior dengan kapasitas bulanan yang disepakati.",
    },
    whoFor: {
      heading: "Untuk siapa layanan ini",
      items: [
        "Anda punya produk atau MVP dan tim developer, tetapi belum punya pemimpin teknis senior.",
        "Anda founder yang mengambil keputusan teknis tanpa engineer berpengalaman yang memeriksanya.",
        "Developer Anda mampu, tetapi butuh arahan, ulasan, dan prioritas.",
        "Produk Anda berkembang dan Anda butuh keputusan arsitektur dan teknologi yang matang.",
      ],
    },
    problem: {
      heading: "Masalah yang Anda hadapi",
      items: [
        "Keputusan teknis diambil terlambat, atau oleh siapa pun yang kebetulan memutuskan hari itu.",
        "Bug dan pengerjaan ulang terus berulang karena tidak ada yang memiliki arah teknis.",
        "Anda tidak yakin arsitektur Anda akan bertahan saat produk tumbuh.",
        "Merekrut CTO penuh waktu jauh lebih mahal dari yang bisa dibenarkan tahap Anda.",
      ],
    },
    whatToExpect: {
      heading: "Apa yang bisa Anda harapkan",
      paragraphs: [
        "Anda mendapatkan arahan teknis senior dengan kapasitas bulanan tetap yang kita sepakati bersama. Saya meninjau arsitektur dan pilihan teknologi Anda, membimbing developer, membantu memprioritaskan risiko teknis, dan mengawasi pengiriman agar produk terus berjalan.",
        "Ini adalah kepemimpinan dan pengawasan, bukan pengembangan harian penuh waktu. Dalam batas jam paket Anda, saya bertindak sebagai pengambil keputusan teknis Anda dan mentor senior tim Anda.",
      ],
    },
    responsibilities: {
      heading: "Apa yang saya tangani — dan apa yang tetap menjadi tanggung jawab Anda",
      includedHeading: "Termasuk",
      included: [
        "Keputusan arsitektur dan teknologi",
        "Peta jalan teknis dan prioritas",
        "Ulasan kode dan desain sesuai kapasitas yang disepakati",
        "Pembinaan dan bimbingan untuk developer Anda",
        "Penilaian risiko dan perencanaan mitigasi",
        "Pengawasan pengiriman dan tinjauan kemajuan",
        "Dukungan rekrutmen dan wawancara teknis bila diperlukan",
      ],
      excludedHeading: "Tidak termasuk",
      excluded: [
        "Pengembangan hands-on penuh waktu",
        "Pengelolaan tim Anda sehari-hari",
        "Ketersediaan darurat 24/7",
        "Jaminan hasil yang tidak saya kendalikan",
      ],
    },
    deliverables: {
      heading: "Apa yang Anda terima",
      items: [
        "Arah teknis yang jelas dan catatan keputusan",
        "Rekomendasi arsitektur dan teknologi",
        "Ulasan berkala dengan masukan yang dapat ditindaklanjuti",
        "Daftar risiko teknis berprioritas",
        "Pembaruan kemajuan pada titik tinjauan yang disepakati",
      ],
    },
    plans: {
      heading: "Paket bulanan",
      intro:
        "Harga adalah kisaran anggaran bulanan estimasi berdasarkan ruang lingkup kemitraan. Harga akhir dikonfirmasi setelah pertemuan gratis 30 menit dan penemuan tambahan bila diperlukan.",
      tiers: [
        {
          name: "Advisory",
          involvement: "4–6 jam/bulan",
          price: "$500–$700/bulan",
          description:
            "Bimbingan senior sesekali dan bantuan untuk keputusan penting. Paling cocok bila Anda terutama butuh pendapat berpengalaman di momen-momen penting.",
          features: [
            "Sesi konsultasi terjadwal",
            "Bimbingan keputusan teknis penting",
            "Pertanyaan arsitektur dijawab",
            "Tindak lanjut email antar sesi",
          ],
        },
        {
          name: "Active leadership",
          involvement: "8–12 jam/bulan",
          price: "$900–$1,400/bulan",
          description:
            "Pengawasan rutin atas arsitektur, tim, dan pengiriman. Paling cocok bila Anda ingin arah teknis dan ulasan rutin setiap bulan.",
          features: [
            "Semua fitur Advisory",
            "Ulasan kode dan desain rutin",
            "Peta jalan teknis dan prioritas",
            "Pembinaan dan bimbingan developer",
            "Pelacakan risiko dan titik tinjauan",
          ],
        },
        {
          name: "Extensive leadership",
          involvement: "16–24 jam/bulan",
          price: "$1,800+/bulan",
          description:
            "Kepemimpinan teknis berkelanjutan yang lebih luas dan kepemilikan lebih besar. Paling cocok bila Anda ingin pemimpin teknis yang terlibat mendalam dalam produk.",
          features: [
            "Semua fitur Active leadership",
            "Keterlibatan mendalam dalam arsitektur dan pengiriman",
            "Koordinasi developer yang erat",
            "Dukungan rekrutmen dan wawancara",
            "Dukungan komunikasi pemangku kepentingan",
          ],
        },
      ],
      note: "Ini adalah estimasi, bukan harga tetap. Anda menerima penawaran akhir setelah pertemuan gratis 30 menit dan penemuan tambahan bila diperlukan. Ruang lingkup, jadwal, dan syarat pembayaran diberikan sebelum kita mulai.",
    },
    howItWorks: {
      heading: "Cara kerjanya",
      steps: [
        "Pesan pertemuan gratis 30 menit untuk membahas situasi dan tujuan Anda.",
        "Kita sepakati ruang lingkup, kapasitas, dan paket bulanan yang sesuai.",
        "Anda menerima proposal tertulis berisi ruang lingkup, jadwal, dan harga.",
        "Setelah disetujui dan pembayaran awal, onboarding dimulai.",
        "Saya mulai memberikan kepemimpinan teknis dengan pembaruan dan titik tinjauan rutin.",
      ],
    },
    faq: {
      heading: "Pertanyaan yang sering diajukan",
      items: [
        {
          q: "Seberapa tersedia Anda selama bulan berjalan?",
          a: "Ketersediaan mengikuti jam paket Anda. Advisory adalah sesi terjadwal; paket lebih tinggi menambahkan ulasan rutin dan respons lebih cepat. Saya tidak siaga 24/7, tetapi ekspektasi respons yang disepakati merupakan bagian dari proposal.",
        },
        {
          q: "Bagaimana kita berkomunikasi?",
          a: "Biasanya kombinasi panggilan video terjadwal dan saluran chat seperti WhatsApp atau Slack, plus email untuk arsip. Kita menentukan saluran yang cocok untuk tim Anda saat onboarding.",
        },
        {
          q: "Apa saja yang termasuk dalam ruang lingkup?",
          a: "Tepat apa yang kita sepakati dalam proposal tertulis: arah teknis, ulasan, pembinaan developer, dan pengawasan dalam jam bulanan paket Anda. Apa pun di luar itu dibahas sebelum ditambahkan.",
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
