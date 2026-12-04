import { ArticlesBlock } from "@/components/landing/ArticlesBlock";
import { JsonLd } from "@/components/seo/JsonLd";
import { useDocumentMeta } from "@/i18n/document";
import { useLocale } from "@/i18n/locale";
import { PAGES } from "@/i18n/pages-copy";
import { faqPageSchema, webPageSchema } from "@/lib/schema";
import { Hero } from "@/components/landing/Hero";
import {
  ConsultSplit,
  HomeContacts,
  HomeFaq,
  OfferRow,
  Perks,
  StoryBlock,
} from "@/components/landing/StarBlocks";

export function HomePage() {
  const { locale } = useLocale();
  const pages = PAGES[locale];
  const meta = pages.meta;
  useDocumentMeta(meta.homeTitle, meta.homeDescription, { path: "/", audience: "by" });
  const faq = pages.faq.map((item) => ({ q: item.q, a: item.a }));
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            title: meta.homeTitle,
            description: meta.homeDescription,
            path: "/",
          }),
          faqPageSchema(faq),
        ]}
      />
      <Hero />
      <OfferRow />
      <StoryBlock />
      <Perks />
      <ConsultSplit />
      <HomeFaq />
      <ArticlesBlock />
      <HomeContacts />
    </>
  );
}
