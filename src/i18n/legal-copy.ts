import type { Locale } from "./messages";

export const LEGAL_PAGE_SLUGS = [
  "politika-konfidencialnosti",
  "regulamin-uslug",
  "politika-cookie",
] as const;

export type LegalPageSlug = (typeof LEGAL_PAGE_SLUGS)[number];

export type LegalSection = { title: string; paragraphs: string[] };

export type LegalDocumentCopy = {
  metaTitle: string;
  metaDescription: string;
  title: string;
  updated: string;
  sections: LegalSection[];
};

export type LegalHubCopy = {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  lead: string;
  documentsTitle: string;
  operatorTitle: string;
  operatorIntro: string;
  operatorRows: { label: string; value: string }[];
  operatorNote: string;
  readMore: string;
  links: { slug: LegalPageSlug; title: string; description: string }[];
};

type LegalLocaleCopy = {
  hub: LegalHubCopy;
  documents: Record<LegalPageSlug, LegalDocumentCopy>;
};

const operatorRowsRu = [
  { label: "Оператор (администратор сайта и услуг)", value: "AROXEN Sp. z o.o." },
  { label: "Юридический адрес", value: "ul. Wolska 84/86, lok. 217, 01-141 Warszawa, Polska" },
  { label: "NIP", value: "5273231534" },
  { label: "REGON", value: "545441653" },
  { label: "E-mail", value: "info@cod95.com" },
] as const;

