export const WHATSAPP_NUMBER = "917899359479";
export const CONTACT_EMAIL = "ogaten27@gmail.com";

type Locale = "en" | "ar" | "id";

function meetingMessage(serviceName: string, locale: Locale): string {
  switch (locale) {
    case "ar":
      return `مرحباً! أرغب في حجز اجتماع تعارفي مجاني لمدة ٣٠ دقيقة لمناقشة خدمة ${serviceName}.`;
    case "id":
      return `Halo! Saya ingin memesan sesi perkenalan gratis 30 menit untuk membahas layanan ${serviceName}.`;
    default:
      return `Hello! I'd like to book a free 30-minute introductory meeting to discuss the ${serviceName} service.`;
  }
}

export function whatsappMeetingLink(serviceName: string, locale: Locale): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    meetingMessage(serviceName, locale),
  )}`;
}

function generalMeetingMessage(locale: Locale): string {
  switch (locale) {
    case "ar":
      return "مرحباً! أرغب في حجز اجتماع تعارفي مجاني لمدة ٣٠ دقيقة لمناقشة خدماتك.";
    case "id":
      return "Halo! Saya ingin memesan sesi perkenalan gratis 30 menit untuk membahas layanan Anda.";
    default:
      return "Hello! I'd like to book a free 30-minute introductory meeting to discuss your services.";
  }
}

export function whatsappGeneralMeetingLink(locale: Locale): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    generalMeetingMessage(locale),
  )}`;
}
