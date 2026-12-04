import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { ServiceHubPage } from "@/components/pages/ServiceHubPage";

export const Route = createFileRoute("/uslugi/litva-kod-95")({
  head: () => ({
    meta: [
      { title: "Литовский КОД 95 — BAZA" },
      {
        name: "description",
        content: "Короткий и длинный КОД 95 в Литве: подбор программы и сопровождение записи в BAZA.",
      },
    ],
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