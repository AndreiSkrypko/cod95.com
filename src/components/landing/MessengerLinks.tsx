import type { ReactNode } from "react";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { PAGES } from "@/i18n/pages-copy";
import { useLocale } from "@/i18n/locale";
import { trackEvent } from "@/lib/analytics";
import {
  getMessengerChannels,
  type MessengerChannel,
  type MessengerId,
} from "@/lib/messengers";
import { cn } from "@/lib/utils";

const MESSENGER_BRAND: Record<MessengerId, string> = {
  whatsapp: "WhatsApp",
  telegram: "Telegram",
  viber: "Viber",
};

function openChannel(channel: MessengerChannel, source: string) {
  trackEvent("messenger_click", { channel: channel.id, source });
}

type RowProps = {
  channels: MessengerChannel[];
  source: string;
  variant?: "hero" | "default";
  className?: string;
};

export function MessengerButtonRow({
  channels,
  source,
  variant = "default",
  className,
}: RowProps) {
  const hero = variant === "hero";
  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {channels.map((channel) => {
        const Icon = channel.icon;
        return (
          <Button
            key={channel.id}
            asChild
            variant={hero ? "subtle" : "subtle"}
            size={hero ? "lg" : "lg"}
            className={cn(
              "h-11 px-4",
              hero && "border-white/20 bg-white/[0.06] text-hero-foreground hover:bg-white/10",
            )}
          >
            <a
              href={channel.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={channel.label}
              onClick={() => openChannel(channel, source)}
            >
              <Icon className="size-4" aria-hidden />
              {MESSENGER_BRAND[channel.id]}
            </a>
          </Button>
        );
      })}
    </div>
  );
}

/** Быстрые кнопки мессенджеров на первом экране главной. */
export function HeroMessengers() {
  const { locale, m } = useLocale();
  const copy = PAGES[locale].contactsPage;
  const channels = getMessengerChannels(copy);
  return (
    <div className="mt-5 max-sm:w-full">
      <p className="hero-copy font-display text-xs font-bold uppercase tracking-[0.14em] text-hero-muted">
        {m.hero.messengersLead}
      </p>
      <MessengerButtonRow channels={channels} source="hero" variant="hero" className="mt-2.5" />
    </div>
  );
}

export function MessengerMenu({
  children,
  side = "top",
  align = "end",
  source = "dock",
}: {
  children: ReactNode;
  side?: "top" | "bottom" | "left" | "right";
  align?: "start" | "center" | "end";
  source?: string;
}) {
  const { locale } = useLocale();
  const copy = PAGES[locale].contactsPage;
  const channels = getMessengerChannels(copy);

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>{children}</DropdownMenuTrigger>
      <DropdownMenuContent
        side={side}
        align={align}
        sideOffset={8}
        className="min-w-64 rounded-xl border-border bg-surface p-1.5 shadow-lift"
      >
        {channels.map((channel) => {
          const Icon = channel.icon;
          return (
            <DropdownMenuItem key={channel.id} asChild className="cursor-pointer rounded-lg p-3">
              <a
                href={channel.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3"
                onClick={() => openChannel(channel, source)}
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-full border border-primary/40 bg-primary/15 text-primary">
                  <Icon className="size-4" aria-hidden />
                </span>
                <span className="font-display text-sm font-bold text-foreground">{channel.label}</span>
              </a>
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/** Кнопки для страницы контактов и блока на главной. */
export function ContactMessengerButtons() {
  const { locale } = useLocale();
  const copy = PAGES[locale].contactsPage;
  const channels = getMessengerChannels(copy);

  return (
    <>
      {channels.map((channel) => {
        const Icon = channel.icon;
        return (
          <Button key={channel.id} asChild variant="subtle" size="lg" className="h-12 px-6">
            <a
              href={channel.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={channel.label}
              onClick={() => openChannel(channel, "contacts")}
            >
              <Icon aria-hidden />
              {MESSENGER_BRAND[channel.id]}
            </a>
          </Button>
        );
      })}
    </>
  );
}

export function MessengerDockTrigger({ ariaLabel }: { ariaLabel: string }) {
  return (
    <button
      type="button"
      className="grid size-14 place-items-center rounded-md border border-border bg-surface text-foreground shadow-card"
      aria-label={ariaLabel}
    >
      <MessageCircle className="size-6" aria-hidden />
    </button>
  );
}