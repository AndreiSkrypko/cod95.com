/** First-touch UTM capture: saved once per browser session, attached to every lead. */
const STORAGE_KEY = "baza_utm";
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid"];

function readFromUrl(): Record<string, string> {
  if (typeof window === "undefined") return {};
  const params = new URLSearchParams(window.location.search);
  const out: Record<string, string> = {};
  for (const key of UTM_KEYS) {
    const value = params.get(key);
    if (value) out[key] = value.slice(0, 120);
  }
  return out;
}

export function getUtmTags(): Record<string, string> {
  if (typeof window === "undefined") return {};
  try {
    const cached = window.sessionStorage.getItem(STORAGE_KEY);
    if (cached) return JSON.parse(cached) as Record<string, string>;
  } catch {
    /* storage optional */
  }
  const fresh = readFromUrl();
  if (Object.keys(fresh).length > 0) {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    } catch {
      /* storage optional */
    }
  }
  return fresh;
}

export function formatUtmTags(tags: Record<string, string>): string {
  return Object.entries(tags)
    .map(([k, v]) => `${k}=${v}`)
    .join(", ");
}

// Capture on load, before client-side navigation strips the query string.
getUtmTags();
