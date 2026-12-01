import { useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Building2,
  Check,
  ClipboardList,
  GraduationCap,
  Languages,
  Route,
  ScrollText,
  Truck,
  Warehouse,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { HOME } from "@/i18n/home-copy";
import { PAGES } from "@/i18n/pages-copy";
import { CountryFlag } from "@/components/CountryFlag";
import { SERVICES_CATALOG, type CatalogItem } from "@/i18n/services-catalog";
import svcSectionBg from "@/assets/svc-section-bg.webp";
import svcCardPl from "@/assets/svc-card-pl.webp";
import svcCardLt from "@/assets/svc-card-lt.webp";
import svcCardTacho from "@/assets/svc-card-tacho.webp";
import svcCardExtra from "@/assets/svc-card-extra.webp";
import advantagesInstructor from "@/assets/advantages-instructor.webp";
import classroom from "@/assets/classroom.webp";
import trainingTrucks from "@/assets/training-trucks.webp";
import truckPractice from "@/assets/truck-practice.webp";
import classDetail from "@/assets/class-detail.webp";
import lifeBriefing from "@/assets/life-briefing.webp";
import lifeNight from "@/assets/life-night.webp";
import offerResidence from "@/assets/offer-residence.webp";
import consultOffice from "@/assets/consult-office.webp";
import storyDocuments from "@/assets/story-documents.webp";
import { getServiceVisual } from "@/content/serviceVisuals";
import storyGlobeCard from "@/assets/story-globe-card.webp";
import perksMapClipboard from "@/assets/perks-map-clipboard.webp";
import { ContactAside } from "./ContactAside";
import { BookButton, useBooking } from "./BookingDialog";
import { heroPhone, useLocale } from "@/i18n/locale";
import { FaqList } from "./FaqList";
import { Reveal } from "./Reveal";

const LIFE = [
  { src: lifeBriefing, alt: "Инструктор у учебного тягача", wide: true },
  { src: trainingTrucks, alt: "Учебный автопарк" },
  { src: classroom, alt: "Занятие в классе" },
  { src: truckPractice, alt: "Практика на площадке" },
  { src: lifeNight, alt: "Ночной рейс по трассе", wide: true },
  { src: classDetail, alt: "Материалы курса" },
];

export function StoryBlock() {
  const { locale } = useLocale();
  const story = HOME[locale].story;
  return (
    <section
      className="home-band section-y relative overflow-hidden text-foreground"
      aria-labelledby="home-story-title"
    >
      <img
        src={storyGlobeCard}
        alt={story.imageAlt}
        loading="lazy"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[70%_center] opacity-80"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-background via-background/60 to-transparent lg:via-background/40"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,var(--background)_0%,transparent_10%,transparent_90%,var(--background)_100%)]"
      />
      <div className="container-page relative">
        <div className="flex max-w-xl flex-col">
          <Reveal>
            <p className="eyebrow eyebrow-rule">{story.eyebrow}</p>
            <h2 id="home-story-title" className="type-section-title mt-4">
              {story.title}
            </h2>
            <div className="type-prose mt-8 space-y-6">
              <p>{story.p1}</p>
              <p>{story.p2}</p>
              <p>{story.p3}</p>
            </div>
            <p className="type-accent-quote mt-8 border-l-2 border-primary pl-5 text-accent-foreground">
              {story.accent}
            </p>
            <Button asChild variant="hero" size="xl" className="mt-8 w-full sm:w-auto">
              <Link to="/o-nas">{story.cta}</Link>
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function OfferCard({ item }: { item: CatalogItem }) {
  const openBooking = useBooking();
  const isCourse = item.country === "pl" || item.country === "lt";
  const visual = item.action.kind === "service" ? getServiceVisual(item.action.serviceId) : null;
  const inner = (
    <>
      {visual && (
        <img
          src={visual.src}
          alt=""
          aria-hidden
          loading="lazy"
          className="pointer-events-none absolute inset-y-0 right-0 h-full w-[62%] object-cover opacity-45 [mask-image:linear-gradient(to_right,transparent,black_78%)]"
        />
      )}
      <span className="relative flex items-start justify-between gap-2">
        {isCourse ? (
          <span />
        ) : (
          <span className="text-[0.6875rem] font-semibold uppercase tracking-wide text-primary">
            {item.subtitle}
          </span>
        )}
        <CountryFlag
          country={item.country}
          className={item.country === "lt-pl" ? "[&>span]:h-4 [&>span]:w-6" : "h-4 w-6"}
        />
      </span>
      <h3 className="relative mt-1.5 font-display text-lg font-extrabold leading-snug text-foreground">
        {item.title}
      </h3>
      <p className="relative mt-2 flex-1 text-sm leading-relaxed text-muted-foreground line-clamp-2">
        {item.short}
      </p>
      <span className="relative mt-4 inline-flex items-center gap-1.5 font-display text-sm font-bold text-primary transition-all group-hover:gap-2.5">
        {item.cta}
        <ArrowRight className="size-3.5" aria-hidden />
      </span>
    </>
  );
  const className =
    "surface-card card-interactive group relative flex h-full flex-col overflow-hidden p-5 text-left";
  if (item.action.kind === "book") {
    return (
      <button type="button" onClick={() => openBooking()} className={className}>
        {inner}
      </button>
    );
  }
  return (
    <Link
      to="/uslugi/$serviceId"
      params={{ serviceId: item.action.serviceId }}
      className={className}
    >
      {inner}
    </Link>
  );
}

const SVC_CARD_IMAGES = {
  pl: svcCardPl,
  lt: svcCardLt,
  tacho: svcCardTacho,
  extra: svcCardExtra,
} as const;

export function OfferRow() {
  const { locale } = useLocale();
  const offers = HOME[locale].offers;
  return (
    <section id="services" className="section-y relative overflow-hidden border-t border-border">
      <img
        src={svcSectionBg}
        alt=""
        aria-hidden
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[center_30%]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,oklch(0.15_0.03_260/80%)_0%,oklch(0.15_0.03_260/55%)_30%,oklch(0.15_0.03_260/45%)_60%,oklch(0.15_0.03_260/85%)_100%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,var(--background)_0%,transparent_8%,transparent_94%,var(--background)_100%)]"
      />
      <div className="container-page relative">
        <Reveal className="max-w-3xl">
          <h2 className="font-display text-4xl font-extrabold tracking-tight md:text-5xl">
            {offers.title} <span className="text-primary-glow">{offers.accent}</span>
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-white/85">{offers.lead}</p>
        </Reveal>
        <div className="relative mt-10 xl:mt-12">
          <ul className="relative grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {offers.cards.map((card, i) => (
              <li key={card.title} className="h-full">
                <Reveal delay={i * 45} className="h-full">
                  <Link
                    to={card.to}
                    className="group relative block h-full min-h-[24rem] [perspective:1200px] xl:min-h-[26rem]"
                  >
                    <span
                      className={cn(
                        "relative block h-full min-h-[inherit] svc-flip-inner",
                        "xl:rotate-[-1.5deg] xl:skew-x-[5deg] xl:group-hover:rotate-0 xl:group-hover:skew-x-0",
                      )}
                    >
                      <span className="absolute inset-0 flex flex-col overflow-hidden rounded-2xl border border-white/15 bg-white/[0.06] shadow-[0_18px_50px_-12px_oklch(0_0_0/60%)] backdrop-blur-xl transition-colors duration-500 group-hover:border-primary/50 svc-flip-face">
                        <img
                          src={SVC_CARD_IMAGES[card.image]}
                          alt=""
                          aria-hidden
                          loading="lazy"
                          decoding="async"
                          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                        />
                        <span
                          aria-hidden
                          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,oklch(0.13_0.03_260/92%)_0%,oklch(0.13_0.03_260/78%)_26%,oklch(0.13_0.03_260/18%)_46%,transparent_60%,oklch(0.13_0.03_260/22%)_100%)]"
                        />
                        <span
                          aria-hidden
                          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent"
                        />
                        <span
                          aria-hidden
                          className="pointer-events-none absolute inset-0 rounded-2xl bg-[radial-gradient(120%_60%_at_50%_-10%,oklch(1_0_0/12%)_0%,transparent_60%)]"
                        />
                        <span className="relative flex flex-1 flex-col p-6 xl:-skew-x-[5deg] xl:rotate-[1.5deg] xl:group-hover:skew-x-0 xl:group-hover:rotate-0">
                          <span className="flex items-center gap-2 font-display text-xl font-extrabold text-primary-glow">
                            {String(i + 1).padStart(2, "0")}
                            <span aria-hidden className="h-px w-5 bg-primary/70" />
                          </span>
                          <h3 className="mt-3 font-display text-2xl font-extrabold leading-tight text-hero-foreground drop-shadow">
                            {card.title}
                          </h3>
                          <p className="mt-1.5 max-w-[16rem] text-sm leading-snug text-white/85">
                            {card.sub}
                          </p>
                          <span className="mt-auto flex items-end justify-between pt-6">
                            {card.pin ? (
                              <span className="relative flex h-12 w-10 items-start justify-center">
                                <svg
                                  viewBox="0 0 24 24"
                                  className="absolute inset-0 h-full w-full drop-shadow-[0_0_10px_oklch(0.72_0.14_75/70%)]"
                                  fill="oklch(0.2 0.04 265)"
                                  stroke="oklch(0.75 0.14 75)"
                                  strokeWidth="1.2"
                                  aria-hidden
                                >
                                  <path d="M12 2c3.9 0 7 3.1 7 7 0 5.2-7 13-7 13S5 14.2 5 9c0-3.9 3.1-7 7-7Z" />
                                </svg>
                                <span className="relative mt-[9px] font-display text-[0.65rem] font-extrabold text-primary-glow">
                                  {card.pin}
                                </span>
                              </span>
                            ) : (
                              <span
                                aria-hidden
                                className="mb-1 ml-1 size-3 rounded-full bg-primary shadow-[0_0_12px_oklch(0.72_0.14_75/90%)] ring-2 ring-primary/40"
                              />
                            )}
                            <ArrowRight
                              className="size-5 text-primary opacity-60 transition-all duration-500 group-hover:translate-x-1"
                              aria-hidden
                            />
                          </span>
                        </span>
                      </span>
                      <span
                        aria-hidden={false}
                        className="absolute inset-0 flex flex-col overflow-hidden rounded-2xl border border-primary/40 bg-[linear-gradient(150deg,oklch(0.2_0.05_265)_0%,oklch(0.15_0.03_260)_100%)] shadow-glow backdrop-blur-xl svc-flip-face svc-flip-back"
                      >
                        <span
                          aria-hidden
                          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent"
                        />
                        <span className="relative flex flex-1 flex-col p-6">
                          <span className="flex items-center gap-2 font-display text-xl font-extrabold text-primary-glow">
                            {String(i + 1).padStart(2, "0")}
                            <span aria-hidden className="h-px w-5 bg-primary/70" />
                          </span>
                          <h3 className="mt-3 font-display text-xl font-extrabold leading-tight text-hero-foreground">
                            {card.title}
                          </h3>
                          <p className="mt-4 flex-1 text-sm leading-relaxed text-white/85">
                            {card.back}
                          </p>
                          <span className="mt-6 inline-flex w-fit items-center gap-1.5 rounded-full bg-gradient-accent px-4 py-2 font-display text-sm font-bold text-primary-foreground">
                            {offers.more}
                            <ArrowRight className="size-3.5" aria-hidden />
                          </span>
                        </span>
                      </span>
                    </span>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
          <svg
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-1 z-10 hidden h-20 w-full xl:block"
            viewBox="0 0 1200 96"
            fill="none"
            preserveAspectRatio="none"
          >
            <path
              d="M110 40 C 260 96, 330 60, 420 52 S 640 30, 760 62 S 1020 88, 1120 50"
              stroke="oklch(0.8 0.13 78 / 85%)"
              strokeWidth="2"
              className="svc-route-line"
            />
          </svg>
        </div>
        <p className="mt-10">
          <Link to="/uslugi" className="font-display font-bold text-primary">
            {offers.all}
          </Link>
        </p>
      </div>
    </section>
  );
}

