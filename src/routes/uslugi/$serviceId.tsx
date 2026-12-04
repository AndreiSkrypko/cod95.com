import { createFileRoute, notFound } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { ServiceDetailPage } from "@/components/pages/ServiceDetailPage";
import type { ServiceId } from "@/content/landing";
import { getServiceById, isServiceId } from "@/content/servicePages";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/uslugi/$serviceId")({
  beforeLoad: ({ params }) => {
    if (!isServiceId(params.serviceId)) throw notFound();
  },
  head: ({ params }) => {
    const service = isServiceId(params.serviceId) ? getServiceById(params.serviceId) : undefined;
    const title = service ? `${service.title} — BAZA` : "Услуга — BAZA";
    const description = service?.text ?? "";
    return pageHead({
      title,
      description,
      path: `/uslugi/${params.serviceId}`,
      audience: "by",
    });
  },
  component: ServiceRoute,
});

function ServiceRoute() {
  const { serviceId } = Route.useParams();
  const service = getServiceById(serviceId as ServiceId);
  if (!service) throw notFound();
  return (
    <SiteLayout>
      <ServiceDetailPage service={service} />
    </SiteLayout>
  );
}
