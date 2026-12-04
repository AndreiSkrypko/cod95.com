import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { LegalHubPage } from "@/components/pages/LegalHubPage";
import { LEGAL_COPY } from "@/i18n/legal-copy";
import { pageHead } from "@/lib/seo";

const hub = LEGAL_COPY.ru.hub;

export const Route = createFileRoute("/pravovaya-informaciya")({
  head: () =>
    pageHead({
      title: hub.metaTitle,
      description: hub.metaDescription,
      path: "/pravovaya-informaciya",
      audience: "by",
    }),
  component: LegalHubRoute,
});

function LegalHubRoute() {
  return (
    <SiteLayout>
      <LegalHubPage />
    </SiteLayout>
  );
}