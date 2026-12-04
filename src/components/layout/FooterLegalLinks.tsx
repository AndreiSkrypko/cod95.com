import { Link } from "@tanstack/react-router";
import { LEGAL_COPY } from "@/i18n/legal-copy";
import { useLocale } from "@/i18n/locale";

export function FooterLegalLinks() {
  const { locale } = useLocale();
  const hub = LEGAL_COPY[locale].hub;

  return (
    <nav
      aria-label={hub.title}
      className="container-page border-t border-border py-6"
    >
      <ul className="flex flex-col gap-2 text-sm sm:flex-row sm:flex-wrap sm:gap-x-6 sm:gap-y-2">
        <li>
          <Link
            to="/pravovaya-informaciya"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            {hub.title}
          </Link>
        </li>
        {hub.links.map((link) => (
          <li key={link.slug}>
            <Link
              to={
                link.slug === "politika-konfidencialnosti"
                  ? "/politika-konfidencialnosti"
                  : link.slug === "regulamin-uslug"
                    ? "/regulamin-uslug"
                    : "/politika-cookie"
              }
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.title}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}