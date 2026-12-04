import type { Locale } from "./messages";
import type { CatalogItem } from "./services-catalog";
import { SERVICES_CATALOG } from "./services-catalog";

export const SERVICE_HUB_IDS = ["polska-kod-95", "litva-kod-95"] as const;
export type ServiceHubId = (typeof SERVICE_HUB_IDS)[number];

export type ServiceHubCopy = {
  country: "pl" | "lt";
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  lead: string[];
  programsTitle: string;
  pickerTitle: string;
  pickerText: string;
  pickerCta: string;
  imageAlt: string;
};

const ru: Record<ServiceHubId, ServiceHubCopy> = {
  "polska-kod-95": {
    country: "pl",
    metaTitle: "Польский КОД 95 — обучение в Варшаве | BAZA",
    metaDescription:
      "Короткий и длинный КОД 95 в Польше: очное обучение в учебном центре BAZA в Варшаве, практика на тягаче, консультация и запись.",
    eyebrow: "Польские программы",
    title: "Польский КОД 95",
    lead: [
      "Обучение проводим в собственном учебном центре BAZA в Варшаве: периодическое обучение для действующих водителей и первоначальная квалификация для тех, кому нужен полный курс.",
      "Занятия на русском языке, практика на площадке и тягаче. Поможем проверить документы, подобрать программу и записаться — консультация в офисе в Минске или Варшаве.",
    ],
    programsTitle: "Варианты обучения в Польше",
    pickerTitle: "Не уверены, какой курс подойдёт?",
    pickerText: "Ответьте на несколько вопросов — предварительно определим короткий или длинный курс под вашу категорию.",
    pickerCta: "Подобрать курс",
    imageAlt: "Флаг Польши — программы КОД 95 в учебном центре BAZA",
  },
  "litva-kod-95": {
    country: "lt",
    metaTitle: "Литовский КОД 95 — программы и запись | BAZA",
    metaDescription:
      "Короткий и длинный КОД 95 в Литве: подбор программы, организация записи и сопровождение документов в учебном центре BAZA.",
    eyebrow: "Литовские программы",
    title: "Литовский КОД 95",
    lead: [
      "Помогаем подобрать программу периодического или первоначального обучения КОД 95 в Литве, разобраться в требованиях и организовать запись в соответствующий учебный центр.",
      "Гибкий график: онлайн-теория и короткая очная часть. Сопровождаем документы и подскажем последовательность шагов.",
    ],
    programsTitle: "Варианты обучения в Литве",
    pickerTitle: "Сравниваете Польшу и Литву?",
    pickerText: "На консультации разберём вашу ситуацию и подскажем, какой путь обучения имеет смысл именно для вас.",
    pickerCta: "Задать вопрос",
    imageAlt: "Флаг Литвы — программы КОД 95 через партнёрские центры",
  },
};

const pl: Record<ServiceHubId, ServiceHubCopy> = {
  "polska-kod-95": {
    country: "pl",
    metaTitle: "Polski kod 95 — szkolenie w Warszawie | BAZA",
    metaDescription:
      "Krótki i długi kod 95 w Polsce: szkolenie stacjonarne w ośrodku BAZA w Warszawie, praktyka na ciągniku, konsultacja i zapis.",
    eyebrow: "Polskie programy",
    title: "Polski kod 95",
    lead: [
      "Szkolenia prowadzimy we własnym ośrodku BAZA w Warszawie: szkolenie okresowe dla kierowców z kwalifikacją oraz kwalifikacja wstępna, gdy potrzebny jest pełny kurs.",
      "Zajęcia w języku rosyjskim, praktyka na placu i ciągniku. Pomożemy sprawdzić dokumenty, dobrać program i zapisać się — konsultacja w Mińsku lub Warszawie.",
    ],
    programsTitle: "Warianty szkolenia w Polsce",
    pickerTitle: "Nie wiesz, który kurs pasuje?",
    pickerText: "Odpowiedz na kilka pytań — wstępnie określimy krótki lub długi kurs pod twoją kategorię.",
    pickerCta: "Dobierz kurs",
    imageAlt: "Flaga Polski — programy kodu 95 w ośrodku BAZA",
  },
  "litva-kod-95": {
    country: "lt",
    metaTitle: "Litewski kod 95 — programy i zapis | BAZA",
    metaDescription:
      "Krótki i długi kod 95 na Litwie: dobór programu, organizacja zapisu i pomoc w dokumentach w centrum BAZA.",
    eyebrow: "Litewskie programy",
    title: "Litewski kod 95",
    lead: [
      "Pomagamy dobrać program szkolenia okresowego lub wstępnego KOD 95 na Litwie, rozwiązać wymagania i zorganizować zapis w odpowiednim ośrodku.",
      "Elastyczny grafik: teoria online i krótki etap stacjonarny. Towarzyszymy w dokumentach i podpowiadamy kolejne kroki.",
    ],
    programsTitle: "Warianty szkolenia na Litwie",
    pickerTitle: "Porównujesz Polskę i Litwę?",
    pickerText: "Na konsultacji omówimy twoją sytuację i podpowiemy, która ścieżka szkolenia ma sens w twoim przypadku.",
    pickerCta: "Zadaj pytanie",
    imageAlt: "Flaga Litwy — programy kodu 95 przez partnerskie centra",
  },
};

