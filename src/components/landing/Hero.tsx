import { useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Building2, MapPin, Warehouse } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageBreadcrumbs } from "@/components/layout/PageBreadcrumbs";
import { BookButton } from "./BookingDialog";
import heroTruck from "@/assets/hero-globe-baza.webp";
import { useLocale } from "@/i18n/locale";

const ADVANTAGE_ICONS = [Building2, Warehouse, MapPin] as const;

/* Позиции элементов в долях исходной картинки (1280×720) */
const IMG_W = 1280;
const IMG_H = 720;
const TRUCK_RECT = { x: 0.5, y: 0.42, w: 0.43, h: 0.5 };
const LIGHT_LEFT = { x: 0.524, y: 0.769 };
const LIGHT_RIGHT = { x: 0.664, y: 0.758 };
const BEAM_SPAN = { x: 0.44, y: 0.8, w: 0.26, h: 0.15 };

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

  /* Точная привязка фар и зоны тягача к пикселям картинки с учётом object-fit: cover */
  useEffect(() => {
    const backdrop = photo.current;
    const img = imgRef.current;
    if (!backdrop || !img) return;

    const place = () => {
      const bw = backdrop.clientWidth;
      const bh = backdrop.clientHeight;
      if (!bw || !bh) return;
      const scale = Math.max(bw / IMG_W, bh / IMG_H);
      const rw = IMG_W * scale;
      const rh = IMG_H * scale;
      const posX = parseFloat(getComputedStyle(img).objectPosition) / 100 || 0.58;
      const ox = (bw - rw) * posX;
      const oy = (bh - rh) / 2;

      const px = (fx: number) => ox + fx * rw;
      const py = (fy: number) => oy + fy * rh;

      const setBox = (selector: string, cx: number, cy: number, sizeFrac: number) => {
        const el = backdrop.querySelector<HTMLElement>(selector);
        if (!el) return;
        const size = sizeFrac * rw;
        el.style.left = `${px(cx) - size / 2}px`;
        el.style.top = `${py(cy) - size / 2}px`;
        el.style.width = `${size}px`;
      };
      setBox(".hero-headlight-left", LIGHT_LEFT.x, LIGHT_LEFT.y, 0.026);
      setBox(".hero-headlight-right", LIGHT_RIGHT.x, LIGHT_RIGHT.y, 0.026);

      const beam = backdrop.querySelector<HTMLElement>(".hero-headlight-beam");
      if (beam) {
        beam.style.left = `${px(BEAM_SPAN.x)}px`;
        beam.style.top = `${py(BEAM_SPAN.y)}px`;
        beam.style.width = `${BEAM_SPAN.w * rw}px`;
        beam.style.height = `${BEAM_SPAN.h * rh}px`;
      }
    };

    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [photo]);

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
        <img
          ref={imgRef}
          src={heroTruck}
          alt=""
          width={IMG_W}
          height={IMG_H}
          fetchPriority="high"
          className="hero-backdrop-photo"
        />
        <span className="hero-headlight hero-headlight-left" aria-hidden />
        <span className="hero-headlight hero-headlight-right" aria-hidden />
        <span className="hero-headlight-beam" aria-hidden />
      </div>
      <div className="hero-backdrop-scrim-dark" aria-hidden />
      <div className="hero-aura" aria-hidden />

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
      <span
        aria-hidden
        className="hero-scroll-cue absolute bottom-5 left-1/2 z-[1] hidden h-9 w-px -translate-x-1/2 bg-primary-glow/70 lg:block"
      />
    </section>
  );
}
