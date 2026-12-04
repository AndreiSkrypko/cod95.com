import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { LegalDocumentPage } from "@/components/pages/LegalDocumentPage";

export const Route = createFileRoute("/politika-konfidencialnosti")({
  component: PrivacyRoute,
});

function PrivacyRoute() {
  return (
    <SiteLayout>
      <LegalDocumentPage slug="politika-konfidencialnosti" />
    </SiteLayout>
  );
}