const ru: LegalLocaleCopy = {
  hub: {
    metaTitle: "Правовая информация — BAZA",
    metaDescription:
      "Официальные документы BAZA: политика конфиденциальности, условия оказания услуг, политика cookie и реквизиты оператора.",
    eyebrow: "Документы",
    title: "Правовая информация",
    lead: "Здесь собраны документы, которые регулируют использование сайта cod95.com и обращение за услугами учебного центра BAZA.",
    documentsTitle: "Основные документы",
    operatorTitle: "Оператор услуг",
    operatorIntro:
      "Бренд BAZA используется учебным центром. Деятельность в Польше осуществляет AROXEN Sp. z o.o. Слово «академия» — часть бренда, а не указание на статус учебного заведения.",
    operatorRows: [...operatorRowsRu],
    operatorNote:
      "По вопросам персональных данных и договоров пишите на info@cod95.com. Ответ в рабочие часы офисов в Минске и Варшаве.",
    readMore: "Читать",
    links: [
      {
        slug: "politika-konfidencialnosti",
        title: "Политика конфиденциальности",
        description: "Какие данные собираем, зачем и какие у вас права (в т.ч. по RODO).",
      },
      {
        slug: "regulamin-uslug",
        title: "Условия оказания услуг",
        description: "Порядок консультаций, записи на обучение и общие правила взаимодействия.",
      },
      {
        slug: "politika-cookie",
        title: "Политика cookie",
        description: "Какие файлы cookie использует сайт и как ими управлять.",
      },
    ],
  },
  documents: {
    "politika-konfidencialnosti": {
      metaTitle: "Политика конфиденциальности — BAZA",
      metaDescription:
        "Обработка персональных данных на cod95.com: цели, сроки, права пользователей и контакты администратора AROXEN Sp. z o.o.",
      title: "Политика конфиденциальности",
      updated: "2026-03-27",
      sections: [
        {
          title: "1. Кто обрабатывает данные",
          paragraphs: [
            "Администратором персональных данных в связи с сайтом cod95.com и заявками на услуги BAZA является AROXEN Sp. z o.o. с юридическим адресом: ul. Wolska 84/86, lok. 217, 01-141 Warszawa, Polska, NIP: 5273231534, e-mail: info@cod95.com.",
            "Обработка осуществляется в соответствии с Регламентом (ЕС) 2016/679 (RODO/GDPR) и применимым польским законодательством о защите данных.",
          ],
        },
        {
          title: "2. Какие данные мы можем получать",
          paragraphs: [
            "Данные, которые вы добровольно указываете в формах: имя, номер телефона, выбранная услуга, комментарий, а также технические данные браузера, необходимые для работы формы и безопасности сайта.",
            "При звонке или переписке по e-mail — содержание обращения и контактные данные, которые вы сообщаете.",
            "Обезличенные статистические данные о посещении страниц (если подключены аналитические инструменты) — в объёме, описанном в политике cookie.",
          ],
        },
        {
          title: "3. Цели и основания обработки",
          paragraphs: [
            "Ответ на заявку и консультацию, запись на обучение, исполнение договора или подготовка к его заключению — ст. 6(1)(b) RODO.",
            "Контакт по вашему запросу до заключения договора — ст. 6(1)(b) или (f) RODO (законный интерес ответить на обращение).",
            "Ведение бухгалтерии и выполнение юридических обязанностей — ст. 6(1)(c) RODO.",
            "Маркетинговые сообщения о наших услугах — только при отдельном согласии, которое можно отозвать в любой момент.",
          ],
        },
        {
          title: "4. Срок хранения",
          paragraphs: [
            "Данные заявок хранятся столько, сколько нужно для обработки обращения и возможного заключения договора, а затем — в сроки, требуемые законом (в т.ч. для бухгалтерии), если договор был заключён.",
            "Если договор не заключён, контактные данные из заявки обычно удаляются или обезличиваются в разумный срок после завершения переписки, если нет иного законного основания для хранения.",
          ],
        },
        {
          title: "5. Кому передаются данные",
          paragraphs: [
            "Данные могут передаваться поставщикам IT-услуг (хостинг, CRM, формы заявок — в т.ч. Bitrix24), действующим как обработчики по договору поручения и только в объёме, необходимом для оказания услуги.",
            "Государственным органам — если это требуется законом.",
            "Мы не продаём персональные данные третьим лицам.",
          ],
        },
        {
          title: "6. Ваши права",
          paragraphs: [
            "Вы имеете право на доступ к данным, исправление, удаление, ограничение обработки, переносимость данных (если применимо), возражение против обработки на основании законного интереса, а также отзыв согласия без ущерба для законности обработки до отзыва.",
            "Жалобу можно подать в Urząd Ochrony Danych Osobowych (UODO) в Польше или в надзорный орган страны вашего проживания.",
            "Запросы по данным направляйте на info@cod95.com. Мы ответим в сроки, установленные RODO.",
          ],
        },
        {
          title: "7. Безопасность",
          paragraphs: [
            "Мы применяем организационные и технические меры, соответствующие риску: ограничение доступа, защищённые каналы связи с подрядчиками, обучение сотрудников работе с заявками.",
          ],
        },
      ],
    },
    "regulamin-uslug": {
      metaTitle: "Условия оказания услуг — BAZA",
      metaDescription:
        "Общие правила консультаций, записи на обучение КОД 95 и использования сайта cod95.com.",
      title: "Условия оказания услуг (регламент)",
      updated: "2026-03-27",
      sections: [
        {
          title: "1. Общие положения",
          paragraphs: [
            "Настоящий регламент описывает порядок пользования сайтом cod95.com и обращения за услугами, предлагаемыми под брендом BAZA. Оператор услуг в Польше — AROXEN Sp. z o.o.",
            "BAZA — учебный центр профессиональной подготовки водителей. Мы не являемся государственным органом и не выдаём официальные государственные документы; решения о выдаче квалификации принимают уполномоченные органы.",
          ],
        },
        {
          title: "2. Услуги",
          paragraphs: [
            "На сайте представлены сведения о программах КОД 95 (Польша, Литва), сопутствующих консультациях и помощи с документами. Конкретный объём, сроки и стоимость определяются после проверки документов и фиксируются в договоре или письменном подтверждении.",
            "Польские программы КОД 95 проводятся в учебном центре BAZA в Варшаве. Литовские программы организуются через соответствующие учебные центры; BAZA оказывает консультационное и организационное сопровождение.",
          ],
        },
        {
          title: "3. Заявки и консультации",
          paragraphs: [
            "Отправляя заявку через форму на сайте, вы подтверждаете достоверность контактных данных и согласие на обработку данных в соответствии с политикой конфиденциальности.",
            "Консультация носит информационный характер и не заменяет юридическую, миграционную или медицинскую экспертизу в индивидуальных случаях. По таким вопросам рекомендуем обращаться к профильным специалистам.",
          ],
        },
        {
          title: "4. Запись на обучение и оплата",
          paragraphs: [
            "Запись на курс возможна после проверки документов и согласования программы. Оплата производится по договору; возможны рассрочка или оплата работодателем — условия обсуждаются отдельно.",
            "Отмена или перенос дат зависит от выбранной программы и правил, указанных в договоре.",
          ],
        },
        {
          title: "5. Результат обучения",
          paragraphs: [
            "Возможность прохождения конкретной программы, сокращённого курса, зачёта часов и т.п. определяется индивидуально на основании документов водителя и не гарантируется до их проверки.",
            "Успешная сдача государственного экзамена (для программ, где он предусмотрен) зависит от подготовки водителя и требований комиссии.",
          ],
        },
        {
          title: "6. Сайт и ответственность",
          paragraphs: [
            "Мы стремимся поддерживать актуальность информации на сайте, однако отдельные нормы и требования могут меняться. Итоговые условия — в договоре и на консультации.",
            "Оператор не несёт ответственности за перебои связи, действия третьих сервисов (CRM, хостинг) вне разумного контроля, а также за решения государственных органов.",
          ],
        },
        {
          title: "7. Контакты",
          paragraphs: [
            "По вопросам услуг и регламента: info@cod95.com, телефоны на странице «Контакты». Претензии направляйте письменно на e-mail с указанием данных заявки или договора.",
          ],
        },
      ],
    },
    "politika-cookie": {
      metaTitle: "Политика cookie — BAZA",
      metaDescription: "Информация о файлах cookie и аналогичных технологиях на сайте cod95.com.",
      title: "Политика использования cookie",
      updated: "2026-03-27",
      sections: [
        {
          title: "1. Что такое cookie",
          paragraphs: [
            "Cookie — небольшие файлы, которые сайт сохраняет в браузере. Они помогают запомнить настройки, обеспечить безопасность форм и (при наличии) анализировать посещаемость.",
          ],
        },
        {
          title: "2. Какие cookie мы используем",
          paragraphs: [
            "Необходимые (технические) — для работы сайта, навигации, защиты от злоупотреблений и отправки форм. Без них отдельные функции могут быть недоступны.",
            "Функциональные — например, запоминание выбранного языка интерфейса, если такая опция применяется.",
            "Аналитические — только если подключены инструменты статистики; они помогают понимать, как пользователи пользуются сайтом, в обезличенном виде.",
            "Сторонние cookie могут устанавливаться встроенными виджетами (например, формой CRM Bitrix24 при её открытии). Правила таких сервисов описаны у их операторов.",
          ],
        },
        {
          title: "3. Управление cookie",
          paragraphs: [
            "Вы можете удалить или заблокировать cookie в настройках браузера. Ограничение необходимых cookie может повлиять на работу форм заявок.",
            "В браузере обычно доступны разделы «Конфиденциальность», «Файлы cookie» или «История».",
          ],
        },
        {
          title: "4. Изменения",
          paragraphs: [
            "Мы можем обновлять эту политику. Актуальная версия всегда опубликована на этой странице с указанием даты обновления.",
          ],
        },
      ],
    },
  },
};

