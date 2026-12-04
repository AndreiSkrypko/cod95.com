import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { LegalDocumentPage } from "@/components/pages/LegalDocumentPage";

export const Route = createFileRoute("/regulamin-uslug")({
  component: TermsRoute,
});

function TermsRoute() {
  return (
    <SiteLayout>
      <LegalDocumentPage slug="regulamin-uslug" />
    </SiteLayout>
  );
}