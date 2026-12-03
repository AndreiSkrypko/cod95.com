import type { ServiceId } from "@/content/landing";
import type { Locale } from "./messages";

export type CatalogAction = { kind: "service"; serviceId: ServiceId } | { kind: "book" };

export type CatalogItem = {
  title: string;
  subtitle: string;
  // One-line teaser for compact cards; full text stays in body.
  short: string;
  country?: "pl" | "lt" | "lt-pl";
  body: string[];
  cta: string;
  action: CatalogAction;
};

export type CatalogCategory = {
  title: string;
  items: CatalogItem[];
};

export type ServicesCatalogCopy = {
  eyebrow: string;
  title: string;
  intro: string[];
  categories: CatalogCategory[];
  legalTitle: string;
  legal: string[];
};

const ru: ServicesCatalogCopy = {
  eyebrow: "НАШИ УСЛУГИ",
  title: "Профессиональная подготовка и поддержка водителей",
  intro: [
    "В учебном центре BAZA вы можете подобрать программу КОД 95, пройти профессиональное обучение в Польше и получить консультацию по вопросам подготовки к работе водителем в ЕС.",
  ],
  categories: [
    {
      title: "Профессиональное обучение КОД 95",
      items: [
        {
          title: "Польский короткий КОД 95",
          subtitle: "Периодическое обучение",
          body: [
            "Программа для водителей, которым необходимо пройти периодическое обучение в Польше. Поможем проверить квалификацию, разобраться в требованиях и подготовиться к занятиям.",
          ],
          country: "pl",
          short: "Периодическое обучение в Польше для действующих водителей.",
          cta: "Узнать стоимость",
          action: { kind: "service", serviceId: "short-course" },
        },
        {
          title: "Польский длинный КОД 95",
          subtitle: "Первоначальная профессиональная квалификация",
          body: [
            "Программа для водителей, которым необходимо получить первоначальную профессиональную квалификацию. Теоретическая и практическая подготовка в нашем учебном центре.",
          ],
          country: "pl",
          short: "Первичная квалификация в Польше: теория и практика в учебном центре.",
          cta: "Узнать стоимость",
          action: { kind: "service", serviceId: "long-course" },
        },
        {
          title: "Литовский короткий КОД 95",
          subtitle: "Периодическое обучение в Литве",
          body: [
            "Помогаем подобрать подходящую программу периодического обучения КОД 95 в Литве, разобраться в требованиях и организовать запись в соответствующий учебный центр.",
          ],
          country: "lt",
          short: "Периодическое обучение КОД 95 в Литве, организация записи.",
          cta: "Узнать стоимость",
          action: { kind: "service", serviceId: "code95-lt-short" },
        },
        {
          title: "Литовский длинный КОД 95",
          subtitle: "Первоначальная квалификация в Литве",
          body: [
            "Консультируем по программам первоначальной профессиональной квалификации в Литве, условиям участия и необходимым документам. Помогаем организовать обучение в соответствующем учебном центре.",
          ],
          country: "lt",
          short: "Первичная квалификация в Литве: консультация и сопровождение.",
          cta: "Узнать стоимость",
          action: { kind: "service", serviceId: "code95-lt-long" },
        },
      ],
    },
    {
      title: "Дополнительные услуги для водителей",
      items: [
        {
          title: "Литовский КОД 95 → Польский КОД 95",
          subtitle: "Консультация и сопровождение оформления",
          body: [
            "У вас уже есть литовский КОД 95, но необходим польский? Поможем проверить имеющиеся документы, разобраться в требованиях и определить возможность оформления польских документов на основании квалификации, полученной в Литве.",
            "Консультируем по процедуре, помогаем подготовить документы и сопровождаем подачу заявления в соответствующий польский орган. Возможность и порядок оформления определяются индивидуально.",
          ],
          country: "lt-pl",
          short: "Оформление польского КОД 95 на основании литовской квалификации.",
          cta: "Узнать условия",
          action: { kind: "service", serviceId: "lt-retrain" },
        },
        {
          title: "Карта водителя для тахографа",
          subtitle: "Помощь с подготовкой и подачей заявления",
          body: [
            "Консультируем по требованиям к получению карты водителя для цифрового тахографа.",
            "Помогаем подготовить и проверить документы, заполнить заявление и пройти предусмотренные этапы подачи через официальный сервис Info-Car (PWPW).",
          ],
          short: "Подготовка и подача заявления на карту водителя через Info-Car.",
          cta: "Задать вопрос",
          action: { kind: "service", serviceId: "driver-card" },
        },
      ],
    },
    {
      title: "Дополнительная поддержка водителей",
      items: [
        {
          title: "Консультации по профессиональным вопросам",
          subtitle: "Помощь в выборе следующих шагов",
          body: [
            "Не знаете, какие документы необходимы для работы водителем в Польше? Поможем разобраться в требованиях, последовательности действий и возможных вариантах решения вопроса.",
            "По вопросам, требующим специальной юридической, миграционной или бухгалтерской квалификации, рекомендуем обращаться к соответствующим специалистам.",
          ],
          short: "Разбор документов и следующих шагов для работы водителем в Польше.",
          cta: "Задать вопрос",
          action: { kind: "service", serviceId: "consultations" },
        },
      ],
    },
  ],
  legalTitle: "Информация об услугах",
  legal: [
    "Учебный центр BAZA — независимый центр профессионального обучения водителей, консультирования и сопровождения оформления документов.",
    "Обучение в Польше проводится в рамках программ учебного центра BAZA. Обучение в Литве организуется через соответствующие учебные организации — учебный центр BAZA не проводит литовские программы на своей площадке.",
    "Учебный центр BAZA не является государственным органом и не выдаёт официальные государственные документы. Решения о выдаче, обмене или признании документов принимают уполномоченные органы и организации.",
    "Возможность оформления документов определяется индивидуально и не гарантирует положительного решения.",
  ],
};

