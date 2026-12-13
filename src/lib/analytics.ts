/** Optional GA4 / Yandex Metrika — enabled only after cookie consent and when env IDs are set. */

const GA_ID = import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined;
const YM_ID = import.meta.env.VITE_YM_COUNTER_ID as string | undefined;

let initialized = false;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    ym?: (counterId: number, method: string, ...args: unknown[]) => void;
  }
}

function injectScript(src: string, id: string) {
  if (document.getElementById(id)) return;
  const script = document.createElement("script");
  script.id = id;
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}

export function initAnalytics() {
  if (initialized || typeof window === "undefined") return;
  initialized = true;

  if (GA_ID?.trim()) {
    injectScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`, "ga4-js");
    window.dataLayer = window.dataLayer ?? [];
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer!.push(args);
    };
    window.gtag("js", new Date());
    window.gtag("config", GA_ID, { send_page_view: true });
  }

  const ymNum = YM_ID ? Number.parseInt(YM_ID, 10) : NaN;
  if (Number.isFinite(ymNum)) {
    injectScript("https://mc.yandex.ru/metrika/tag.js", "ym-js");
    const started = Date.now();
    const waitYm = () => {
      if (typeof window.ym === "function") {
        window.ym(ymNum, "init", {
          clickmap: true,
          trackLinks: true,
          accurateTrackBounce: true,
          webvisor: false,
        });
        return;
      }
      if (Date.now() - started < 10_000) window.setTimeout(waitYm, 120);
    };
    waitYm();
  }
}

export type AnalyticsEvent =
  | "phone_click"
  | "lead_submit"
  | "bitrix_open"
  | "booking_open"
  | "zapis_view"
  | "whatsapp_click"
  | "messenger_click";

export function trackEvent(name: AnalyticsEvent, params?: Record<string, string>) {
  if (typeof window === "undefined" || !initialized) return;

  if (GA_ID && window.gtag) {
    window.gtag("event", name, params ?? {});
  }

  const ymNum = YM_ID ? Number.parseInt(YM_ID, 10) : NaN;
  if (Number.isFinite(ymNum) && window.ym) {
    window.ym(ymNum, "reachGoal", name, params ?? {});
  }
}