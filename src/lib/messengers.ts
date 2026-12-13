import type { LucideIcon } from "lucide-react";
import { MessageCircle, Phone, Send } from "lucide-react";
import type { PagesCopy } from "@/i18n/pages-copy";
import { buildWhatsAppUrl, defaultWhatsAppGreeting, whatsAppNumberDigits } from "@/lib/whatsapp";

export type MessengerId = "whatsapp" | "telegram" | "viber";

export type MessengerChannel = {
  id: MessengerId;
  label: string;
  href: string;
  icon: LucideIcon;
};

function telegramHref(): string {
  const user = (import.meta.env.VITE_TELEGRAM_USERNAME as string | undefined)?.trim().replace(/^@/, "");
  if (user) return `https://t.me/${user}`;
  return `https://t.me/+${whatsAppNumberDigits()}`;
}

function viberHref(): string {
  const digits = whatsAppNumberDigits();
  return `viber://chat?number=%2B${digits}`;
}

/** Каналы быстрой связи (номер Минска, как на taxocard: WA / TG / Viber). */
export function getMessengerChannels(copy: PagesCopy["contactsPage"]): MessengerChannel[] {
  const greeting = buildWhatsAppUrl(defaultWhatsAppGreeting());
  return [
    { id: "whatsapp", label: copy.whatsapp, href: greeting, icon: MessageCircle },
    { id: "telegram", label: copy.telegram, href: telegramHref(), icon: Send },
    { id: "viber", label: copy.viber, href: viberHref(), icon: Phone },
  ];
}