const pl: ServicesCatalogCopy = {
  ...ru,
  eyebrow: "NASZE USŁUGI",
  title: "Profesjonalne przygotowanie i wsparcie kierowców",
  intro: [
    "W ośrodku szkoleniowym BAZA możesz dobrać program KOD 95, przejść szkolenie w Polsce i uzyskać konsultację w sprawie pracy kierowcy w UE.",
  ],
  categories: [
    {
      title: "Profesjonalne szkolenie KOD 95",
      items: [
        {
          title: "Polski krótki KOD 95",
          subtitle: "Szkolenie okresowe",
          body: [
            "Program dla kierowców, którzy muszą odbyć szkolenie okresowe w Polsce. Pomożemy sprawdzić kwalifikację, zrozumieć wymagania i przygotować się do zajęć.",
          ],
          country: "pl",
          short: "Szkolenie okresowe w Polsce dla czynnych kierowców.",
          cta: "Sprawdź cenę",
          action: { kind: "service", serviceId: "short-course" },
        },
        {
          title: "Polski długi KOD 95",
          subtitle: "Kwalifikacja wstępna",
          body: [
            "Program dla kierowców, którzy muszą uzyskać kwalifikację wstępną. Przygotowanie teoretyczne i praktyczne w naszym ośrodku szkoleniowym.",
          ],
          country: "pl",
          short: "Kwalifikacja wstępna w Polsce: teoria i praktyka w ośrodku.",
          cta: "Sprawdź cenę",
          action: { kind: "service", serviceId: "long-course" },
        },
        {
          title: "Litewski krótki KOD 95",
          subtitle: "Szkolenie okresowe na Litwie",
          body: [
            "Pomagamy dobrać odpowiedni program szkolenia okresowego KOD 95 na Litwie, zrozumieć wymagania i zorganizować zapis do właściwego ośrodka szkoleniowego.",
          ],
          country: "lt",
          short: "Szkolenie okresowe KOD 95 na Litwie, organizacja zapisu.",
          cta: "Sprawdź cenę",
          action: { kind: "service", serviceId: "code95-lt-short" },
        },
        {
          title: "Litewski długi KOD 95",
          subtitle: "Kwalifikacja wstępna na Litwie",
          body: [
            "Doradzamy w zakresie programów kwalifikacji wstępnej na Litwie, warunków udziału i wymaganych dokumentów. Pomagamy zorganizować szkolenie we właściwym ośrodku.",
          ],
          country: "lt",
          short: "Kwalifikacja wstępna na Litwie: konsultacja i wsparcie.",
          cta: "Sprawdź cenę",
          action: { kind: "service", serviceId: "code95-lt-long" },
        },
      ],
    },
    {
      title: "Dodatkowe usługi dla kierowców",
      items: [
        {
          title: "Litewski KOD 95 → Polski KOD 95",
          subtitle: "Konsultacja i wsparcie w formalnościach",
          body: [
            "Masz już litewski KOD 95, ale potrzebujesz polskiego? Pomożemy sprawdzić posiadane dokumenty, zrozumieć wymagania i ustalić możliwość uzyskania polskich dokumentów na podstawie kwalifikacji zdobytej na Litwie.",
            "Doradzamy w sprawie procedury, pomagamy przygotować dokumenty i wspieramy przy złożeniu wniosku do właściwego polskiego urzędu. Możliwość i tryb formalności ustalane są indywidualnie.",
          ],
          country: "lt-pl",
          short: "Polski KOD 95 na podstawie litewskiej kwalifikacji.",
          cta: "Sprawdź warunki",
          action: { kind: "service", serviceId: "lt-retrain" },
        },
        {
          title: "Karta kierowcy do tachografu",
          subtitle: "Pomoc w przygotowaniu i złożeniu wniosku",
          body: [
            "Doradzamy w zakresie wymagań dotyczących karty kierowcy do tachografu cyfrowego.",
            "Pomagamy przygotować i sprawdzić dokumenty, wypełnić wniosek i przejść wymagane etapy w oficjalnym serwisie Info-Car (PWPW).",
          ],
          short: "Przygotowanie i złożenie wniosku o kartę kierowcy przez Info-Car.",
          cta: "Zadaj pytanie",
          action: { kind: "service", serviceId: "driver-card" },
        },
      ],
    },
    {
      title: "Dodatkowe wsparcie kierowców",
      items: [
        {
          title: "Konsultacje w sprawach zawodowych",
          subtitle: "Pomoc w wyborze kolejnych kroków",
          body: [
            "Nie wiesz, jakie dokumenty są potrzebne kierowcy w Polsce? Pomożemy zrozumieć wymagania, kolejność działań i możliwe rozwiązania.",
            "W sprawach wymagających specjalistycznej wiedzy prawnej, migracyjnej lub księgowej zalecamy kontakt z odpowiednimi specjalistami.",
          ],
          short: "Analiza dokumentów i kolejnych kroków dla kierowcy w Polsce.",
          cta: "Zadaj pytanie",
          action: { kind: "service", serviceId: "consultations" },
        },
      ],
    },
  ],
  legalTitle: "Informacja o usługach",
  legal: [
    "Ośrodek BAZA — niezależny ośrodek szkolenia kierowców, konsultacji i wsparcia przy dokumentach.",
    "Szkolenie w Polsce odbywa się w ramach programów ośrodka BAZA. Szkolenie na Litwie organizowane jest przez odpowiednie placówki — ośrodek BAZA nie prowadzi litewskich programów u siebie.",
    "Ośrodek BAZA nie jest organem państwowym i nie wydaje dokumentów państwowych. Decyzje o wydaniu, wymianie lub uznaniu dokumentów podejmują uprawnione organy.",
    "Możliwość formalności ustalana jest indywidualnie i nie gwarantuje pozytywnej decyzji.",
  ],
};

