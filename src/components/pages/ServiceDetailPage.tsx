import { useEffect, useRef, useState } from "react";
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
import { JsonLd } from "@/components/seo/JsonLd";
import { courseSchema, webPageSchema } from "@/lib/schema";
import { PageHero } from "./PageHero";

/** Таймлайн с прорисовкой при скролле: линия заполняется, шаги зажигаются. */
function StepsTimeline({
  title,
  steps,
}: {
  title: string;
  steps: ReadonlyArray<{ title: string; text: string }>;
}) {
  const listRef = useRef<HTMLOListElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const el = listRef.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const trigger = window.innerHeight * 0.72;
        const p = (trigger - r.top) / Math.max(r.height, 1);
        setProgress(Math.min(1, Math.max(0, p)));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const n = steps.length;

  return (
    <Reveal className="mt-14">
      <h2 className="text-2xl font-bold text-foreground md:text-3xl">{title}</h2>
      <ol ref={listRef} className="relative mt-8 space-y-8">
        {/* неактивная направляющая */}
        <span
          aria-hidden="true"
          className="absolute bottom-4 left-[1.15rem] top-4 w-px bg-border"
        />
        {/* янтарный прогресс, прорисовывается при скролле */}
        <span
          aria-hidden="true"
          className="absolute left-[1.15rem] top-4 w-px origin-top bg-gradient-to-b from-primary to-primary/70 shadow-[0_0_8px_var(--primary)]"
          style={{
            height: `calc((100% - 2rem) * ${progress})`,
            transition: "height 120ms linear",
          }}
        />
        {steps.map((step, i) => {
          const isActive = progress >= (i + 0.45) / n;
          return (
            <li key={step.title} className="relative flex gap-5">
              <span
                className={`relative z-[1] grid size-10 shrink-0 place-items-center rounded-full font-display text-sm font-extrabold shadow-[0_0_0_5px_var(--background)] transition-all duration-500 ${
                  isActive
                    ? "scale-100 bg-primary text-primary-foreground shadow-[0_0_0_5px_var(--background),0_0_18px_color-mix(in_oklch,var(--primary)_60%,transparent)]"
                    : "scale-90 border border-border bg-secondary text-muted-foreground"
                }`}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <div
                className={`surface-card flex-1 p-5 transition-all duration-500 md:p-6 ${
                  isActive ? "translate-x-0 opacity-100" : "translate-x-2 opacity-45"
                }`}
              >
                <span className="font-display font-bold text-foreground">{step.title}</span>
                <p className="mt-1.5 text-muted-foreground">{step.text}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </Reveal>
  );
}

export function ServiceDetailPage({ service }: { service: LandingService }) {
  const { locale, m } = useLocale();
  const copy = PAGES[locale].service;
  const text = m.services[service.id];
  const servicePath = `/uslugi/${service.id}`;
  useDocumentMeta(metaTitle(text.title), text.text, { path: servicePath, audience: "by" });
  const detail = localizedDetail(locale, service.id);
  const related = SERVICES.filter((s) => s.id !== service.id).slice(0, 4);
  const visual = getServiceVisual(service.id);

  return (
    <>
      <JsonLd
        data={[
          courseSchema({
            name: text.title,
            description: text.text,
            path: servicePath,
          }),
          webPageSchema({
            title: metaTitle(text.title),
            description: text.text,
            path: servicePath,
          }),
        ]}
      />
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

            {detail.steps && <StepsTimeline title={copy.how} steps={detail.steps} />}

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
