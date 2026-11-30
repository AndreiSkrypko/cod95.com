import type { ServiceId } from "@/content/landing";
import articleBelarus from "@/assets/articles/article-belarus-varshava.webp";
import tachographCard from "@/assets/tachograph-card.webp";
import svcShortCalendar from "@/assets/svc-short-calendar.webp";
import svcLongClassroom from "@/assets/svc-long-classroom.webp";
import svcLtCertificate from "@/assets/svc-lt-certificate.webp";
import svcLtCertificate2 from "@/assets/svc-lt-certificate-2.webp";
import svcPlCard from "@/assets/svc-pl-card.webp";
import svcConsultHands from "@/assets/svc-consult-hands.webp";
import storyDocuments from "@/assets/story-documents.webp";
import consultOffice from "@/assets/consult-office.webp";
import heroTruck from "@/assets/hero-truck.webp";
import lifeBriefing from "@/assets/life-briefing.webp";
import lifeNight from "@/assets/life-night.webp";
import offerResidence from "@/assets/offer-residence.webp";
import storyHighway from "@/assets/story-highway.webp";

export type PageVisual = { src: string; alt: string };

export const PAGE_VISUALS = {
  about: { src: storyHighway, alt: "Ночная трасса из кабины тягача" },
  info: { src: lifeBriefing, alt: "Инструктаж перед практикой" },
  contacts: { src: offerResidence, alt: "Вечерняя улица у жилых домов" },
  zapis: { src: storyDocuments, alt: "Документы для записи на курс на столе" },
  thanks: { src: lifeNight, alt: "Ночной рейс по трассе" },
  catalog: { src: heroTruck, alt: "Тягач на вечерней трассе" },
  articles: { src: articleBelarus, alt: "Статьи BAZA: КОД 95, документы и подготовка в Польше" },
} as const satisfies Record<string, PageVisual>;

const SERVICE_VISUALS: Record<ServiceId, PageVisual> = {
  "short-course": { src: svcShortCalendar, alt: "Календарь курса — 5 дней занятий" },
  "long-course": { src: svcLongClassroom, alt: "Учебный класс длинного курса" },
  "code95-lt-short": { src: svcLtCertificate, alt: "Литовский сертификат КОД 95" },
  "code95-lt-long": { src: svcLtCertificate2, alt: "Литовский сертификат КОД 95 в папке с флагом" },
  "driver-card": { src: tachographCard, alt: "Карта водителя вставляется в тахограф" },
  "lt-retrain": { src: svcPlCard, alt: "Польская карта квалификации водителя" },
  consultations: { src: svcConsultHands, alt: "Консультант заполняет документы с клиентом" },
};

export function getServiceVisual(id: ServiceId): PageVisual {
  return SERVICE_VISUALS[id];
}
