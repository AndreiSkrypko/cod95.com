import { initAnalytics } from "@/lib/analytics";
import { BITRIX_CALL_TRACKER } from "@/lib/bitrix";

let marketingStarted = false;

/** Bitrix call tracker + web analytics (after cookie consent or prior accept). */
export function ensureMarketingScripts() {
  if (typeof document === "undefined" || marketingStarted) return;
  marketingStarted = true;

  if (!document.querySelector('script[data-b24-call-tracker="1"]')) {
    const script = document.createElement("script");
    script.async = true;
    script.dataset.b24CallTracker = "1";
    script.src = `${BITRIX_CALL_TRACKER}?${Math.floor(Date.now() / 60000)}`;
    document.head.appendChild(script);
  }

  initAnalytics();
}