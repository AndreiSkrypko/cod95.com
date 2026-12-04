import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { ServiceHubPage } from "@/components/pages/ServiceHubPage";

export const Route = createFileRoute("/uslugi/polska-kod-95")({
  head: () => ({
    meta: [
      { title: "Польский КОД 95 — BAZA" },
      {
        name: "description",
        content:
          "Короткий и длинный КОД 95 в Польше: очное обучение в учебном центре BAZA в Варшаве.",
      },
    ],
  }),
  component: PolskaKod95Route,
});

function PolskaKod95Route() {
  return (
    <SiteLayout>
      <ServiceHubPage hubId="polska-kod-95" />
    </SiteLayout>
  );
}