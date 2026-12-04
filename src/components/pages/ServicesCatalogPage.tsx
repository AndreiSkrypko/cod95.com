import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { BookButton } from "@/components/landing/BookingDialog";
import { Reveal } from "@/components/landing/Reveal";
import { getServiceVisual, PAGE_VISUALS } from "@/content/serviceVisuals";
import { useDocumentMeta } from "@/i18n/document";
import { useLocale } from "@/i18n/locale";
import { PAGES } from "@/i18n/pages-copy";
import type { CatalogCategory, CatalogItem } from "@/i18n/services-catalog";
import { SERVICES_CATALOG } from "@/i18n/services-catalog";
import uslugiHeroNight from "@/assets/baza/uslugi-hero-night.webp";
import { CountryFlag } from "@/components/CountryFlag";
import { PageHero } from "./PageHero";

function isProgramGrid(category: CatalogCategory) {
  return category.items.length === 4 && category.items.every((item) => item.body.length === 1);
}

function CatalogCta({ item, compact }: { item: CatalogItem; compact?: boolean }) {
  const className = compact
    ? "mt-3 inline-flex items-center gap-1 text-xs font-bold text-primary"
    : "inline-flex items-center gap-1.5 font-display text-sm font-bold text-primary transition hover:gap-2";

  if (item.action.kind === "book") {
    return (
      <BookButton variant="link" className={className}>
        {item.cta}
        <ArrowRight className="size-3.5" aria-hidden />
      </BookButton>
    );
  }
  return (
    <Link
      to="/uslugi/$serviceId"
      params={{ serviceId: item.action.serviceId }}
      className={className}
    >
      {item.cta}
      <ArrowRight className="size-3.5" aria-hidden />
    </Link>
  );
}

const compactCtaClass = "mt-3 inline-flex items-center gap-1 text-xs font-bold text-primary";

export function ProgramGridCard({ item, wholeCardLink }: { item: CatalogItem; wholeCardLink?: boolean }) {
  const visual = item.action.kind === "service" ? getServiceVisual(item.action.serviceId) : null;
  return (
    <article className="relative flex h-full flex-col overflow-hidden rounded-md border border-border bg-card px-4 py-4 shadow-sm sm:px-5">
      {visual && (
        <img
          src={visual.src}
          alt=""
          aria-hidden
          loading="lazy"
          className="pointer-events-none absolute inset-y-0 right-0 h-full w-[62%] object-cover opacity-45 [mask-image:linear-gradient(to_right,transparent,black_78%)]"
        />
      )}
      <p className="relative flex items-start justify-between gap-2 text-[0.6875rem] font-semibold uppercase tracking-wide text-primary">
        <span>{item.subtitle}</span>
        <CountryFlag
          country={item.country}
          className={item.country === "lt-pl" ? "[&>span]:h-4 [&>span]:w-6" : "h-4 w-6"}
        />
      </p>
      <h3 className="relative mt-1.5 font-display text-base font-extrabold leading-snug text-foreground">
        {item.title}
      </h3>
      <p className="relative mt-2 flex-1 text-sm leading-relaxed text-muted-foreground line-clamp-2">
        {item.short}
      </p>
      {wholeCardLink ? (
        <span className={`relative ${compactCtaClass}`}>
          {item.cta}
          <ArrowRight className="size-3.5" aria-hidden />
        </span>
      ) : (
        <CatalogCta item={item} compact />
      )}
    </article>
  );
}

function CatalogServiceList({ items }: { items: CatalogItem[] }) {
  return (
    <ul className="mt-8 border-y border-border">
      {items.map((item, i) => (
        <li key={item.title} className="border-b border-border last:border-b-0">
          <Reveal delay={i * 45}>
            <div className="grid gap-5 py-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-start md:gap-10 md:py-10 lg:gap-14">
              <div className="min-w-0 max-w-3xl">
                <p className="flex items-center gap-2 text-[0.6875rem] font-semibold uppercase tracking-wide text-primary">
                  <span>{item.subtitle}</span>
                  <CountryFlag country={item.country} />
                </p>
                <h3 className="mt-2 font-display text-xl font-extrabold leading-snug text-foreground md:text-2xl">
                  {item.title}
                </h3>
                <div className="type-prose mt-4 space-y-3">
                  {item.body.map((p) => (
                    <p key={p.slice(0, 40)}>{p}</p>
                  ))}
                </div>
              </div>
              <div className="flex shrink-0 flex-col gap-4 md:pt-1 md:text-right">
                {item.action.kind === "service" && (
                  <img
                    src={getServiceVisual(item.action.serviceId).src}
                    alt=""
                    aria-hidden
                    loading="lazy"
                    className="hidden aspect-[16/10] w-56 rounded-md border border-border object-cover md:block"
                  />
                )}
                <CatalogCta item={item} />
              </div>
            </div>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}

export function ServicesCatalogPage() {
  const { locale } = useLocale();
  const copy = PAGES[locale];
  const catalog = SERVICES_CATALOG[locale];
  useDocumentMeta(copy.meta.servicesTitle, copy.meta.servicesDescription, {
    path: "/uslugi",
    audience: "by",
  });

  return (
    <>
      <PageHero
        eyebrow={catalog.eyebrow}
        title={catalog.title}
        leadParagraphs={catalog.intro}
        image={uslugiHeroNight}
        imageAlt="Учебные тягачи на ночной площадке учебного центра BAZA"
        ctaTo="/zapis"
      />

      <section className="section-y border-t border-border bg-background">
        <div className="container-page space-y-14 md:space-y-20">
          {catalog.categories.map((category, ci) => (
            <Reveal key={category.title} delay={ci * 50}>
              <h2 className="type-section-title max-w-3xl">{category.title}</h2>
              {isProgramGrid(category) ? (
                <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
                  {category.items.map((item) => (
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
              ) : (
                <CatalogServiceList items={category.items} />
              )}
            </Reveal>
          ))}
        </div>
      </section>

      <section
        className="border-t border-border bg-paper py-12 md:py-16"
        aria-labelledby="services-legal-title"
      >
        <div className="container-page max-w-3xl">
          <Reveal>
            <p id="services-legal-title" className="eyebrow eyebrow-rule">
              {catalog.legalTitle}
            </p>
            <ul className="mt-6 space-y-5 border-l-2 border-primary/35 pl-5 md:pl-6">
              {catalog.legal.map((p) => (
                <li key={p.slice(0, 48)} className="type-lead text-foreground/80">
                  {p}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
    </>
  );
}
