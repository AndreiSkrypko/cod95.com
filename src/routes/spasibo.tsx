import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { Button } from "@/components/ui/button";
import { PAGE_VISUALS } from "@/content/serviceVisuals";
import { useDocumentMeta } from "@/i18n/document";
import { heroPhone, useLocale } from "@/i18n/locale";
import { PAGES } from "@/i18n/pages-copy";
import { pageHead } from "@/lib/seo";

const meta = PAGES.ru.meta;

export const Route = createFileRoute("/spasibo")({
  head: () =>
    pageHead({
      title: meta.thanksTitle,
      description: meta.thanksDescription,
      path: "/spasibo",
      noindex: true,
      audience: "by",
    }),
  component: ThanksRoute,
});

function ThanksRoute() {
  return (
    <SiteLayout>
      <ThanksPage />
    </SiteLayout>
  );
}

function ThanksPage() {
  const { locale } = useLocale();
  const copy = PAGES[locale];
  const phone = heroPhone(locale);
  useDocumentMeta(copy.meta.thanksTitle, copy.meta.thanksDescription, {
    path: "/spasibo",
    noindex: true,
    audience: "by",
  });
  return (
    <>
      <section className="relative flex min-h-[80svh] items-center overflow-hidden pt-28 pb-20">
        <img
          loading="lazy"
          decoding="async"

          src={PAGE_VISUALS.thanks.src}
          alt=""
          className="absolute inset-0 -z-20 h-full w-full object-cover object-[70%_center]"
        />
        <div
          className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,oklch(0.985_0.012_80)_0%,oklch(0.985_0.012_80/92%)_36%,oklch(0.985_0.012_80/35%)_58%,transparent_78%)]"
          aria-hidden="true"
        />
        <div className="container-page max-w-2xl">
          <span className="grid size-16 place-items-center rounded-full bg-primary text-primary-foreground">
            <Check className="size-8" aria-hidden="true" />
          </span>
          <h1 className="mt-8 font-display text-4xl font-extrabold tracking-tight text-foreground md:text-6xl">
            {copy.thanks.title}
          </h1>
          <p className="mt-5 text-lg text-muted-foreground">{copy.thanks.lead}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="hero" size="xl">
              <a href={phone.href}>{phone.display}</a>
            </Button>
            <Button asChild variant="subtle" size="xl">
              <Link to="/kontakty">{copy.contactsPage.cta}</Link>
            </Button>
            <Button asChild variant="subtle" size="xl">
              <Link to="/">
                {copy.thanks.home}
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
