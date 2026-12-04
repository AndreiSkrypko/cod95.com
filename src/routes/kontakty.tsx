import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { ContactsPageContent } from "@/components/pages/ContactsPageContent";
import { useDocumentMeta } from "@/i18n/document";
import { useLocale } from "@/i18n/locale";
import { PAGES } from "@/i18n/pages-copy";
import { pageHead } from "@/lib/seo";

const copy = PAGES.ru.meta;

export const Route = createFileRoute("/kontakty")({
  head: () =>
    pageHead({
      title: copy.contactsTitle,
      description:
        "Контакты BAZA в Минске и Варшаве: телефон для водителей из Беларуси, график работы, заявка на консультацию по КОД 95.",
      path: "/kontakty",
      audience: "by",
    }),
  component: ContactsRoute,
});

function ContactsRoute() {
  return (
    <SiteLayout>
      <ContactsPage />
    </SiteLayout>
  );
}

function ContactsPage() {
  const { locale } = useLocale();
  const copy = PAGES[locale];
  useDocumentMeta(copy.meta.contactsTitle, copy.meta.contactsDescription, {
    path: "/kontakty",
    audience: "by",
  });
  return <ContactsPageContent />;
}