const uk: ServicesCatalogCopy = {
  ...ru,
  eyebrow: "НАШІ ПОСЛУГИ",
  title: "Професійна підготовка та підтримка водіїв",
  intro: [
    "В навчальному центрі BAZA ви можете підібрати програму КОД 95, пройти навчання в Польщі та отримати консультацію щодо роботи водієм у ЄС.",
  ],
  categories: [
    {
      title: "Професійне навчання КОД 95",
      items: [
        {
          title: "Польський короткий КОД 95",
          subtitle: "Періодичне навчання",
          body: [
            "Програма для водіїв, яким потрібно пройти періодичне навчання в Польщі. Допоможемо перевірити кваліфікацію, розібратися у вимогах і підготуватися до занять.",
          ],
          country: "pl",
          short: "Періодичне навчання в Польщі для чинних водіїв.",
          cta: "Дізнатися вартість",
          action: { kind: "service", serviceId: "short-course" },
        },
        {
          title: "Польський довгий КОД 95",
          subtitle: "Початкова професійна кваліфікація",
          body: [
            "Програма для водіїв, яким потрібно отримати початкову професійну кваліфікацію. Теоретична і практична підготовка в нашому навчальному центрі.",
          ],
          country: "pl",
          short: "Початкова кваліфікація в Польщі: теорія і практика в центрі.",
          cta: "Дізнатися вартість",
          action: { kind: "service", serviceId: "long-course" },
        },
        {
          title: "Литовський короткий КОД 95",
          subtitle: "Періодичне навчання в Литві",
          body: [
            "Допомагаємо підібрати відповідну програму періодичного навчання КОД 95 у Литві, розібратися у вимогах і організувати запис до відповідного навчального центру.",
          ],
          country: "lt",
          short: "Періодичне навчання КОД 95 у Литві, організація запису.",
          cta: "Дізнатися вартість",
          action: { kind: "service", serviceId: "code95-lt-short" },
        },
        {
          title: "Литовський довгий КОД 95",
          subtitle: "Початкова кваліфікація в Литві",
          body: [
            "Консультуємо щодо програм початкової професійної кваліфікації в Литві, умов участі та необхідних документів. Допомагаємо організувати навчання у відповідному центрі.",
          ],
          country: "lt",
          short: "Початкова кваліфікація в Литві: консультація і супровід.",
          cta: "Дізнатися вартість",
          action: { kind: "service", serviceId: "code95-lt-long" },
        },
      ],
    },
    {
      title: "Додаткові послуги для водіїв",
      items: [
        {
          title: "Литовський КОД 95 → Польський КОД 95",
          subtitle: "Консультація і супровід оформлення",
          body: [
            "У вас уже є литовський КОД 95, але потрібен польський? Допоможемо перевірити наявні документи, розібратися у вимогах і визначити можливість оформлення польських документів на підставі кваліфікації, отриманої в Литві.",
            "Консультуємо щодо процедури, допомагаємо підготувати документи і супроводжуємо подання заяви до відповідного польського органу. Можливість і порядок оформлення визначаються індивідуально.",
          ],
          country: "lt-pl",
          short: "Оформлення польського КОД 95 на підставі литовської кваліфікації.",
          cta: "Дізнатися умови",
          action: { kind: "service", serviceId: "lt-retrain" },
        },
        {
          title: "Картка водія для тахографа",
          subtitle: "Допомога з підготовкою і поданням заяви",
          body: [
            "Консультуємо щодо вимог для отримання картки водія для цифрового тахографа.",
            "Допомагаємо підготувати і перевірити документи, заповнити заяву і пройти передбачені етапи подання через офіційний сервіс Info-Car (PWPW).",
          ],
          short: "Підготовка і подання заяви на картку водія через Info-Car.",
          cta: "Задати питання",
          action: { kind: "service", serviceId: "driver-card" },
        },
      ],
    },
    {
      title: "Додаткова підтримка водіїв",
      items: [
        {
          title: "Консультації з професійних питань",
          subtitle: "Допомога у виборі наступних кроків",
          body: [
            "Не знаєте, які документи потрібні водієві в Польщі? Допоможемо розібратися у вимогах, послідовності дій і можливих варіантах вирішення питання.",
            "З питань, що потребують спеціальної юридичної, міграційної чи бухгалтерської кваліфікації, радимо звертатися до відповідних фахівців.",
          ],
          short: "Розбір документів і наступних кроків для водія в Польщі.",
          cta: "Задати питання",
          action: { kind: "service", serviceId: "consultations" },
        },
      ],
    },
  ],
  legalTitle: "Інформація про послуги",
  legal: [
    "Навчальний центр BAZA — незалежний центр професійного навчання водіїв, консультування та супроводу документів.",
    "Навчання в Польщі проходить у рамках програм центру BAZA. Навчання в Литві організовується через відповідні заклади — центр BAZA не проводить литовські програми на власній майданчику.",
    "Центр BAZA не є державним органом і не видає офіційні державні документи. Рішення про видачу, обмін або визнання приймають уповноважені органи.",
    "Можливість оформлення визначається індивідуально і не гарантує позитивного рішення.",
  ],
};

export const SERVICES_CATALOG: Record<Locale, ServicesCatalogCopy> = { ru, pl, uk };
