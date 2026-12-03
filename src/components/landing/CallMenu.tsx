import type { ReactNode } from "react";
import { Phone } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { PHONE_BY, PHONE_PL, useLocale } from "@/i18n/locale";

/** Кнопка «Позвонить» с выбором офиса: Минск или Варшава. */
export function CallMenu({
  children,
  side = "top",
  align = "start",
}: {
  children: ReactNode;
  side?: "top" | "bottom" | "left" | "right";
  align?: "start" | "center" | "end";
}) {
  const { m } = useLocale();
  const phones = [
    { ...PHONE_BY, city: m.contacts.minsk },
    { ...PHONE_PL, city: m.contacts.warsaw },
  ];
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>{children}</DropdownMenuTrigger>
      <DropdownMenuContent
        side={side}
        align={align}
        sideOffset={8}
        className="min-w-64 rounded-xl border-border bg-surface p-1.5 shadow-lift"
      >
        {phones.map((phone) => (
          <DropdownMenuItem key={phone.href} asChild className="cursor-pointer rounded-lg p-3">
            <a href={phone.href} className="flex items-center gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-full border border-primary/40 bg-primary/15 text-primary">
                <Phone className="size-4" aria-hidden />
              </span>
              <span className="flex flex-col">
                <span className="font-display text-sm font-bold text-foreground">{phone.city}</span>
                <span className="text-sm text-muted-foreground">{phone.display}</span>
              </span>
            </a>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
