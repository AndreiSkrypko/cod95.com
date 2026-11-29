import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { BookButton } from "@/components/landing/BookingDialog";
import { Badge } from "@/components/ui/badge";
import type { LandingService } from "@/content/landing";
import { SERVICES } from "@/content/landing";
import { localizedDetail } from "@/i18n/details-copy";
import { metaTitle } from "@/i18n/brand";
import { useDocumentMeta } from "@/i18n/document";
import { useLocale } from "@/i18n/locale";
import { PAGES } from "@/i18n/pages-copy";
import { localizedTags } from "@/i18n/tags";
import { getServiceVisual } from "@/content/serviceVisuals";
import { Reveal } from "@/components/landing/Reveal";
import { PageHero } from "./PageHero";

export function ServiceDetailPage({ service }: { service: LandingService }) {
  const { locale, m } = useLocale();
  const copy = PAGES[locale].service;
  const text = m.services[service.id];
  useDocumentMeta(metaTitle(text.title), text.text);
  const detail = localizedDetail(locale, service.id);
  const related = SERVICES.filter((s) => s.id !== service.id).slice(0, 4);
  const visual = getServiceVisual(service.id);

  return (
    <>
      <PageHero
        eyebrow={copy.eyebrow}
        title={
          <>
            {text.title}
            {service.isNew && (
              <Badge variant="new" className="ml-3 align-middle">
                {m.header.badgeNew}
              </Badge>
            )}
          </>
        }
        lead={detail.lead}
        image={visual.src}
        imageAlt={visual.alt}
        ctaTo="/zapis"
        ctaLabel={copy.cta}
        service={service.id}
        facts={localizedTags(locale, service.id)}
      />

      <section className="section-y border-t border-border">
        <div className="container-page grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-8">
            {detail.sections.map((sec, i) => (
              <Reveal key={sec.title} delay={i * 60} className={i === 0 ? "" : "mt-12"}>
                <p className="font-serif text-lg italic text-primary/90">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h2 className="mt-2 text-2xl font-bold text-foreground md:text-3xl">{sec.title}</h2>
                {sec.paragraphs.map((p) => (
                  <p key={p.slice(0, 40)} className="mt-4 text-lg text-muted-foreground">
                    {p}
                  </p>
                ))}
              </Reveal>
            ))}

            {detail.steps && (
              <Reveal className="mt-14">
                <h2 className="text-2xl font-bold text-foreground md:text-3xl">{copy.how}</h2>
                <ol className="relative mt-8 space-y-8 before:absolute before:bottom-4 before:left-[1.15rem] before:top-4 before:w-px before:bg-gradient-to-b before:from-primary/60 before:via-border before:to-transparent">
                  {detail.steps.map((step, i) => (
                    <li key={step.title} className="relative flex gap-5">
                      <span className="relative z-[1] grid size-10 shrink-0 place-items-center rounded-full bg-primary font-display text-sm font-extrabold text-primary-foreground shadow-[0_0_0_5px_var(--background)]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div className="surface-card flex-1 p-5 md:p-6">
                        <span className="font-display font-bold text-foreground">{step.title}</span>
                        <p className="mt-1.5 text-muted-foreground">{step.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </Reveal>
            )}

            {detail.checklist && (
              <Reveal className="mt-14">
                <div className="rounded-xl border border-primary/30 bg-primary/[0.07] p-6 md:p-8">
                  <h2 className="text-2xl font-bold text-foreground">{copy.docs}</h2>
                  <ul className="mt-6 grid gap-x-8 gap-y-4 md:grid-cols-2">
                    {detail.checklist.map((item) => (
                      <li key={item} className="flex gap-3 text-foreground/90">
                        <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-primary/20">
                          <Check className="size-4 text-primary" aria-hidden="true" />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )}
          </div>

          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Reveal className="surface-card p-6 md:p-8">
                <p className="font-display text-lg font-bold text-foreground">{copy.consult}</p>
                <p className="mt-2 text-sm text-muted-foreground">{copy.consultLead}</p>
                <BookButton service={service.id} variant="hero" size="lg" className="mt-6 w-full">
                  {copy.request}
                  <ArrowRight aria-hidden="true" />
                </BookButton>
                <Link
                  to="/uslugi"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary"
                >
                  <ArrowLeft className="size-4" aria-hidden="true" />
                  {copy.all}
                </Link>
              </Reveal>

              <Reveal delay={100} className="mt-6">
                <p className="eyebrow text-ink-soft">{copy.other}</p>
                <ul className="mt-3 space-y-2">
                  {related.map((s) => (
                    <li key={s.id}>
                      <Link
                        to="/uslugi/$serviceId"
                        params={{ serviceId: s.id }}
                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {m.services[s.id].title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-t border-border bg-primary/[0.06]">
        <div className="container-page flex flex-col items-center gap-6 py-14 text-center md:py-16">
          <h2 className="max-w-2xl font-display text-2xl font-extrabold text-foreground md:text-3xl">
            {copy.bandTitle}
          </h2>
          <p className="max-w-xl text-muted-foreground">{copy.bandLead}</p>
          <BookButton service={service.id} variant="hero" size="xl">
            {copy.bandCta}
            <ArrowRight aria-hidden="true" />
          </BookButton>
        </div>
      </section>
    </>
  );
}
