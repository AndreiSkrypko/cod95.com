import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { HomePage } from "@/components/landing/HomePage";
import { pageHead } from "@/lib/seo";
import heroLcp from "@/assets/hero-globe-baza.webp";

const TITLE = "КОД 95 в Польше для водителей из Беларуси — BAZA | Минск и Варшава";
const DESCRIPTION =
  "Обучение КОД 95 в Варшаве для водителей из Беларуси и СНГ: консультация и документы в офисе BAZA в Минске, короткий и длинный курс, запись онлайн.";

export const Route = createFileRoute("/")({
  head: () => {
    const head = pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/",
      imageAlt: "BAZA — обучение КОД 95 в Польше для водителей из Беларуси",
      audience: "by",
    });
    return {
      ...head,
      links: [
        ...head.links,
        { rel: "preload", as: "image", href: heroLcp, fetchPriority: "high" },
      ],
    };
  },
  component: Index,
});

function Index() {
  return (
    <SiteLayout>
      <HomePage />
    </SiteLayout>
  );
}