const uk: Record<ServiceHubId, ServiceHubCopy> = {
  "polska-kod-95": {
    country: "pl",
    metaTitle: "Польський КОД 95 — навчання у Варшаві | BAZA",
    metaDescription:
      "Короткий і довгий КОД 95 у Польщі: очне навчання в навчальному центрі BAZA у Варшаві, практика на тягачі, консультація та запис.",
    eyebrow: "Польські програми",
    title: "Польський КОД 95",
    lead: [
      "Навчання проводимо у власному навчальному центрі BAZA у Варшаві: періодичне навчання для діючих водіїв і початкова кваліфікація для тих, кому потрібен повний курс.",
      "Заняття російською, практика на майданчику та тягачі. Допоможемо перевірити документи, підібрати програму й записатися — консультація в офісі в Мінську або Варшаві.",
    ],
    programsTitle: "Варіанти навчання в Польщі",
    pickerTitle: "Не впевнені, який курс підійде?",
    pickerText: "Дайте відповіді на кілька запитань — попередньо визначимо короткий чи довгий курс під вашу категорію.",
    pickerCta: "Підібрати курс",
    imageAlt: "Прапор Польщі — програми КОД 95 у навчальному центрі BAZA",
  },
  "litva-kod-95": {
    country: "lt",
    metaTitle: "Литовський КОД 95 — програми та запис | BAZA",
    metaDescription:
      "Короткий і довгий КОД 95 у Литві: підбір програми, організація запису та супровід документів у навчальному центрі BAZA.",
    eyebrow: "Литовські програми",
    title: "Литовський КОД 95",
    lead: [
      "Допомагаємо підібрати програму періодичного або початкового навчання КОД 95 у Литві, розібратися у вимогах і організувати запис до відповідного навчального центру.",
      "Гнучкий графік: онлайн-теорія та коротка очна частина. Супроводжуємо документи й підкажемо послідовність кроків.",
    ],
    programsTitle: "Варіанти навчання в Литві",
    pickerTitle: "Порівнюєте Польщу й Литву?",
    pickerText: "На консультації розберемо вашу ситуацію й підкажемо, який шлях навчання має сенс саме для вас.",
    pickerCta: "Задати питання",
    imageAlt: "Прапор Литви — програми КОД 95 через партнерські центри",
  },
};

export const SERVICE_HUBS: Record<Locale, Record<ServiceHubId, ServiceHubCopy>> = { ru, pl, uk };

export function isServiceHubId(id: string): id is ServiceHubId {
  return (SERVICE_HUB_IDS as readonly string[]).includes(id);
}

export function getHubPrograms(locale: Locale, hubId: ServiceHubId): CatalogItem[] {
  const country = SERVICE_HUBS[locale][hubId].country;
  return SERVICES_CATALOG[locale].categories
    .flatMap((category) => category.items)
    .filter((item) => item.country === country);
}