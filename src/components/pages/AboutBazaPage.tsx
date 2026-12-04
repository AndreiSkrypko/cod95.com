import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { ABOUT_PHOTOS } from "@/assets/baza/about-photos";
import aboutHeroGlobe from "@/assets/about-hero-globe.webp";
import aboutHeroGlobeLit from "@/assets/about-hero-globe-lit.webp";
import aboutBgPhilosophy from "@/assets/about-bg-philosophy.webp";
import aboutBgHistory from "@/assets/about-bg-history.webp";
import aboutBgPractice from "@/assets/about-bg-practice.webp";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { BookButton } from "@/components/landing/BookingDialog";
import { Reveal } from "@/components/landing/Reveal";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/pages/PageHero";
import { ABOUT_PAGE } from "@/i18n/about-copy";
import { useDocumentMeta } from "@/i18n/document";
import { useLocale } from "@/i18n/locale";
import { PAGES } from "@/i18n/pages-copy";
import { cn } from "@/lib/utils";

const GALLERY_TILE = "h-full min-h-0 w-full overflow-hidden rounded-md shadow-lift";

export function AboutBazaPage() {
  const { locale } = useLocale();
  const copy = ABOUT_PAGE[locale];
  const pages = PAGES[locale];
  useDocumentMeta(copy.meta.title, copy.meta.description, { path: "/o-nas", audience: "by" });

  const heroCtas = (
    <div className="flex flex-wrap gap-3">
      <BookButton variant="hero" size="xl">
        {copy.hero.ctaConsult}
        <ArrowRight aria-hidden />
      </BookButton>
      <Button asChild variant="subtle" size="xl">
        <Link to="/informaciya" hash="kurs">
          {copy.hero.ctaCourse}
          <ArrowRight aria-hidden />
        </Link>
      </Button>
    </div>
  );

  return (
    <article>
      <PageHero
        eyebrow={pages.about.eyebrow}
        title={copy.hero.h1}
        subtitle={copy.hero.subtitle}
        lead={copy.hero.lead[0]}
        heroActions={heroCtas}
        image={aboutHeroGlobe}
        imageAlt="Ночная Европа из космоса со светящимися маршрутами и метками городов"
        imagePosition="center center"
        litImage={aboutHeroGlobeLit}
      />

      <AboutSection
        variant="plain"
        image={aboutBgPhilosophy}
        imageAlt={copy.philosophy.imageAlt}
        imageSide="right"
      >
        <p className="eyebrow eyebrow-rule">{copy.philosophy.eyebrow}</p>
        <h2 className="type-section-title mt-4">{copy.philosophy.h2}</h2>
        <div className="type-prose mt-8 space-y-6">
          {copy.hero.lead.slice(1).map((p) => (
            <p key={p.slice(0, 28)}>{p}</p>
          ))}
          {copy.philosophy.paragraphs.map((p) => (
            <p key={p.slice(0, 28)}>{p}</p>
          ))}
        </div>
      </AboutSection>

      <AboutSection
        variant="deep"
        image={aboutBgHistory}
        imageAlt={copy.history.imageAlt}
        imageSide="left"
      >
        <p className="eyebrow eyebrow-rule">{copy.history.eyebrow}</p>
        <h2 className="type-section-title mt-4">{copy.history.h2}</h2>
        <div className="type-prose mt-8 space-y-6">
          {copy.history.paragraphs.map((p) => (
            <p key={p.slice(0, 28)}>{p}</p>
          ))}
        </div>
      </AboutSection>

      <section className="section-y border-t border-border bg-background">
        <div className="container-page">
          <Reveal>
            <h2 className="type-section-title">{copy.base.h2}</h2>
            <div className="type-prose mt-8 max-w-3xl space-y-6">
              {copy.base.paragraphs.map((p) => (
                <p key={p.slice(0, 28)}>{p}</p>
              ))}
            </div>
          </Reveal>
          <div className="mt-10 flex flex-col gap-2 sm:gap-2.5">
            <div className="grid grid-cols-2 items-stretch gap-2 sm:gap-2.5 lg:grid-cols-12">
              <Reveal
                variant="clip"
                className={cn(
                  "col-span-2 aspect-[16/10] lg:col-span-7 lg:aspect-auto lg:min-h-[min(52vw,22rem)]",
                  GALLERY_TILE,
                )}
              >
                <img
                  src={ABOUT_PHOTOS.gallery.class}
                  alt={copy.base.galleryAlts.class}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </Reveal>
              <div className="col-span-2 grid grid-cols-2 gap-2 sm:gap-2.5 lg:col-span-5 lg:grid-cols-1 lg:grid-rows-2 lg:gap-2.5">
                {(["truck", "yard"] as const).map((key, i) => (
                  <Reveal
                    key={key}
                    delay={(i + 1) * 40}
                    variant="clip"
                    className={cn("aspect-[4/3] lg:aspect-auto lg:min-h-0 lg:h-full", GALLERY_TILE)}
                  >
                    <img
                      src={ABOUT_PHOTOS.gallery[key]}
                      alt={copy.base.galleryAlts[key]}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </Reveal>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:gap-2.5">
              {(["sim", "lesson"] as const).map((key, i) => (
                <Reveal
                  key={key}
                  delay={(i + 3) * 40}
                  variant="clip"
                  className={cn("aspect-[4/3] sm:aspect-[16/11]", GALLERY_TILE)}
                >
                  <img
                    src={ABOUT_PHOTOS.gallery[key]}
                    alt={copy.base.galleryAlts[key]}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <AboutSection
        variant="deep"
        image={aboutBgPractice}
        imageAlt={copy.practice.imageAlt}
        imageSide="right"
      >
        <p className="eyebrow eyebrow-rule">{copy.practice.eyebrow}</p>
        <h2 className="type-section-title mt-4">{copy.practice.h2}</h2>
        <div className="type-prose mt-8 space-y-6">
          {copy.practice.paragraphs.map((p) => (
            <p key={p.slice(0, 28)}>{p}</p>
          ))}
        </div>
        <p className="type-accent-quote mt-8 border-l-2 border-primary pl-5 text-accent-foreground">
          {copy.practice.accent}
        </p>
      </AboutSection>

      <section className="section-y border-t border-border bg-background-deep">
        <div className="container-page grid gap-14 xl:grid-cols-12 xl:gap-10">
          <div className="xl:col-span-5">
            <div className="xl:sticky xl:top-32">
              <Reveal>
                <p className="eyebrow eyebrow-rule">{copy.path.eyebrow}</p>
                <h2 className="type-section-title mt-4">{copy.path.h2}</h2>
                <p className="type-prose mt-8">{copy.path.intro}</p>
              </Reveal>
              <Reveal delay={120}>
                <BookButton variant="subtle" size="xl" className="mt-10">
                  {copy.path.cta}
                  <ArrowRight aria-hidden />
                </BookButton>
              </Reveal>
            </div>
          </div>
          <Reveal className="xl:col-span-7">
            <Accordion type="single" collapsible className="border-t border-border-strong">
              {copy.path.steps.map((step, i) => (
                <AccordionItem
                  key={step.title}
                  value={`step${i}`}
                  className="group border-b border-border-strong transition-colors duration-500 data-[state=open]:border-primary/50"
                >
                  <AccordionTrigger className="gap-6 py-7 text-left font-display text-lg font-bold text-foreground hover:no-underline md:text-2xl [&>svg]:size-5 [&>svg]:text-primary">
                    <span className="flex items-baseline gap-5 md:gap-8">
                      <span className="font-serif text-xl font-medium italic text-ink-soft transition-colors duration-500 group-data-[state=open]:text-primary md:text-2xl">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {step.title}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pb-8 pl-10 text-base text-muted-foreground md:pl-16 md:text-lg">
                    {step.text}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </section>

      <section className="section-y border-t border-border">
        <div className="container-page max-w-3xl">
          <h2 className="type-section-title">{copy.finale.h2}</h2>
          <p className="type-prose mt-8">{copy.finale.text}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="hero" size="xl">
              <Link to="/informaciya" hash="kurs">
                {copy.finale.ctaCourse}
                <ArrowRight aria-hidden />
              </Link>
            </Button>
            <BookButton variant="subtle" size="xl">
              {copy.finale.ctaConsult}
            </BookButton>
          </div>
        </div>
      </section>
    </article>
  );
}

function AboutSection({
  children,
  image,
  imageAlt,
  imageSide,
  variant,
}: {
  children: ReactNode;
  image: string;
  imageAlt: string;
  imageSide: "left" | "right";
  variant: "plain" | "deep";
}) {
  return (
    <section
      className={cn(
        "section-y relative overflow-hidden border-t border-border",
        variant === "deep" ? "bg-background-deep" : "bg-background",
      )}
    >
      <img
        src={image}
        alt={imageAlt}
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[68%_center] opacity-70"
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
        <Reveal className="max-w-xl">{children}</Reveal>
      </div>
    </section>
  );
}
