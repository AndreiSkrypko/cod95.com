import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import svcCardLt from "@/assets/svc2-lt.webp";
import svcCardPl from "@/assets/svc2-pl.webp";
import { BookButton } from "@/components/landing/BookingDialog";
import { Reveal } from "@/components/landing/Reveal";
import { Button } from "@/components/ui/button";
import { ProgramGridCard } from "@/components/pages/ServicesCatalogPage";
import { useDocumentMeta } from "@/i18n/document";
import { HOME } from "@/i18n/home-copy";
import { useLocale } from "@/i18n/locale";
import { type ServiceHubId, SERVICE_HUBS, getHubPrograms } from "@/i18n/service-hubs";
import { JsonLd } from "@/components/seo/JsonLd";
import { webPageSchema } from "@/lib/schema";
import { PageHero } from "./PageHero";

const HUB_IMAGES: Record<ServiceHubId, string> = {
  "polska-kod-95": svcCardPl,
  "litva-kod-95": svcCardLt,
};

export function ServiceHubPage({ hubId }: { hubId: ServiceHubId }) {
  const { locale } = useLocale();
  const hub = SERVICE_HUBS[locale][hubId];
  const homeOffers = HOME[locale].offers;
  const programs = getHubPrograms(locale, hubId);

  useDocumentMeta(hub.metaTitle, hub.metaDescription, {
    path: `/uslugi/${hubId}`,
    audience: "by",
  });

  const hubPath = `/uslugi/${hubId}`;

  return (
    <>
      <JsonLd
        data={webPageSchema({
          title: hub.metaTitle,
          description: hub.metaDescription,
          path: hubPath,
        })}
      />
      <PageHero
        eyebrow={hub.eyebrow}
        title={hub.title}
        leadParagraphs={hub.lead}
        image={HUB_IMAGES[hubId]}
        imageAlt={hub.imageAlt}
        imagePosition="right center"
        ctaTo="/zapis"
      />

      <section className="section-y border-t border-border bg-background">
        <div className="container-page">
          <Reveal>
            <h2 className="type-section-title max-w-3xl">{hub.programsTitle}</h2>
            <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {programs.map((item) => (
                <li key={item.title} className="group">
                  {item.action.kind === "service" ? (
                    <Link
                      to="/uslugi/$serviceId"
                      params={{ serviceId: item.action.serviceId }}
                      className="block h-full rounded-md transition-colors hover:bg-secondary/30"
                    >
                      <ProgramGridCard item={item} wholeCardLink />
                    </Link>
                  ) : (
                    <ProgramGridCard item={item} />
                  )}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={80} className="mt-12 rounded-xl border border-border bg-card p-6 md:p-8">
            <h3 className="font-display text-xl font-extrabold text-foreground md:text-2xl">
              {hub.pickerTitle}
            </h3>
            <p className="mt-3 max-w-2xl text-muted-foreground">{hub.pickerText}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              {hub.country === "pl" ? (
                <Button asChild variant="hero" size="lg">
                  <Link to="/informaciya" hash="kurs">
                    {hub.pickerCta}
                  </Link>
                </Button>
              ) : (
                <BookButton variant="hero" size="lg" service="consultations">
                  {hub.pickerCta}
                </BookButton>
              )}
              <Link
                to="/uslugi"
                className="inline-flex items-center gap-1.5 font-display text-sm font-bold text-primary"
              >
                {homeOffers.all}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}