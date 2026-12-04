import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { LegalDocumentPage } from "@/components/pages/LegalDocumentPage";
import { LEGAL_COPY } from "@/i18n/legal-copy";
import { pageHead } from "@/lib/seo";

const doc = LEGAL_COPY.ru.documents["regulamin-uslug"];

export const Route = createFileRoute("/regulamin-uslug")({
  head: () =>
    pageHead({
      title: doc.metaTitle,
      description: doc.metaDescription,
      path: "/regulamin-uslug",
      audience: "by",
    }),
  component: TermsRoute,
});

function TermsRoute() {
  return (
    <SiteLayout>
      <LegalDocumentPage slug="regulamin-uslug" />
    </SiteLayout>
  );
}