const pl: LegalLocaleCopy = {
  hub: {
    ...ru.hub,
    metaTitle: "Informacje prawne — BAZA",
    metaDescription:
      "Dokumenty BAZA: polityka prywatności, regulamin usług, polityka cookie i dane operatora.",
    eyebrow: "Dokumenty",
    title: "Informacje prawne",
    lead: "Dokumenty dotyczące korzystania z cod95.com i usług centrum szkoleniowego BAZA.",
    documentsTitle: "Podstawowe dokumenty",
    operatorTitle: "Operator usług",
    operatorIntro:
      "Marka BAZA jest używana przez centrum szkoleniowe. Działalność w Polsce prowadzi AROXEN Sp. z o.o.",
    operatorRows: [
      { label: "Administrator / operator", value: "AROXEN Sp. z o.o." },
      { label: "Adres", value: "ul. Wolska 84/86, lok. 217, 01-141 Warszawa" },
      { label: "NIP", value: "5273231534" },
      { label: "REGON", value: "545441653" },
      { label: "E-mail", value: "info@cod95.com" },
    ],
    operatorNote: "W sprawach danych osobowych i umów: info@cod95.com.",
    readMore: "Czytaj",
    links: [
      {
        slug: "politika-konfidencialnosti",
        title: "Polityka prywatności",
        description: "Zasady przetwarzania danych osobowych (RODO).",
      },
      {
        slug: "regulamin-uslug",
        title: "Regulamin usług",
        description: "Zasady konsultacji i zapisu na szkolenia.",
      },
      {
        slug: "politika-cookie",
        title: "Polityka cookie",
        description: "Pliki cookie na stronie cod95.com.",
      },
    ],
  },
  documents: {
    "politika-konfidencialnosti": {
      ...ru.documents["politika-konfidencialnosti"],
      metaTitle: "Polityka prywatności — BAZA",
      title: "Polityka prywatności",
    },
    "regulamin-uslug": {
      ...ru.documents["regulamin-uslug"],
      metaTitle: "Regulamin usług — BAZA",
      title: "Regulamin świadczenia usług",
    },
    "politika-cookie": {
      ...ru.documents["politika-cookie"],
      metaTitle: "Polityka cookie — BAZA",
      title: "Polityka plików cookie",
    },
  },
};

