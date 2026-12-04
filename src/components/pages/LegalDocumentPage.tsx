import { Link } from "@tanstack/react-router";
import { Reveal } from "@/components/landing/Reveal";
import { useDocumentMeta } from "@/i18n/document";
import { LEGAL_COPY, type LegalPageSlug } from "@/i18n/legal-copy";
import { useLocale } from "@/i18n/locale";

export function LegalDocumentPage({ slug }: { slug: LegalPageSlug }) {
  const { locale } = useLocale();
  const doc = LEGAL_COPY[locale].documents[slug];
  const hub = LEGAL_COPY[locale].hub;
  useDocumentMeta(doc.metaTitle, doc.metaDescription, {
    path: `/${slug}`,
    audience: "by",
  });

  return (
    <article className="border-b border-border bg-background pt-page-intro">
      <div className="container-page py-12 md:py-16">
        <Reveal>
          <p className="text-sm text-muted-foreground">
            <Link to="/pravovaya-informaciya" className="text-primary font-medium hover:underline">
              {hub.title}
            </Link>
            <span className="mx-2 text-border">/</span>
            <time dateTime={doc.updated}>
              {locale === "pl" ? "Aktualizacja" : locale === "uk" ? "Оновлено" : "Обновлено"}:{" "}
              {doc.updated}
            </time>
          </p>
          <h1 className="type-section-title mt-4 max-w-3xl">{doc.title}</h1>
        </Reveal>

        <div className="mt-10 max-w-3xl space-y-10">
          {doc.sections.map((section, i) => (
            <Reveal key={section.title} delay={i * 40}>
              <section>
                <h2 className="font-display text-xl font-bold text-foreground">{section.title}</h2>
                <div className="type-prose mt-4 space-y-4 text-muted-foreground">
                  {section.paragraphs.map((p) => (
                    <p key={p.slice(0, 48)}>{p}</p>
                  ))}
                </div>
              </section>
            </Reveal>
          ))}
        </div>
      </div>
    </article>
  );
}