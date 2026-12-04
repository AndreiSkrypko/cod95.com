import { ARTICLES } from "@/content/articles";
import { SERVICES } from "@/content/landing";
import { SERVICE_HUB_IDS } from "@/i18n/service-hubs";
import { LEGAL_PAGE_SLUGS } from "@/i18n/legal-copy";

export type SitemapEntry = {
  path: string;
  changefreq: "weekly" | "monthly" | "yearly";
  priority: number;
};

const STATIC_MAIN: SitemapEntry[] = [
  { path: "/", changefreq: "weekly", priority: 1 },
  { path: "/o-nas", changefreq: "monthly", priority: 0.85 },
  { path: "/informaciya", changefreq: "monthly", priority: 0.85 },
  { path: "/uslugi", changefreq: "weekly", priority: 0.9 },
  { path: "/statyi", changefreq: "weekly", priority: 0.8 },
  { path: "/kontakty", changefreq: "monthly", priority: 0.8 },
  { path: "/zapis", changefreq: "monthly", priority: 0.75 },
];

export function getSitemapEntries(): SitemapEntry[] {
  const hubs = SERVICE_HUB_IDS.map(
    (id): SitemapEntry => ({
      path: `/uslugi/${id}`,
      changefreq: "monthly",
      priority: 0.8,
    }),
  );
  const services = SERVICES.map(
    (s): SitemapEntry => ({
      path: `/uslugi/${s.id}`,
      changefreq: "monthly",
      priority: 0.75,
    }),
  );
  const articles = ARTICLES.map(
    (a): SitemapEntry => ({
      path: `/statyi/${a.slug}`,
      changefreq: "monthly",
      priority: 0.65,
    }),
  );
  const legal: SitemapEntry[] = [
    { path: "/pravovaya-informaciya", changefreq: "yearly", priority: 0.4 },
    ...LEGAL_PAGE_SLUGS.map((slug) => ({
      path: `/${slug}`,
      changefreq: "yearly" as const,
      priority: 0.35,
    })),
  ];

  return [...STATIC_MAIN, ...hubs, ...services, ...articles, ...legal];
}