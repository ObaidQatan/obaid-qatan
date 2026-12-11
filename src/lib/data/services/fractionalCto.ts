import type { L10n, RetainerContent } from "./types";
import { sharedSmallPrint, sharedAfterPayment } from "./sharedCtaCopy";

export const fractionalCtoContent: L10n<RetainerContent> = {
  en: {
    cta: {
      serviceName: "Fractional CTO",
      buttonLabel: "Book a Free 30-Minute Meeting",
      smallPrint: sharedSmallPrint.en,
      afterPayment: sharedAfterPayment.en,
    },
    hero: {
      title: "Fractional CTO",
      subtitle:
        "You need someone experienced to make technical decisions, guide your developers, and keep the product moving, but hiring a full-time CTO is too expensive or too early. Get senior technical leadership at an agreed monthly capacity.",
    },
    whoFor: {
      heading: "Who this is for",
      items: [
        "You have a product or MVP and a development team, but no senior technical leader. If you do not have a team yet, the [Technical Co-founder](/pricing/technical-co-founder) service covers hands-on execution and leadership, and building a team can be scoped as part of the work.",
        "You are a founder making technical decisions without an experienced engineer to check them.",
        "Your developers are capable, but they need direction, review, and priorities.",
        "You are scaling and need architecture and technology decisions made carefully.",
        "You need to run technical interviews and evaluate candidates before hiring.",
        "You want to make sure only genuinely skilled developers get hired.",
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
      heading: "What I take care of, and what stays with you",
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
      buttonLabel: "خلينا ناخذ مكالمة 30 دقيقة مجاناً",
      smallPrint: sharedSmallPrint.ar,
      afterPayment: sharedAfterPayment.ar,
    },
    hero: {
      title: "المدير التقني الجزئي (Fractional CTO)",
      subtitle:
        "تبغى شخص خبير ياخذ القرارات التقنية ويوجه مطوريك ويخلي المنتج يمشي، بس توظيف مدير تقني بدوام كامل مكلف أو مبكر على مرحلتك الحين. تحصل على قيادة تقنية خبيرة بساعات شهرية نتفق عليها.",
    },
    whoFor: {
      heading: "لمن هذه الخدمة",
      items: [
        "عندك منتج أو نسخة تجريبية أولى (MVP) وفريق تطوير، بس ما عندك قائد تقني خبير. وإذا ما عندك فريق تطوير الحين، خدمة [الشريك التقني المؤسس (Technical Co-founder)](/pricing/technical-co-founder) تشيل التنفيذ والقيادة العملية، ونقدر نحدد بناء الفريق داخل الشغل.",
        "أنت مؤسس وتاخذ قرارات تقنية بدون مهندس خبير يراجعها معك.",
        "مطوروك شاطرين، بس يبغى لهم توجيه ومراجعة وأولويات.",
        "منتجك قاعد يكبر وتبغى قرارات بنية النظام والتقنيات تكون مدروسة.",
        "تبغى تسوي مقابلات تقنية وتقيّم المرشحين قبل التوظيف.",
        "تبغى تتأكد إن اللي يتوظفون مطورين شاطرين فعلاً، مو بس يتكلمون عن خبرتهم.",
      ],
    },
    problem: {
      heading: "وش المشكلة اللي تواجهك",
      items: [
        "القرارات التقنية تتأخر، أو ياخذها أي واحد صار موجود هذاك اليوم.",
        "الأخطاء وإعادة الشغل ترجع لأن ما فيه أحد يمسك التوجه التقني.",
        "ما أنت متأكد إن بنية نظامك بتشيل مع كبر المنتج.",
        "توظيف مدير تقني بدوام كامل يكلف أكثر بكثير من اللي تبرره مرحلتك.",
      ],
    },
    whatToExpect: {
      heading: "وش تتوقع",
      paragraphs: [
        "تاخذ توجيه تقني خبير بساعات شهرية ثابتة نتفق عليها مع بعض. أراجع بنية نظامك والتقنيات اللي اخترتها، وأوجه مطوريك، وأساعدك ترتب المخاطر التقنية، وأتابع التسليم عشان المنتج يظل ماشي.",
        "هذي قيادة وإشراف، مو تطوير يدوي يومي بدوام كامل. في حدود ساعات خطتك، أنا اللي أاخذ القرار التقني وأكون المرشد الأكبر لفريقك.",
      ],
    },
    responsibilities: {
      heading: "أنا وش أشيل، ووش يبقى عليك",
      includedHeading: "داخل الشغل",
      included: [
        "قرارات بنية النظام والتقنيات المستخدمة",
        "خطة عمل تقنية واضحة وأولويات",
        "مراجعة الأكواد والتصميم بحدود الساعات المتفق عليها",
        "توجيه وتدريب مطوريك",
        "نوضح المخاطر ونحط خطة لتجنبها",
        "إشراف على التسليم ومراجعة التقدم",
        "دعم التوظيف والمقابلات التقنية لما تحتاجه",
      ],
      excludedHeading: "خارج الشغل",
      excluded: [
        "تطوير يدوي بدوام كامل",
        "إدارة يومية لفريقك",
        "التوفر على مدار الساعة",
        "ضمان نتائج ما أملك السيطرة عليها",
      ],
    },
    deliverables: {
      heading: "وش تستلم؟",
      items: [
        "توجه تقني واضح وسجل بالقرارات",
        "توصيات لبنية النظام والتقنيات المستخدمة",
        "مراجعات كل فترة بملاحظات تقدر تشتغل عليها",
        "قائمة مخاطر تقنية مرتبة حسب الأهمية",
        "تحديثات عن التقدم عند نقاط المراجعة اللي نتفق عليها",
      ],
    },
    plans: {
      heading: "الأسعار",
      intro:
        "الأسعار فئات شهرية تقريبية حسب حجم الشغل. السعر النهائي نثبته بعد مكالمة تعارف مجانية ٣٠ دقيقة وأي دراسة إضافية نحتاجها.",
      tiers: [
        {
          name: "استشاري",
          involvement: "٤–٦ ساعات/شهر",
          price: "$500–$700/شهر",
          description:
            "توجيه خبير بين فترة وفترة ومساعدة في القرارات المهمة. زين لك لما تبغى رأي خبير في اللحظات الحساسة.",
          features: [
            "استشارات مجدولة",
            "توجيه في القرارات التقنية المهمة",
            "نجاوب على أسئلتك عن بنية النظام والتقنيات",
            "متابعة بالإيميل بين الاستشارات",
          ],
        },
        {
          name: "قيادة نشطة",
          involvement: "٨–١٢ ساعة/شهر",
          price: "$900–$1,400/شهر",
          description:
            "إشراف منتظم على بنية النظام والفريق والتسليم. زين لك لما تبغى توجه تقني ثابت ومراجعة كل شهر.",
          features: [
            "كل اللي في الخطة الاستشارية",
            "مراجعة دورية للأكواد والتصميم",
            "خطة عمل تقنية وأولويات",
            "توجيه وتدريب للمطورين",
            "متابعة المخاطر ونقاط مراجعة",
          ],
        },
        {
          name: "قيادة موسعة",
          involvement: "١٦–٢٤ ساعة/شهر",
          price: "$1,800+/شهر",
          description:
            "قيادة تقنية مستمرة أوسع ومسؤولية أكبر. زين لك لما تبغى قائد تقني متعمق ومشارك بقوة في منتجك.",
          features: [
            "كل اللي في خطة القيادة النشطة",
            "مشاركة عميقة في بنية النظام والتسليم",
            "تنسيق وثيق مع المطورين",
            "دعم التوظيف والمقابلات",
            "أساعدك في التواصل مع أصحاب المصلحة",
          ],
        },
      ],
      note: "هذي تقديرات، مو أسعار ثابتة. تستلم السعر النهائي بعد مكالمة تعارف مجانية ٣٠ دقيقة وأي دراسة إضافية. نشاركك حجم الشغل والمدة وشروط الدفع قبل ما نبدأ.",
    },
    howItWorks: {
      heading: "كيف نشتغل؟",
      steps: [
        "خلينا ناخذ مكالمة 30 دقيقة مجاناً ونتكلم عن وضعك وأهدافك.",
        "نتفق على حجم الشغل والساعات والخطة الشهرية اللي تناسبك.",
        "تستلم عرض مكتوب فيه حجم الشغل والمدة والسعر.",
        "زين توافق وتدفع الدفعة الأولى، نبدأ التجهيز.",
        "أبدأ القيادة التقنية مع تحديثات ونقاط مراجعة كل فترة.",
      ],
    },
    faq: {
      heading: "الأسئلة الشائعة",
      items: [
        {
          q: "كم تكون متواصل خلال الشهر؟",
          a: "التواصل حسب ساعات خطتك. الخطة الاستشارية استشارات مجدولة، والخطط الأعلى تضيف مراجعات منتظمة ورد أسرع. ما أكون متواجد ٢٤/٧، بس توقعات الرد المتفق عليها مكتوبة في العرض.",
        },
        {
          q: "كيف نتواصل؟",
          a: "غالباً مزيج بين مكالمات مرئية مجدولة وقناة دردشة مثل واتساب أو سلاك، والبريد للسجلات. نحدد القنوات اللي تناسب فريقك وقت التجهيز.",
        },
        {
          q: "وش المشمول في الشغل؟",
          a: "بالضبط اللي نتفق عليه في العرض المكتوب: التوجه التقني والمراجعات وتوجيه المطورين والإشراف في حدود ساعات الخطة الشهرية. أي شي خارج كذا نتكلم فيه قبل ما نضيفه.",
        },
        {
          q: "كيف يصير الدفع؟",
          a: "الاشتراك الشهري يُدفع حسب الشروط اللي نتفق عليها، غالباً بداية كل شهر. تشوف حجم الشغل والمدة وشروط الدفع في العرض قبل ما تلتزم.",
        },
        {
          q: "أقدر أغير الخطة أو أوقف التعاون؟",
          a: "أي نعم. الاشتراك شهري. إذا تغيرت احتياجاتك، نعدل الخطة أو ننهي التعاون نهاية شهر الفوترة، حسب شروط العرض.",
        },
      ],
    },
  },

  id: {
    cta: {
      serviceName: "Fractional CTO",
      buttonLabel: "Pesan Pertemuan Gratis 30 Menit",
      smallPrint: sharedSmallPrint.id,
      afterPayment: sharedAfterPayment.id,
    },
    hero: {
      title: "Fractional CTO",
      subtitle:
        "Anda butuh orang berpengalaman untuk mengambil keputusan teknis, membimbing developer, dan menjaga produk tetap berjalan, tetapi merekrut CTO penuh waktu terlalu mahal atau terlalu dini. Dapatkan kepemimpinan teknis senior dengan kapasitas bulanan yang disepakati.",
    },
    whoFor: {
      heading: "Untuk siapa layanan ini",
      items: [
        "Anda punya produk atau MVP dan tim developer, tetapi belum punya pemimpin teknis senior. Jika Anda belum punya tim, layanan [Technical Co-founder](/pricing/technical-co-founder) mencakup eksekusi dan kepemimpinan langsung, dan pembangunan tim dapat dijadikan bagian dari lingkup kerja.",
        "Anda founder yang mengambil keputusan teknis tanpa engineer berpengalaman yang memeriksanya.",
        "Developer Anda mampu, tetapi butuh arahan, ulasan, dan prioritas.",
        "Produk Anda berkembang dan Anda butuh keputusan arsitektur dan teknologi yang matang.",
        "Anda perlu melakukan wawancara teknis dan mengevaluasi kandidat sebelum merekrut.",
        "Anda ingin memastikan hanya developer yang benar-benar terampil yang direkrut.",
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
      heading: "Apa yang saya tangani, dan apa yang tetap menjadi tanggung jawab Anda",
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
