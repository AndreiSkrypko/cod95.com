import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { PageHero } from "@/components/pages/PageHero";
import infoHeroCard from "@/assets/info-hero-card.webp";
import infoHeroCardLit from "@/assets/info-hero-card-lit.webp";
import { useDocumentMeta } from "@/i18n/document";
import { useLocale } from "@/i18n/locale";
import { PAGES } from "@/i18n/pages-copy";
import infoDetailDocuments from "@/assets/baza/info-detail-documents.webp";
import { BookButton } from "@/components/landing/BookingDialog";
import { CourseAdvisor } from "@/components/landing/CourseAdvisor";
import { Reveal } from "@/components/landing/Reveal";
import { FaqList } from "@/components/landing/FaqList";
import { ArrowRight } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { pageHead } from "@/lib/seo";
import { faqPageSchema } from "@/lib/schema";

const metaRu = PAGES.ru.meta;

export const Route = createFileRoute("/informaciya")({
  head: () =>
    pageHead({
      title: metaRu.infoTitle,
      description:
        "Что такое КОД 95 для водителей из Беларуси: короткий и длинный курс в Польше, документы, консультация в Минске — ответы BAZA.",
      path: "/informaciya",
      audience: "by",
    }),
  component: InfoRoute,
});

function InfoRoute() {
  return (
    <SiteLayout>
      <InfoPage />
    </SiteLayout>
  );
}

function InfoPage() {
  const { locale } = useLocale();
  const copy = PAGES[locale];
  const info = copy.info;
  useDocumentMeta(copy.meta.infoTitle, copy.meta.infoDescription, {
    path: "/informaciya",
    audience: "by",
  });
  const faq = copy.faq.map((item) => ({ q: item.q, a: item.a }));
  return (
    <>
      <JsonLd data={faqPageSchema(faq)} />
      <PageHero
        eyebrow={info.eyebrow}
        title={
          <>
            {info.titleBefore} <span className="text-primary-glow">{info.titleAccent}</span>{" "}
            {info.titleAfter}
          </>
        }
        lead={info.lead}
        image={infoHeroCard}
        imageAlt={info.imageAlt}
        imagePosition="68% center"
        litImage={infoHeroCardLit}
        litEffect="scan"
      />
      <section className="section-y relative overflow-hidden border-t border-border">
        <img
          loading="lazy"
          decoding="async"
          src={infoDetailDocuments}
          alt={info.imageAlt}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[72%_center] opacity-70"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-background via-background/70 to-transparent lg:via-background/45"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,var(--background)_0%,transparent_10%,transparent_90%,var(--background)_100%)]"
        />
        <div className="container-page relative">
          <Reveal>
            <div className="max-w-xl">
              <h2 className="font-display text-3xl font-extrabold text-foreground">
                {info.explainerTitle}
              </h2>
              {info.paragraphs.map((p) => (
                <p key={p.slice(0, 48)} className="mt-5 text-lg text-muted-foreground">
                  {p}
                </p>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
      <CourseAdvisor />
      <section className="section-y border-t border-border bg-background-deep">
        <div className="container-page grid gap-12 xl:grid-cols-12 xl:gap-10">
          <div className="xl:col-span-5">
            <div className="xl:sticky xl:top-32">
              <Reveal>
                <p className="eyebrow eyebrow-rule">{info.faqEyebrow}</p>
                <h2 className="type-section-title mt-4">{info.faqTitle}</h2>
                <p className="mt-4 max-w-md text-muted-foreground">{info.faqLead}</p>
              </Reveal>
              <Reveal delay={120}>
                <div className="mt-8">
                  <BookButton variant="hero" size="xl">
                    {info.ask}
                    <ArrowRight aria-hidden="true" />
                  </BookButton>
                </div>
              </Reveal>
            </div>
          </div>
          <Reveal className="xl:col-span-7">
            <FaqList />
          </Reveal>
        </div>
      </section>
    </>
  );
}
