import { SITE_ORIGIN } from "@/lib/site";
import { PHONE_BY, PHONE_PL } from "@/i18n/locale";
import type { BreadcrumbItem } from "@/lib/breadcrumbs";
import { DEFAULT_OG_IMAGE, SEO_SITE_NAME } from "@/lib/seo";

const ORG_ID = `${SITE_ORIGIN}/#organization`;
const WEBSITE_ID = `${SITE_ORIGIN}/#website`;
const SCHOOL_ID = `${SITE_ORIGIN}/#educational-organization`;
const MINSK_ID = `${SITE_ORIGIN}/#office-minsk`;
const WARSAW_ID = `${SITE_ORIGIN}/#training-warsaw`;

export function globalSchemaGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: "BAZA",
        legalName: "AROXEN Sp. z o.o.",
        url: SITE_ORIGIN,
        email: "info@cod95.com",
        logo: `${SITE_ORIGIN}/brand/logo-baza-lockup.png`,
        areaServed: [
          { "@type": "Country", name: "Belarus" },
          { "@type": "Country", name: "Poland" },
          { "@type": "Country", name: "Ukraine" },
        ],
      },
      {
        "@type": "EducationalOrganization",
        "@id": SCHOOL_ID,
        name: "BAZA — учебный центр КОД 95",
        url: SITE_ORIGIN,
        parentOrganization: { "@id": ORG_ID },
        description:
          "Профессиональное обучение КОД 95 в Польше для водителей из Беларуси и других стран СНГ. Консультация и документы — в Минске.",
        address: {
          "@type": "PostalAddress",
          streetAddress: "ul. Wolska 84/86, lok. 217",
          addressLocality: "Warszawa",
          postalCode: "01-141",
          addressCountry: "PL",
        },
      },
      {
        "@type": "LocalBusiness",
        "@id": MINSK_ID,
        name: "BAZA — офис в Минске",
        description: "Консультации, проверка документов и запись на курс КОД 95 для водителей из Беларуси.",
        telephone: PHONE_BY.href.replace("tel:", ""),
        url: `${SITE_ORIGIN}/kontakty`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Minsk",
          addressCountry: "BY",
        },
        areaServed: { "@type": "Country", name: "Belarus" },
        parentOrganization: { "@id": ORG_ID },
      },
      {
        "@type": "LocalBusiness",
        "@id": WARSAW_ID,
        name: "BAZA — учебная база в Варшаве",
        description: "Очное обучение КОД 95 в Польше: короткий и длинный курс.",
        telephone: PHONE_PL.href.replace("tel:", ""),
        url: `${SITE_ORIGIN}/uslugi/polska-kod-95`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Warszawa",
          addressCountry: "PL",
        },
        parentOrganization: { "@id": ORG_ID },
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_ORIGIN,
        name: SEO_SITE_NAME,
        description:
          "КОД 95 в Польше для водителей из Беларуси: консультация в Минске, обучение в Варшаве.",
        publisher: { "@id": ORG_ID },
        inLanguage: ["ru", "pl", "uk"],
      },
    ],
  };
}

export function webPageSchema(input: {
  title: string;
  description: string;
  path: string;
}) {
  const url = `${SITE_ORIGIN}${input.path === "/" ? "/" : input.path}`;
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: input.title,
    description: input.description,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": SCHOOL_ID },
    inLanguage: "ru",
  };
}

export function breadcrumbSchema(items: BreadcrumbItem[], pageUrl: string) {
  const list = items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.label,
    ...(item.to ? { item: `${SITE_ORIGIN}${item.to}` } : {}),
  }));
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${pageUrl}#breadcrumb`,
    itemListElement: list,
  };
}

export function courseSchema(input: {
  name: string;
  description: string;
  path: string;
  providerName?: string;
}) {
  const url = `${SITE_ORIGIN}${input.path}`;
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: input.name,
    description: input.description,
    url,
    provider: {
      "@type": "Organization",
      name: input.providerName ?? "BAZA",
      sameAs: SITE_ORIGIN,
    },
    offers: {
      "@type": "Offer",
      url: `${SITE_ORIGIN}/zapis`,
      priceCurrency: "PLN",
      availability: "https://schema.org/InStock",
      category: "Professional driver training CODE 95",
    },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "onsite",
      location: {
        "@type": "Place",
        name: "Warszawa",
        address: { "@type": "PostalAddress", addressLocality: "Warszawa", addressCountry: "PL" },
      },
    },
  };
}

export function articleSchema(input: {
  headline: string;
  description: string;
  path: string;
  datePublished?: string;
  dateModified?: string;
}) {
  const url = `${SITE_ORIGIN}${input.path}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.headline,
    description: input.description,
    url,
    image: DEFAULT_OG_IMAGE,
    datePublished: input.datePublished ?? "2025-01-15",
    dateModified: input.dateModified ?? input.datePublished ?? "2025-01-15",
    author: { "@type": "Organization", name: "BAZA", url: SITE_ORIGIN },
    publisher: {
      "@type": "Organization",
      name: "BAZA",
      logo: { "@type": "ImageObject", url: `${SITE_ORIGIN}/brand/logo-baza-lockup.png` },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
  };
}

export function faqPageSchema(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}