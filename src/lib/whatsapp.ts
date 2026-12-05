import { PHONE_BY } from "@/i18n/locale";

/** Belarus office WhatsApp; override in deploy via VITE_WHATSAPP_NUMBER (digits only). */
export function whatsAppNumberDigits(): string {
  const fromEnv = import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined;
  const raw = fromEnv?.trim() || PHONE_BY.href.replace("tel:", "");
  return raw.replace(/\D/g, "");
}

export function buildWhatsAppUrl(text: string): string {
  return `https://wa.me/${whatsAppNumberDigits()}?text=${encodeURIComponent(text)}`;
}

export function defaultWhatsAppGreeting(siteLabel = "cod95.com"): string {
  return `Здравствуйте! Вопрос с сайта ${siteLabel}.`;
}