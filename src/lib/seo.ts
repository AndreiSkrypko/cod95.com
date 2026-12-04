import { SITE_ORIGIN } from "@/lib/site";

export const SEO_SITE_NAME = "BAZA — КОД 95";
export const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}/og-default.webp`;

export type OgType = "website" | "article";

export type PageSeoInput = {
  title: string;
  description: string;
  /** Pathname with leading slash, e.g. `/kontakty` */
  path?: string;
  image?: string;
  imageAlt?: string;
  type?: OgType;
  noindex?: boolean;
  /** Primary audience: Belarus (ru), Poland (pl), Ukraine (uk) */
  audience?: "by" | "pl" | "ua";
};

function canonicalUrl(path: string) {
  if (!path || path === "/") return `${SITE_ORIGIN}/`;
  return `${SITE_ORIGIN}${path.startsWith("/") ? path : `/${path}`}`;
}

function geoMeta(audience: PageSeoInput["audience"]) {
  if (audience === "pl") {
    return [
      { name: "geo.region", content: "PL-MZ" },
      { name: "geo.placename", content: "Warszawa" },
      { name: "geo.position", content: "52.2297;21.0122" },
      { name: "ICBM", content: "52.2297, 21.0122" },
    ] as const;
  }
  if (audience === "ua") {
    return [{ name: "geo.country", content: "UA" }] as const;
  }
  return [
    { name: "geo.region", content: "BY-MI" },
    { name: "geo.placename", content: "Minsk" },
    { name: "geo.position", content: "53.9006;27.5590" },
    { name: "ICBM", content: "53.9006, 27.5590" },
    { name: "geo.country", content: "BY" },
  ] as const;
}

function ogLocale(audience: PageSeoInput["audience"]) {
  if (audience === "pl") return "pl_PL";
  if (audience === "ua") return "uk_UA";
  return "ru_RU";
}

/** Meta + canonical link for TanStack Router `head()`. */
export function pageHead(input: PageSeoInput) {
  const path = input.path ?? "/";
  const canonical = canonicalUrl(path);
  const image = input.image ?? DEFAULT_OG_IMAGE;
  const type = input.type ?? "website";
  const audience = input.audience ?? "by";

  const meta: Array<
    | { title: string }
    | { name: string; content: string }
    | { property: string; content: string }
  > = [
    { title: input.title },
    { name: "description", content: input.description },
    ...(input.noindex
      ? [{ name: "robots", content: "noindex, nofollow" } as const]
      : [{ name: "robots", content: "index, follow, max-image-preview:large" } as const]),
    ...geoMeta(audience),
    ...(audience === "by" ? [{ name: "content-language", content: "ru-BY" } as const] : []),
    { name: "author", content: "BAZA" },
    { property: "og:site_name", content: SEO_SITE_NAME },
    { property: "og:title", content: input.title },
    { property: "og:description", content: input.description },
    { property: "og:type", content: type },
    { property: "og:url", content: canonical },
    { property: "og:image", content: image },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: input.imageAlt ?? input.title },
    { property: "og:locale", content: ogLocale(audience) },
    { property: "og:locale:alternate", content: "pl_PL" },
    { property: "og:locale:alternate", content: "uk_UA" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: input.title },
    { name: "twitter:description", content: input.description },
    { name: "twitter:image", content: image },
  ];

  return {
    meta,
    links: [{ rel: "canonical", href: canonical }],
  };
}

export function applyDocumentMeta(input: PageSeoInput) {
  if (typeof document === "undefined") return;
  const { meta, links } = pageHead(input);
  for (const entry of meta) {
    if ("title" in entry) {
      document.title = entry.title;
      continue;
    }
    if ("name" in entry) {
      setMetaAttr("name", entry.name, entry.content);
    } else if ("property" in entry) {
      setMetaAttr("property", entry.property, entry.content);
    }
  }
  const canonical = links[0]?.href;
  if (canonical) {
    let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.appendChild(link);
    }
    link.href = canonical;
  }
}

function setMetaAttr(attr: "name" | "property", key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}