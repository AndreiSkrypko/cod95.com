import type { ReactNode } from "react";
import { BookingProvider } from "@/components/landing/BookingDialog";
import { LocaleProvider } from "@/i18n/locale";
import { FloatDock } from "@/components/landing/StarBlocks";
import { SiteFooter } from "@/components/landing/SiteFooter";
import { SiteHeader } from "@/components/landing/SiteHeader";
import { useSpotlight } from "@/components/landing/useSpotlight";
import { GlobalSiteSchema } from "@/components/seo/GlobalSiteSchema";
import { CookieConsent } from "@/components/layout/CookieConsent";
import { SiteAnalytics } from "@/components/layout/SiteAnalytics";

export function SiteLayout({ children }: { children: ReactNode }) {
  useSpotlight();
  return (
    <LocaleProvider>
      <GlobalSiteSchema />
      <BookingProvider>
        <SiteAnalytics />
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <FloatDock />
        <CookieConsent />
      </BookingProvider>
    </LocaleProvider>
  );
}
