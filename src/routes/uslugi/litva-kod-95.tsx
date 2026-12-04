import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { ServiceHubPage } from "@/components/pages/ServiceHubPage";
import { SERVICE_HUBS } from "@/i18n/service-hubs";
import { pageHead } from "@/lib/seo";

const hub = SERVICE_HUBS.ru["litva-kod-95"];

export const Route = createFileRoute("/uslugi/litva-kod-95")({
  head: () =>
    pageHead({
      title: hub.metaTitle,
      description: hub.metaDescription,
      path: "/uslugi/litva-kod-95",
      audience: "by",
    }),
  component: LitvaKod95Route,
});

function LitvaKod95Route() {
  return (
    <SiteLayout>
      <ServiceHubPage hubId="litva-kod-95" />
    </SiteLayout>
  );
}