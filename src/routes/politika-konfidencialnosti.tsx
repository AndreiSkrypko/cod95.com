import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { LegalDocumentPage } from "@/components/pages/LegalDocumentPage";
import { LEGAL_COPY } from "@/i18n/legal-copy";
import { pageHead } from "@/lib/seo";

const doc = LEGAL_COPY.ru.documents["politika-konfidencialnosti"];

export const Route = createFileRoute("/politika-konfidencialnosti")({
  head: () =>
    pageHead({
      title: doc.metaTitle,
      description: doc.metaDescription,
      path: "/politika-konfidencialnosti",
      audience: "by",
    }),
  component: PrivacyRoute,
});

function PrivacyRoute() {
  return (
    <SiteLayout>
      <LegalDocumentPage slug="politika-konfidencialnosti" />
    </SiteLayout>
  );
}