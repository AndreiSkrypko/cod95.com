import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { AboutBazaPage } from "@/components/pages/AboutBazaPage";
import { ABOUT_PAGE } from "@/i18n/about-copy";
import { pageHead } from "@/lib/seo";

const meta = ABOUT_PAGE.ru.meta;

export const Route = createFileRoute("/o-nas")({
  head: () =>
    pageHead({
      title: meta.title,
      description: meta.description,
      path: "/o-nas",
      audience: "by",
    }),
  component: AboutRoute,
});

function AboutRoute() {
  return (
    <SiteLayout>
      <AboutBazaPage />
    </SiteLayout>
  );
}