export function ConsultSplit() {
  const { locale } = useLocale();
  const consult = HOME[locale].consult;
  return (
    <section className="home-band-warm section-y relative overflow-hidden border-t border-border">
      <img
        loading="lazy"
        decoding="async"
        src={consultOffice}
        alt={consult.imageAlt}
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
        <div className="max-w-xl">
          <h2 className="font-display text-4xl font-extrabold md:text-5xl">{consult.title}</h2>
          <div className="mt-5 space-y-4 text-lg text-muted-foreground">
            <p>{consult.p1}</p>
            <p>{consult.p2}</p>
          </div>
          <BookButton variant="hero" size="xl" className="mt-8">
            {consult.cta}
          </BookButton>
        </div>
      </div>
    </section>
  );
}

export function Code95Block() {
  const { locale } = useLocale();
  const block = HOME[locale].code95;
  return (
    <section className="section-y border-t border-border bg-background-deep">
      <div className="container-page grid items-center gap-10 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)]">
        <div className="overflow-hidden rounded-md shadow-card">
          <img
            loading="lazy"
            decoding="async"

            src={lifeBriefing}
            alt={block.imageAlt}
            className="aspect-[4/3] w-full object-cover"
          />
        </div>
        <div>
          <h2 className="font-display text-4xl font-extrabold">{block.title}</h2>
          <div className="mt-5 space-y-4 text-lg text-muted-foreground">
            <p>{block.p1}</p>
            <p>{block.p2}</p>
            <p>{block.p3}</p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="hero">
              <Link to="/informaciya" hash="kurs">
                {block.quiz}
              </Link>
            </Button>
            <Button asChild variant="subtle">
              <Link to="/informaciya">{block.more}</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Scroll-driven parallax with inertia: the mover eases toward its scroll-driven target instead of snapping to it, so the descent feels smooth. No-op on mobile (track height collapses to content). */
/** Раздел «Наши преимущества» на главной. */
const PERK_ICONS = [
  Building2,
  Warehouse,
  GraduationCap,
  ScrollText,
  Languages,
  Truck,
  Route,
  ClipboardList,
] as const;

export function Perks() {
  const { locale } = useLocale();
  const perks = HOME[locale].perks;
  const consultCta = HOME[locale].consult.cta;
  return (
    <section
      id="advantages"
      className="home-band-warm section-y relative overflow-hidden border-t border-border"
    >
      <img
        src={perksMapClipboard}
        alt={perks.imageAlt}
        loading="lazy"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[75%_top] opacity-70"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-background via-background/60 to-transparent lg:via-background/30"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,var(--background)_0%,transparent_10%,transparent_90%,var(--background)_100%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-background via-background/85 to-transparent"
      />
      <div className="container-page relative">
        <Reveal>
          <p className="eyebrow eyebrow-rule">{perks.eyebrow}</p>
          <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tight md:text-5xl">
            {perks.title}
          </h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink-muted">{perks.lead}</p>
          <BookButton variant="hero" size="xl" className="mt-7">
            {consultCta}
            <ArrowRight aria-hidden />
          </BookButton>
        </Reveal>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {perks.items.map((p, i) => {
            const Icon = PERK_ICONS[i % PERK_ICONS.length]!;
            return (
              <li key={p.title}>
                <Reveal
                  delay={i * 35}
                  className="surface-card group relative h-full overflow-hidden p-5"
                >
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(14rem_9rem_at_100%_100%,oklch(0.68_0.2_48/12%),transparent_70%)] opacity-80"
                  />
                  <span className="relative mb-4 grid size-11 place-items-center rounded-lg bg-primary/15 ring-1 ring-primary/35">
                    <Icon className="size-5 text-primary-glow" strokeWidth={1.9} aria-hidden />
                  </span>
                  <h3 className="relative font-display text-base font-bold text-ink">{p.title}</h3>
                  <p className="relative mt-2 text-sm leading-relaxed text-ink-muted">{p.text}</p>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function HomeFaq() {
  const { locale } = useLocale();
  const home = HOME[locale];
  return (
    <section id="faq" className="section-y border-t border-border bg-background-deep">
      <div className="container-page grid gap-12 xl:grid-cols-12 xl:gap-10">
        <div className="xl:col-span-5">
          <div className="xl:sticky xl:top-32">
            <Reveal>
              <p className="eyebrow eyebrow-rule">{home.faqEyebrow}</p>
              <h2 className="type-section-title mt-4">{home.faqTitle}</h2>
              <p className="mt-4 max-w-md text-muted-foreground">{home.faqLead}</p>
            </Reveal>
            <Reveal delay={120}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <BookButton variant="hero" size="xl">
                  {home.faqAsk}
                  <ArrowRight aria-hidden="true" />
                </BookButton>
                <Button asChild variant="subtle" size="lg">
                  <Link to="/informaciya">{home.faqAll}</Link>
                </Button>
              </div>
              <p className="mt-6 text-sm text-ink-soft">
                {PAGES[locale].faq.length} {home.faqMore}
              </p>
            </Reveal>
          </div>
        </div>
        <Reveal className="xl:col-span-7">
          <FaqList />
        </Reveal>
      </div>
    </section>
  );
}

export function SchoolLife() {
  const { locale } = useLocale();
  const school = HOME[locale].school;
  return (
    <section className="section-y border-t border-border bg-background-deep">
      <div className="container-page">
        <div className="max-w-2xl">
          <h2 className="font-display text-4xl font-extrabold">{school.title}</h2>
          <p className="mt-3 text-muted-foreground">{school.lead}</p>
        </div>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {LIFE.map((img, i) => (
            <li key={img.src}>
              <figure>
                <div className="overflow-hidden rounded-md">
                  <img
                    loading="lazy"
                    decoding="async"
                    src={img.src}
                    alt={school.alts[i] ?? ""}
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
                <figcaption className="mt-2 text-sm text-muted-foreground">
                  {school.alts[i]}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function HomeContacts() {
  const { locale } = useLocale();
  const contacts = HOME[locale].contacts;
  return (
    <section id="contacts" className="home-band section-y border-t border-border">
      <div className="container-page grid gap-12 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-4xl font-extrabold">{contacts.title}</h2>
          <ContactAside />
          <Button asChild variant="subtle" className="mt-8">
            <Link to="/kontakty">{contacts.page}</Link>
          </Button>
        </div>
        <div className="surface-card overflow-hidden">
          <img
            loading="lazy"
            decoding="async"

            src={offerResidence}
            alt={contacts.imageAlt}
            className="h-36 w-full object-cover"
          />
          <div className="p-8">
            <h3 className="font-display text-2xl font-extrabold">{contacts.missing}</h3>
            <p className="mt-2 text-muted-foreground">{contacts.lead}</p>
            <BookButton variant="hero" size="xl" className="mt-6">
              {contacts.cta}
            </BookButton>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FloatDock() {
  const openBooking = useBooking();
  const { locale, m } = useLocale();
  const phone = heroPhone(locale);
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3">
      <a
        href={phone.href}
        className="grid size-14 place-items-center rounded-md bg-primary text-primary-foreground shadow-glow"
        aria-label={m.dock.call}
      >
        <svg
          viewBox="0 0 24 24"
          className="size-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M6 4h3l2 5-2 1a12 12 0 0 0 5 5l1-2 5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 4 6a2 2 0 0 1 2-2z" />
        </svg>
      </a>
      <button
        type="button"
        onClick={() => openBooking()}
        className="grid size-14 place-items-center rounded-md border border-border bg-surface text-foreground shadow-card"
        aria-label={m.dock.request}
      >
        <svg
          viewBox="0 0 24 24"
          className="size-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M5 6h14v10H8l-3 3z" />
        </svg>
      </button>
    </div>
  );
}
