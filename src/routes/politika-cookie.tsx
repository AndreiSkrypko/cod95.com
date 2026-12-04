import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { LegalDocumentPage } from "@/components/pages/LegalDocumentPage";
import { LEGAL_COPY } from "@/i18n/legal-copy";
import { pageHead } from "@/lib/seo";

const doc = LEGAL_COPY.ru.documents["politika-cookie"];

export const Route = createFileRoute("/politika-cookie")({
  head: () =>
    pageHead({
      title: doc.metaTitle,
      description: doc.metaDescription,
      path: "/politika-cookie",
      audience: "by",
    }),
  component: CookieRoute,
});

function CookieRoute() {
  return (
    <SiteLayout>
      <LegalDocumentPage slug="politika-cookie" />
    </SiteLayout>
  );
}