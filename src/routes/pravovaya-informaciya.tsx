import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { LegalHubPage } from "@/components/pages/LegalHubPage";

export const Route = createFileRoute("/pravovaya-informaciya")({
  component: LegalHubRoute,
});

function LegalHubRoute() {
  return (
    <SiteLayout>
      <LegalHubPage />
    </SiteLayout>
  );
}