import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/landing/Reveal";
import { useDocumentMeta } from "@/i18n/document";
import { LEGAL_COPY } from "@/i18n/legal-copy";
import { useLocale } from "@/i18n/locale";

export function LegalHubPage() {
  const { locale } = useLocale();
  const hub = LEGAL_COPY[locale].hub;
  useDocumentMeta(hub.metaTitle, hub.metaDescription, {
    path: "/pravovaya-informaciya",
    audience: "by",
  });

  return (
  <>
      <section className="border-b border-border bg-background pt-page-intro">
        <div className="container-page py-12 md:py-16">
          <Reveal>
            <p className="eyebrow eyebrow-rule">{hub.eyebrow}</p>
            <h1 className="type-section-title mt-4 max-w-3xl">{hub.title}</h1>
            <p className="type-lead mt-5 max-w-2xl text-muted-foreground">{hub.lead}</p>
          </Reveal>
        </div>
      </section>

      <section className="section-y border-b border-border bg-background">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <Reveal>
              <h2 className="font-display text-2xl font-extrabold text-foreground">
                {hub.documentsTitle}
              </h2>
              <ul className="mt-6 space-y-4">
                {hub.links.map((link) => (
                  <li key={link.slug}>
                    <Link
                      to={
                        link.slug === "politika-konfidencialnosti"
                          ? "/politika-konfidencialnosti"
                          : link.slug === "regulamin-uslug"
                            ? "/regulamin-uslug"
                            : "/politika-cookie"
                      }
                      className="group flex flex-col rounded-lg border border-border bg-card p-5 shadow-sm transition-colors hover:border-primary/40 hover:bg-card/90"
                    >
                      <span className="font-display text-lg font-bold text-foreground group-hover:text-primary">
                        {link.title}
                      </span>
                      <span className="mt-2 text-sm text-muted-foreground">{link.description}</span>
                      <span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-primary">
                        {hub.readMore}
                        <ArrowRight className="size-3.5" aria-hidden />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <aside className="lg:col-span-5">
            <Reveal delay={60}>
              <h2 className="font-display text-xl font-extrabold text-foreground">
                {hub.operatorTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {hub.operatorIntro}
              </p>
              <dl className="mt-6 space-y-3 border-t border-border pt-6 text-sm">
                {hub.operatorRows.map((row) => (
                  <div key={row.label}>
                    <dt className="text-ink-soft">{row.label}</dt>
                    <dd className="mt-0.5 font-medium text-foreground">{row.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-6 text-xs leading-relaxed text-ink-soft">{hub.operatorNote}</p>
            </Reveal>
          </aside>
        </div>
      </section>
    </>
  );
}