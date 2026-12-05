import type { ServiceId } from "@/content/landing";

import { SITE_ORIGIN } from "@/lib/site";

/** CRM portal (same as taxocard.by embedded forms). */
export const BITRIX_DOMAIN = "b24-90sm2q.bitrix24.by";

/** Bitrix CRM-формы принимают `from` только с разрешённых доменов (cod95.com в портале). */
export function canonicalLeadPageUrl(href: string): string {
  try {
    const url = new URL(href);
    if (/^(localhost|127\.0\.0\.1)$/i.test(url.hostname)) {
      return SITE_ORIGIN;
    }
  } catch {
    return SITE_ORIGIN;
  }

  try {
    const url = new URL(href);
    if (url.hostname.endsWith(".vercel.app") || url.hostname !== "cod95.com") {
      return `${SITE_ORIGIN}${url.pathname}${url.search}${url.hash}`;
    }
    return href;
  } catch {
    return SITE_ORIGIN;
  }
}

export const BITRIX_CALL_TRACKER = "https://cdn-ru.bitrix24.by/b27507608/crm/tag/call.tracker.js";

export type BitrixFormKey =
  | "consult"
  | "cost"
  | "promo"
  | "course"
  | "delivery"
  | "application"
  | "pricing"
  | "employment"
  | "otherA"
  | "otherB";

export const BITRIX_FORMS: Record<BitrixFormKey, { id: number; sec: string; loader: string }> = {
  consult: { id: 1, sec: "edorcb", loader: "/assets/bitrix/crm/form/loader_1.js" },
  cost: { id: 7, sec: "7z7rba", loader: "/assets/bitrix/crm/form/loader_7.js" },
  promo: { id: 9, sec: "d5iuyz", loader: "/assets/bitrix/crm/form/loader_9.js" },
  course: { id: 11, sec: "mdyvzm", loader: "/assets/bitrix/crm/form/loader_11.js" },
  delivery: { id: 13, sec: "s4p1io", loader: "/assets/bitrix/crm/form/loader_13.js" },
  application: { id: 17, sec: "vqtplx", loader: "/assets/bitrix/crm/form/loader_17.js" },
  pricing: { id: 15, sec: "63g1ck", loader: "/assets/bitrix/crm/form/loader_15.js" },
  otherA: { id: 19, sec: "jwdns1", loader: "/assets/bitrix/crm/form/loader_19.js" },
  otherB: { id: 21, sec: "44b55v", loader: "/assets/bitrix/crm/form/loader_21.js" },
  employment: { id: 23, sec: "vglqhi", loader: "/assets/bitrix/crm/form/loader_23.js" },
};

const COURSE_SERVICE_IDS = new Set<ServiceId>([
  "short-course",
  "long-course",
  "code95-lt-short",
  "code95-lt-long",
  "lt-retrain",
]);

/** Which CRM form to use for a BAZA service (default: общая заявка). */
export function resolveBitrixFormKey(serviceId: string): BitrixFormKey {
  if (COURSE_SERVICE_IDS.has(serviceId as ServiceId)) return "course";
  return "application";
}

export type LeadPayload = {
  name: string;
  phone: string;
  serviceLabel: string;
  comment?: string;
  pageUrl: string;
  locale?: string;
  utm?: string;
};

export { submitBitrixLead } from "@/lib/bitrix-api";

const loadedLoaders = new Set<string>();

/** Loads Bitrix click-form embed (same loaders as taxocard.by). */
export function ensureBitrixLoader(loaderPath: string): void {
  if (typeof document === "undefined" || loadedLoaders.has(loaderPath)) return;
  loadedLoaders.add(loaderPath);

  const sibling = document.querySelector(`script[data-b24-loader="${loaderPath}"]`);
  if (sibling) return;

  const script = document.createElement("script");
  script.async = true;
  script.dataset.b24Loader = loaderPath;
  script.src = `${loaderPath}?${Math.floor(Date.now() / 180000)}`;
  document.head.appendChild(script);
}

/** Preload one embed (e.g. before opening Bitrix popup). Avoid loading all loaders at once. */
export function preloadBitrixForm(formKey: BitrixFormKey): void {
  ensureBitrixLoader(BITRIX_FORMS[formKey].loader);
}
