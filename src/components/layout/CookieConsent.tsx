import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/i18n/locale";
import { ensureMarketingScripts } from "@/lib/marketing";

const STORAGE_KEY = "baza_cookie_consent_v1";

function hasConsent(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

export function CookieConsent() {
  const { m } = useLocale();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (hasConsent()) {
      ensureMarketingScripts();
      return;
    }
    setVisible(true);
  }, []);

  const accept = () => {
    try {
      localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* storage optional */
    }
    ensureMarketingScripts();
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-labelledby="cookie-consent-title"
      className="fixed inset-x-0 bottom-0 z-[90] border-t border-border bg-surface/95 p-4 shadow-lift backdrop-blur-md md:p-5"
    >
      <div className="container-page flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <p id="cookie-consent-title" className="max-w-2xl text-sm text-muted-foreground">
          {m.cookie.banner}{" "}
          <Link
            to="/politika-cookie"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            {m.cookie.policyLink}
          </Link>
        </p>
        <Button type="button" variant="hero" size="lg" className="shrink-0" onClick={accept}>
          {m.cookie.accept}
        </Button>
      </div>
    </div>
  );
}