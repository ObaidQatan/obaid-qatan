type Locale = "en" | "ar" | "id";

export const sharedSmallPrint: Record<"en" | "ar" | "id", string> = {
  en: "In this meeting, we'll discuss your goals, current situation, key requirements, and whether the service is a good fit. You'll then receive a proposed scope, estimated timeline, and final price. If you decide to proceed, work begins after the proposal is approved, the agreement is confirmed, and the required initial payment is received.",
  ar: "في هذي المكالمة نتكلم عن أهدافك، وضعك الحين، اللي تحتاجه بالضبط، وهل الخدمة تناسبك ولا لا. بعدها توصلك الخطة المقترحة، والمدة التقريبية، والسعر النهائي. إذا عجبك الوضع وقررت تكمل، نبدأ الشغل بعد ما توافق على العرض ونأكد الاتفاق ونوصل الدفعة الأولى.",
  id: "Dalam pertemuan ini, kami akan membahas tujuan Anda, situasi saat ini, persyaratan utama, dan apakah layanan ini cocok untuk Anda. Setelah itu Anda akan menerima ruang lingkup yang diusulkan, perkiraan jadwal, dan harga akhir. Jika Anda memutuskan untuk melanjutkan, pekerjaan dimulai setelah proposal disetujui, perjanjian dikonfirmasi, dan pembayaran awal yang disepakati diterima.",
};

const afterPaymentSteps: Record<"en" | "ar" | "id", string[]> = {
  en: [
    "You approve the written proposal and scope.",
    "You complete the agreed initial payment.",
    "The engagement is confirmed and onboarding begins.",
    "Access, materials, requirements, and communication channels are arranged as needed.",
    "Work starts according to the agreed plan, with progress updates and review points.",
  ],
  ar: [
    "توافق على العرض المكتوب وحجم الشغل.",
    "تسدد الدفعة الأولى المتفق عليها.",
    "نأكد التعاون ونبدأ التجهيز.",
    "نرتب الصلاحيات والمواد واللي تحتاجه وقنوات التواصل بيننا.",
    "نبدأ الشغل حسب الخطة المتفق عليها، ونعطيك تحديثات كل فترة ونقف معك عند كل مرحلة.",
  ],
  id: [
    "Anda menyetujui proposal tertulis dan ruang lingkupnya.",
    "Anda menyelesaikan pembayaran awal yang disepakati.",
    "Kemitraan dikonfirmasi dan onboarding dimulai.",
    "Akses, materi, persyaratan, dan saluran komunikasi diatur sesuai kebutuhan.",
    "Pekerjaan dimulai sesuai rencana yang disepakati, dengan pembaruan kemajuan dan titik tinjauan.",
  ],
};

export const sharedAfterPayment: Record<
  Locale,
  { heading: string; steps: string[] }
> = {
  en: { heading: "What happens after payment", steps: afterPaymentSteps.en },
  ar: { heading: "وش يصير بعد الدفع؟", steps: afterPaymentSteps.ar },
  id: {
    heading: "Apa yang terjadi setelah pembayaran",
    steps: afterPaymentSteps.id,
  },
};
