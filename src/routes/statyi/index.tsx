import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { ArticlesCatalogPage } from "@/components/pages/ArticlesCatalogPage";
import { PAGES } from "@/i18n/pages-copy";
import { pageHead } from "@/lib/seo";

const meta = PAGES.ru.meta;

export const Route = createFileRoute("/statyi/")({
  head: () =>
    pageHead({
      title: meta.articlesTitle,
      description: meta.articlesDescription,
      path: "/statyi",
      audience: "by",
    }),
  component: StatyiIndex,
});

function StatyiIndex() {
  return (
    <SiteLayout>
      <ArticlesCatalogPage />
    </SiteLayout>
  );
}
