import { useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Building2, MapPin, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageBreadcrumbs } from "@/components/layout/PageBreadcrumbs";
import { BookButton } from "./BookingDialog";
import { HeroMessengers } from "./MessengerLinks";
import heroTruck from "@/assets/hero-globe-baza.webp";
import heroTruckLit from "@/assets/hero-truck-lit.webp";
import { useLocale } from "@/i18n/locale";

const ADVANTAGE_ICONS = [Building2, Wallet, MapPin] as const;

/* Позиции элементов в долях исходной картинки (1280×720) */
const IMG_W = 1280;
const IMG_H = 1036;
const TRUCK_RECT = { x: 0.5, y: 0.42, w: 0.43, h: 0.5 };

function useParallax<T extends HTMLElement>(speed = 0.15) {
  const ref = useRef<T>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, window.innerHeight);
        if (ref.current) ref.current.style.transform = `translate3d(0, ${y * speed}px, 0)`;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [speed]);
  return ref;
}

/** Первый экран: ночное фото + текстовый оффер; фары тягача моргают при наведении. */
export function Hero() {
  const photo = useParallax<HTMLDivElement>();
  const imgRef = useRef<HTMLImageElement>(null);
  const { m } = useLocale();
  const advantages = m.bazaAdvantages;

  const onHeroMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    const section = event.currentTarget;
    const backdrop = photo.current;
    if (!backdrop) return;
    const bRect = backdrop.getBoundingClientRect();
    const scale = Math.max(backdrop.clientWidth / IMG_W, backdrop.clientHeight / IMG_H);
    const rw = IMG_W * scale;
    const rh = IMG_H * scale;
    const img = imgRef.current;
    const posX = (img ? parseFloat(getComputedStyle(img).objectPosition) / 100 : 0.58) || 0.58;
    const ox = (backdrop.clientWidth - rw) * posX;
    const oy = (backdrop.clientHeight - rh) / 2;
    const tx = bRect.left + ox + TRUCK_RECT.x * rw;
    const ty = bRect.top + oy + TRUCK_RECT.y * rh;
    const tw = TRUCK_RECT.w * rw;
    const th = TRUCK_RECT.h * rh;
    const inside =
      event.clientX >= tx &&
      event.clientX <= tx + tw &&
      event.clientY >= ty &&
      event.clientY <= ty + th;
    section.classList.toggle("is-truck-hover", inside);
  };

  return (
    <section
      id="top"
      data-home-hero
      className="hero-viewport isolate"
      onMouseMove={onHeroMouseMove}
      onMouseLeave={(e) => e.currentTarget.classList.remove("is-truck-hover")}
    >
      <div ref={photo} className="hero-backdrop">
        <div className="hero-photo-stack">
          <img
            ref={imgRef}
            src={heroTruck}
            alt=""
            width={IMG_W}
            height={IMG_H}
            fetchPriority="high"
            decoding="async"
            className="hero-backdrop-photo"
          />
          <img
            src={heroTruckLit}
            alt=""
            width={IMG_W}
            height={IMG_H}
            loading="lazy"
            decoding="async"
            aria-hidden
            className="hero-backdrop-photo hero-lit-photo"
          />
        </div>
      </div>
      <div className="hero-backdrop-scrim-dark" aria-hidden />
      <div className="hero-aura" aria-hidden />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[30%] bg-[linear-gradient(180deg,transparent_0%,oklch(0.18_0.03_260/55%)_55%,var(--background)_100%)]"
      />

      <div className="container-page relative z-[1] flex min-h-svh flex-col gap-4 pt-page-intro pb-7 lg:pb-8">
        <PageBreadcrumbs className="[--accent-foreground:var(--primary-glow)]" />
        <div className="flex flex-1 items-center">
          <div className="max-w-xl">
            <h1 className="type-hero-display text-hero-foreground">
              {m.hero.headline}
              <br />
              <span className="text-primary-glow">{m.hero.line2}</span>
            </h1>
            <p className="type-subtitle hero-copy mt-2.5 lg:mt-3 text-hero-foreground">
              {m.hero.subtitle}
            </p>
            <p className="type-lead hero-copy mt-3 lg:mt-4 max-w-lg text-hero-ink">{m.hero.lead}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <BookButton variant="hero" size="xl" className="max-sm:w-full">
                {m.hero.book}
                <ArrowRight aria-hidden />
              </BookButton>
              <Button asChild variant="subtle" size="xl" className="max-sm:w-full">
                <Link to="/uslugi">{m.hero.services}</Link>
              </Button>
            </div>
            <HeroMessengers />
            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 lg:mt-6">
              {advantages.cards.map((card, i) => {
                const Icon = ADVANTAGE_ICONS[i] ?? Building2;
                return (
                  <li key={card.shortTitle} className="flex items-center gap-2">
                    <Icon className="size-4 text-primary-glow" strokeWidth={2} aria-hidden />
                    <span className="font-display text-[0.8125rem] font-bold text-hero-foreground/85">
                      {card.shortTitle}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-6 z-[1] hidden justify-center lg:flex">
        <span className="flex size-9 items-center justify-center rounded-full border border-white/15 text-white/50 motion-safe:animate-bounce">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="m6 9 6 6 6-6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>
    </section>
  );
}
