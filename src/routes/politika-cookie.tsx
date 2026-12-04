import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { LegalDocumentPage } from "@/components/pages/LegalDocumentPage";

export const Route = createFileRoute("/politika-cookie")({
  component: CookieRoute,
});

function CookieRoute() {
  return (
    <SiteLayout>
      <LegalDocumentPage slug="politika-cookie" />
    </SiteLayout>
  );
}