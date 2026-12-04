import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { ServicesCatalogPage } from "@/components/pages/ServicesCatalogPage";
import { PAGES } from "@/i18n/pages-copy";
import { pageHead } from "@/lib/seo";

const meta = PAGES.ru.meta;

export const Route = createFileRoute("/uslugi/")({
  head: () =>
    pageHead({
      title: meta.servicesTitle,
      description: meta.servicesDescription,
      path: "/uslugi",
      audience: "by",
    }),
  component: UslugiIndex,
});

function UslugiIndex() {
  return (
    <SiteLayout>
      <ServicesCatalogPage />
    </SiteLayout>
  );
}