const uk: LegalLocaleCopy = {
  hub: {
    ...ru.hub,
    metaTitle: "Правова інформація — BAZA",
    metaDescription:
      "Офіційні документи BAZA: політика конфіденційності, умови надання послуг, політика cookie.",
    title: "Правова інформація",
    lead: "Документи щодо використання сайту cod95.com та звернення за послугами навчального центру BAZA.",
    documentsTitle: "Основні документи",
    operatorTitle: "Оператор послуг",
    operatorIntro:
      "Бренд BAZA використовує навчальний центр. Діяльність у Польщі здійснює AROXEN Sp. z o.o.",
    operatorNote: "З питань персональних даних: info@cod95.com.",
    readMore: "Читати",
    links: [
      {
        slug: "politika-konfidencialnosti",
        title: "Політика конфіденційності",
        description: "Обробка персональних даних (RODO).",
      },
      {
        slug: "regulamin-uslug",
        title: "Умови надання послуг",
        description: "Правила консультацій та запису на навчання.",
      },
      {
        slug: "politika-cookie",
        title: "Політика cookie",
        description: "Файли cookie на сайті cod95.com.",
      },
    ],
  },
  documents: {
    "politika-konfidencialnosti": {
      ...ru.documents["politika-konfidencialnosti"],
      metaTitle: "Політика конфіденційності — BAZA",
      title: "Політика конфіденційності",
    },
    "regulamin-uslug": {
      ...ru.documents["regulamin-uslug"],
      metaTitle: "Умови надання послуг — BAZA",
      title: "Умови надання послуг",
    },
    "politika-cookie": {
      ...ru.documents["politika-cookie"],
      metaTitle: "Політика cookie — BAZA",
      title: "Політика використання cookie",
    },
  },
};

export const LEGAL_COPY: Record<Locale, LegalLocaleCopy> = { ru, pl, uk };

export function isLegalPageSlug(value: string): value is LegalPageSlug {
  return (LEGAL_PAGE_SLUGS as readonly string[]).includes(value);
}