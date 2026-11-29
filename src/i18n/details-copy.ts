import { SERVICES, type ServiceId } from "@/content/landing";
import { getServicePageDetail, type ServicePageDetail } from "@/content/servicePages";
import type { Locale } from "./messages";

const section = (title: string, paragraphs: string[]): ServicePageDetail["sections"][number] => ({
  title,
  paragraphs,
});

function page(
  lead: string,
  sections: ServicePageDetail["sections"],
  extra?: Pick<ServicePageDetail, "steps" | "checklist">,
): ServicePageDetail {
  return { lead, sections, ...extra };
}

const pl: Record<ServiceId, ServicePageDetail> = {
  "short-course": page(
    "Szkolenie okresowe kierowców zawodowych w Polsce — w naszym ośrodku szkoleniowym w Warszawie.",
    [
      section("Komu pasuje krótki kurs", [
        "Krótki KOD 95 pasuje kierowcom, którzy po raz pierwszy uzyskali kategorie ciężarowe C1, C1E, C lub CE nie później niż 10 września 2009 roku, albo kategorie autobusowe D1, D1E, D lub DE nie później niż 10 września 2008 roku.",
        "Krótki kurs jest też przeznaczony dla kierowców, którzy muszą przedłużyć lub odnowić wcześniej uzyskaną kwalifikację zawodową KOD 95.",
      ]),
      section("Ile trwa szkolenie", [
        "5 dni (35 godzin) — kurs standardowy. 3 dni (21 godzin) — kurs skrócony przy ważnym świadectwie ADR. Skrócenie programu o 14 godzin przewidziano dla kierowców kategorii ciężarowych przy spełnieniu wymagań.",
        "Ostateczna długość szkolenia ustalana jest po sprawdzeniu dokumentów.",
      ]),
      section("Czy trzeba zdawać egzamin", [
        "Nie. Po krótkim KOD 95 państwowy egzamin kwalifikacyjny nie jest wymagany. Po ukończeniu kursu kierowca otrzymuje potwierdzenie szkolenia okresowego w ustalonym trybie.",
      ]),
      section("Jak się zapisać", [
        "Ośrodek szkoleniowy BAZA prowadzi szkolenia okresowe KOD 95 w Polsce. Pomożemy sprawdzić dokumenty, dobrać program i przygotować się do szkolenia. Konsultacje i zapisy dostępne w naszych biurach w Mińsku i Warszawie.",
      ]),
      section("Ważne", [
        "Możliwość uczestnictwa w krótkim kursie ustalana jest indywidualnie z uwzględnieniem daty uzyskania kategorii, wcześniejszego szkolenia i posiadanych dokumentów.",
      ]),
    ],
    {
      steps: [
        {
          title: "Badania lekarskie i test psychologiczny",
          text: "Przed uzyskaniem KOD 95 trzeba przejść badania lekarskie i psychologiczne. Pomożemy zorganizować je w Polsce — zwykle w ciągu jednego dnia. Koszt orientacyjnie 350–400 zł, płatność w placówce medycznej.",
        },
        {
          title: "Uzyskanie PKZ",
          text: "PKZ (Profil Kierowcy Zawodowego) — elektroniczny profil kierowcy niezbędny do szkolenia KOD 95 w Polsce. Sprawdzamy i przygotowujemy dokumenty, pomagamy we wniosku, w przewidzianych przypadkach załatwiamy PKZ na podstawie pełnomocnictwa.",
        },
        {
          title: "Szkolenie KOD 95",
          text: "Krótki kurs — 35 godzin (zwykle 5 dni). Przy ważnym świadectwie ADR możliwe skrócenie do 21 godzin (3 dni). Państwowy egzamin po krótkim kursie nie jest wymagany.",
        },
        {
          title: "Karta kwalifikacji kierowcy",
          text: "Po pomyślnym ukończeniu szkolenia wydawany jest dokument potwierdzający kwalifikację. Dla kierowców z zagranicznym prawem jazdy może to być polska Karta Kwalifikacji Kierowcy. W przewidzianych przypadkach odbieramy dokument na podstawie pełnomocnictwa.",
        },
        {
          title: "Dostawa gotowego dokumentu",
          text: "Po wydaniu karty ustalamy wygodny sposób jej przekazania i w miarę możliwości organizujemy wysyłkę na wskazany adres.",
        },
      ],
      checklist: [
        "Paszport i ważne prawo jazdy",
        "Dokumenty legalnego pobytu w Polsce",
        "Świadectwo ADR — jeśli planujesz kurs skrócony",
        "Badania lekarskie i test psychologiczny — podpowiemy, gdzie zrobić",
      ],
    },
  ),
  "long-course": page(
    "Kwalifikacja wstępna kierowców zawodowych — teoria, praktyka i państwowy egzamin w Polsce.",
    [
      section("Komu potrzebny długi kurs", [
        "Długi KOD 95 jest zasadniczo potrzebny kierowcom, którzy po raz pierwszy uzyskali kategorie ciężarowe C1, C1E, C lub CE po 10 września 2009 roku, albo kategorie autobusowe D1, D1E, D lub DE po 10 września 2008 roku — i wcześniej nie ukończyli odpowiedniej kwalifikacji wstępnej KOD 95.",
      ]),
      section("Czas trwania szkolenia", [
        "140 godzin — przyspieszona kwalifikacja wstępna. Dla kierowców ciężarówek C/CE — zwykle od 21 lat, autobusów D/DE — od 23 lat. Dla niektórych kategorii i rodzajów przewozów przewidziano niższe progi wiekowe.",
        "280 godzin — pełna kwalifikacja wstępna. Pozwala przy spełnieniu wymagań pracować na ciężarówkach C/CE od 18 lat, a na autobusach D/DE — zwykle od 21 lat. Dla niektórych przewozów pasażerskich w Polsce przewidziano wyjątki.",
        "Oba programy obejmują teorię, praktykę i państwowy egzamin kwalifikacyjny. Odpowiedni program ustalamy po sprawdzeniu dokumentów, wieku, rodzaju przewozów i wcześniejszej kwalifikacji.",
      ]),
    ],
    {
steps: [
        {
          title: "Badania lekarskie i test psychologiczny",
          text: "Przed uzyskaniem KOD 95 trzeba przejść badania lekarskie i psychologiczne. Pomożemy zorganizować je w Polsce — zwykle w ciągu jednego dnia. Koszt orientacyjnie 350–400 zł, płatność w placówce medycznej.",
        },
        {
          title: "Uzyskanie PKZ",
          text: "PKZ (Profil Kierowcy Zawodowego) — elektroniczny profil kierowcy niezbędny do szkolenia KOD 95 w Polsce. Sprawdzamy i przygotowujemy dokumenty, pomagamy we wniosku, w przewidzianych przypadkach załatwiamy PKZ na podstawie pełnomocnictwa.",
        },
        {
          title: "Szkolenie KOD 95",
          text: "140 lub 280 godzin — w zależności od wieku, kategorii prawa jazdy i potrzebnej kwalifikacji. Po długim kursie trzeba zdać państwowy egzamin kwalifikacyjny — pomagamy przygotować się i wyjaśniamy jego przebieg.",
        },
        {
          title: "Karta kwalifikacji kierowcy",
          text: "Po pomyślnym ukończeniu szkolenia wydawany jest dokument potwierdzający kwalifikację. Dla kierowców z zagranicznym prawem jazdy może to być polska Karta Kwalifikacji Kierowcy. W przewidzianych przypadkach odbieramy dokument na podstawie pełnomocnictwa.",
        },
        {
          title: "Dostawa gotowego dokumentu",
          text: "Po wydaniu karty ustalamy wygodny sposób jej przekazania i w miarę możliwości organizujemy wysyłkę na wskazany adres.",
        },
      ],
    },
  ),
  "code95-lt-short": page(
    "Szkolenie okresowe kierowców zawodowych na Litwie — pomożemy dobrać program i zorganizować zapis.",
    [
      section("Komu pasuje krótki kurs", [
        "Krótki KOD 95 pasuje kierowcom, którzy po raz pierwszy uzyskali kategorie ciężarowe C1, C1E, C lub CE przed 10 września 2009 roku, albo kategorie autobusowe D1, D1E, D lub DE przed 10 września 2008 roku.",
        "Program jest też przeznaczony dla kierowców, którzy muszą przedłużyć lub odnowić wcześniej uzyskaną kwalifikację zawodową KOD 95.",
      ]),
      section("Ile trwa szkolenie", [
        "35 godzin — standardowy program szkolenia okresowego. Szkolenie odbywa się w odpowiednich ośrodkach na Litwie. Możliwość zdalnej realizacji części programu i grafik ustalane są przy zapisie.",
      ]),
      section("Czy trzeba zdawać egzamin", [
        "Osobny państwowy egzamin kwalifikacyjny, przewidziany dla kwalifikacji wstępnej, po szkoleniu okresowym nie jest wymagany. Po ukończeniu kursu kierowca otrzymuje potwierdzenie szkolenia okresowego w ustalonym trybie.",
      ]),
      section("Jak się zapisać", [
        "BAZA pomoże dobrać odpowiedni program na Litwie, sprawdzić dokumenty i zorganizować zapis w odpowiednim ośrodku. Możliwość uczestnictwa i dalszego załatwienia dokumentów ustalana jest indywidualnie.",
      ]),
    ],
    {
      steps: [
        {
          title: "Konsultacja i sprawdzenie dokumentów",
          text: "Sprawdzamy dokumenty, ustalamy potrzebny program i możliwość odbycia wybranego kursu na Litwie.",
        },
        {
          title: "Zapis na szkolenie",
          text: "Pomagamy zapisać się do litewskiego ośrodka szkoleniowego, ustalamy terminy, koszt i format szkolenia.",
        },
        {
          title: "Szkolenie zdalne",
          text: "Kierowca otrzymuje dostęp do platformy edukacyjnej i przechodzi zajęcia przewidziane programem. Po krótkim kursie egzamin kwalifikacyjny nie jest wymagany. Możliwość odbycia kursu bez wyjazdu na Litwę ustalamy przed zapisem.",
        },
        {
          title: "Litewski certyfikat KOD 95",
          text: "Po pomyślnym ukończeniu programu litewski ośrodek szkoleniowy wydaje papierowy certyfikat KOD 95. Pomagamy zorganizować odbiór gotowego dokumentu.",
        },
        {
          title: "Plastikowa karta KOD 95",
          text: "W razie potrzeby można wyrobić plastikową kartę kwalifikacji: litewską — przez Regitra (pierwsze wydanie wymaga osobistej wizyty), polską — przez polski urząd na podstawie litewskiego certyfikatu. W przewidzianych przypadkach odbieramy kartę na podstawie pełnomocnictwa.",
        },
        {
          title: "Odbiór dokumentów",
          text: "Organizujemy przekazanie gotowego certyfikatu lub karty. W miarę możliwości wyślemy dokumenty na uzgodniony adres.",
        },
      ],
    },
  ),
  "code95-lt-long": page(
    "Kwalifikacja wstępna kierowców zawodowych na Litwie — konsultacja i organizacja zapisu.",
    [
      section("Komu potrzebny długi kurs", [
        "Długi KOD 95 jest zasadniczo potrzebny kierowcom, którzy po raz pierwszy uzyskali kategorie ciężarowe C1, C1E, C lub CE począwszy od 10 września 2009 roku, albo kategorie autobusowe D1, D1E, D lub DE począwszy od 10 września 2008 roku — i wcześniej nie ukończyli odpowiedniej kwalifikacji wstępnej KOD 95.",
      ]),
      section("Czas trwania szkolenia", [
        "140 godzin — przyspieszona kwalifikacja wstępna. Przeznaczona m.in. dla kierowców ciężarówek C/CE od 21 lat i autobusów D/DE od 23 lat. Dla niektórych kategorii i rodzajów przewozów przewidziano inne warunki wiekowe.",
        "280 godzin — pełna kwalifikacja wstępna. Pozwala przy spełnieniu wymagań pracować na ciężarówkach C/CE od 18 lat, a na autobusach D/DE — zwykle od 21 lat.",
        "Oba programy obejmują teorię, praktykę i egzamin kwalifikacyjny. Odpowiedni program ustalany jest po sprawdzeniu dokumentów, wieku i wcześniejszej kwalifikacji.",
      ]),
      section("Czy trzeba zdawać egzamin", [
        "Tak. Po długim KOD 95 przewidziany jest egzamin kwalifikacyjny. Na Litwie ocena kwalifikacji zawodowych odbywa się w systemie kształcenia zawodowego — osobno w Regitra zdawać egzaminu z KOD 95 nie trzeba.",
        "Przy odpowiedniej organizacji egzamin może odbywać się w ośrodku, w którym prowadzono szkolenie. Miejsce, datę i warunki egzaminu ustalamy przed zapisem.",
      ]),
      section("Jak się zapisać", [
        "BAZA pomaga dobrać program kwalifikacji wstępnej KOD 95 na Litwie, sprawdzić dokumenty i zorganizować zapis w odpowiednim ośrodku. Szkolenie prowadzą uprawnione litewskie placówki oświatowe.",
        "Możliwość uczestnictwa w programie zależy od dokumentów, obywatelstwa, miejsca zamieszkania lub zatrudnienia i innych wymagań.",
      ]),
    ],
    {
steps: [
        {
          title: "Konsultacja i sprawdzenie dokumentów",
          text: "Sprawdzamy dokumenty, ustalamy potrzebny program i możliwość odbycia wybranego kursu na Litwie.",
        },
        {
          title: "Zapis na szkolenie",
          text: "Pomagamy zapisać się do litewskiego ośrodka szkoleniowego, ustalamy terminy, koszt i format szkolenia.",
        },
        {
          title: "Szkolenie zdalne",
          text: "Kierowca otrzymuje dostęp do platformy edukacyjnej i przechodzi zajęcia przewidziane programem. Po długim kursie trzeba zdać egzamin kwalifikacyjny — możliwość zdalnego zdawania i potrzebę zajęć praktycznych ustalamy przed rozpoczęciem szkolenia.",
        },
        {
          title: "Litewski certyfikat KOD 95",
          text: "Po pomyślnym ukończeniu programu litewski ośrodek szkoleniowy wydaje papierowy certyfikat KOD 95. Pomagamy zorganizować odbiór gotowego dokumentu.",
        },
        {
          title: "Plastikowa karta KOD 95",
          text: "W razie potrzeby można wyrobić plastikową kartę kwalifikacji: litewską — przez Regitra (pierwsze wydanie wymaga osobistej wizyty), polską — przez polski urząd na podstawie litewskiego certyfikatu. W przewidzianych przypadkach odbieramy kartę na podstawie pełnomocnictwa.",
        },
        {
          title: "Odbiór dokumentów",
          text: "Organizujemy przekazanie gotowego certyfikatu lub karty. W miarę możliwości wyślemy dokumenty na uzgodniony adres.",
        },
      ],
    },
  ),
  "driver-card": page(
    "Przygotowanie dokumentów i wsparcie złożenia wniosku przez oficjalny serwis Info-Car (PWPW).",
    [
      section("Komu pasuje usługa", [
        "Pomagamy kierowcom, którzy muszą: otrzymać kartę kierowcy po raz pierwszy — do pracy z tachografem cyfrowym, przedłużyć ważną kartę, wymienić kartę przy zmianie danych, a także przywrócić kartę w razie utraty, kradzieży lub uszkodzenia.",
        "Możliwość wydania polskiej karty ustalana jest po sprawdzeniu dokumentów i wymagań.",
      ]),
      section("Na jaki okres wydawana jest karta", [
        "Zwykle do 5 lat. Faktyczny okres ważności ustalany jest z uwzględnieniem prawa jazdy i wymagań.",
      ]),
      section("Czym karta kierowcy różni się od KOD 95", [
        "Karta kierowcy do tachografu służy do identyfikacji kierowcy i rejestracji danych o pracy, czasie prowadzenia i odpoczynku. KOD 95 potwierdza kwalifikacje zawodowe kierowcy. To różne dokumenty do różnych celów.",
      ]),
      section("Jak poznać koszt", [
        "BAZA pomoże sprawdzić dokumenty, ustalić tryb złożenia wniosku i poda pełny koszt wsparcia. Koszt naszych usług i oficjalna opłata za wydanie karty wskazywane są osobno.",
      ]),
      section("Ważna informacja", [
        "BAZA świadczy usługi konsultacyjne i pomaga przygotować oraz złożyć wniosek o kartę kierowcy do tachografu cyfrowego. Oficjalną weryfikację wniosku, produkcję i wydanie karty realizuje Polska Wytwórnia Papierów Wartościowych S.A. (PWPW).",
        "BAZA nie jest organem państwowym ani oficjalnym producentem kart. Możliwość wydania karty zależy od spełnienia wymagań i wyników weryfikacji wniosku.",
      ]),
    ],
    {
      steps: [
        {
          title: "Konsultacja i sprawdzenie dokumentów",
          text: "Sprawdzamy dokumenty i ustalamy możliwość wydania polskiej karty kierowcy. Wyjaśniamy tryb złożenia i potrzebne działania.",
        },
        {
          title: "Przygotowanie wniosku",
          text: "Pomagamy przygotować dokumenty, sprawdzić poprawność danych i wypełnić wniosek w języku polskim.",
        },
        {
          title: "Złożenie przez Info-Car (PWPW)",
          text: "Organizujemy złożenie wniosku przez oficjalny serwis Info-Car z zachowaniem trybu podpisania i przedstawienia dokumentów. W razie potrzeby pomagamy przygotować dokumenty do wysyłki pocztowej.",
        },
        {
          title: "Sprawdzanie statusu wniosku",
          text: "Pomagamy śledzić status rozpatrzenia wniosku i produkcji karty. W razie potrzeby doradzamy, jak usunąć uwagi.",
        },
        {
          title: "Odbiór karty kierowcy",
          text: "Po pozytywnym rozpatrzeniu wniosku PWPW produkuje kartę kierowcy i kieruje ją na wskazany adres w ustalonym trybie.",
        },
      ],
    },
  ),
  "lt-retrain": page(
    "Konsultacja i wsparcie załatwienia polskiego KOD 95 na podstawie litewskiego świadectwa.",
    [
      section("Komu pasuje usługa", [
        "Kierowcom, którzy już mają litewskie świadectwo KOD 95 w wersji papierowej i chcą uzyskać polski KOD 95. Kierowcom, którzy planują szkolenie KOD 95 na Litwie z późniejszym załatwieniem polskich dokumentów.",
        "A także kierowcom, którzy pracują lub planują pracę w polskiej firmie transportowej i potrzebują potwierdzenia kwalifikacji zawodowych.",
      ]),
      section("Czy trzeba ponownie szkolić się w Polsce", [
        "Zasadniczo nie. Polskie przepisy przewidują możliwość wydania karty kwalifikacji kierowcy na podstawie odpowiedniego świadectwa kwalifikacji zawodowych wydanego w innym państwie UE.",
        "Możliwość załatwienia bez ponownego szkolenia ustalana jest po sprawdzeniu litewskiego świadectwa, dokumentów kierowcy i wymagań.",
      ]),
      section("Jak poznać koszt", [
        "BAZA pomoże sprawdzić dokumenty, ustalić możliwy tryb załatwienia i obliczyć koszt potrzebnego wsparcia.",
      ]),
      section("Ważne", [
        "BAZA świadczy usługi konsultacyjne, pomaga zorganizować szkolenie na Litwie i wspiera przygotowanie dokumentów do oficjalnych procedur w Polsce. Możliwość wydania polskiego KOD 95 zależy od mocy prawnej litewskiego świadectwa, statusu kierowcy i decyzji uprawnionego polskiego organu. Pozytywna decyzja nie jest gwarantowana.",
      ]),
    ],
    {
      steps: [
        {
          title: "Sprawdzenie dokumentów",
          text: "Sprawdzamy prawo jazdy, litewskie świadectwo KOD 95 i inne dokumenty. Ustalamy możliwość załatwienia polskich dokumentów na podstawie uzyskanej kwalifikacji.",
        },
        {
          title: "Szkolenie na Litwie — w razie potrzeby",
          text: "Jeśli kierowca nie ma jeszcze litewskiego KOD 95, pomagamy ustalić możliwość krótkiego lub długiego programu na Litwie i organizujemy zapis w odpowiednim ośrodku.",
        },
        {
          title: "Otrzymanie litewskiego świadectwa",
          text: "Po pomyślnym zakończeniu programu i procedur kwalifikacyjnych kierowca otrzymuje litewskie świadectwo KOD 95 w wersji papierowej.",
        },
        {
          title: "Załatwienie polskiego KOD 95",
          text: "Pomagamy przygotować dokumenty i wniosek o polską kartę kwalifikacji kierowcy (Karta Kwalifikacji Kierowcy). Przy podstawach przewidzianych prawem uprawniony polski organ rozpatruje dokumenty potwierdzające kwalifikację uzyskaną na Litwie.",
        },
        {
          title: "Odbiór polskiego dokumentu",
          text: "Po pozytywnym rozpatrzeniu wniosku uprawniony polski organ wydaje kartę kwalifikacji kierowcy z kodem 95.",
        },
      ],
      checklist: [
        "Litewskie świadectwo KOD 95 w wersji papierowej",
        "Prawo jazdy i paszport",
        "Zdjęcie do dokumentu — według wymagań polskiego organu",
        "Pozostały pakiet ustalimy po sprawdzeniu Twojej sytuacji",
      ],
    },
  ),
  consultations: page(
    "Sprawdzenie dokumentów i pomoc w przygotowaniu do pracy kierowcy w Europie.",
    [
      section("Planujesz pracę jako kierowca w Europie?", [
        "Ośrodek szkoleniowy BAZA pomoże zrozumieć wymagania, ocenić posiadane dokumenty i ustalić kolejne kroki przygotowania do pracy kierowcy w UE.",
        "Konsultujemy zarówno początkujących kierowców, jak i specjalistów z doświadczeniem w przewozach międzynarodowych.",
      ]),
      section("Sprawdzenie dokumentów kierowcy", [
        "Pomożemy ustalić, jakie dokumenty już masz, jakie mogą być dodatkowo potrzebne i na co zwrócić uwagę przed rozpoczęciem pracy.",
      ]),
      section("Dobór programu KOD 95", [
        "Sprawdzimy datę uzyskania kategorii i informacje o wcześniejszym szkoleniu. Pomożemy ustalić odpowiedni program KOD 95 w Polsce lub na Litwie z uwzględnieniem kwalifikacji i dokumentów.",
      ]),
      section("Karta kierowcy do tachografu", [
        "Wyjaśnimy wymagania dotyczące uzyskania, przedłużenia lub wymiany karty kierowcy. W razie potrzeby pomożemy przygotować dokumenty i wniosek do złożenia przez oficjalny serwis Info-Car (PWPW).",
      ]),
      section("Przygotowanie do pracy w Europie", [
        "Opowiemy o podstawowych wymaganiach zawodowych dla kierowców przewozów międzynarodowych i pomożemy ustalić kolejność działań. Jeśli Twoja sytuacja z dokumentami lub kwalifikacją jest nietypowa, rozpatrzymy możliwe warianty.",
        "W sprawach wymagających specjalistycznej wiedzy prawnej lub migracyjnej zalecamy zwrócić się do wyspecjalizowanych prawników.",
      ]),
      section("Ważna informacja", [
        "BAZA świadczy usługi informacyjno-konsultacyjne w zakresie przygotowania zawodowego kierowców i pomaga w przygotowaniu dokumentów w ramach świadczonych usług.",
        "Nasze konsultacje nie zastępują oficjalnych decyzji organów państwowych i nie gwarantują uzyskania dokumentów ani zatrudnienia. W sprawach wymagających kwalifikacji prawnej, migracyjnej lub księgowej zalecamy zwracać się do odpowiednich specjalistów.",
      ]),
    ],
    {
      steps: [
        { title: "Zgłoszenie", text: "Opisujesz swoją sytuację i zadajesz pytania." },
        {
          title: "Analiza dokumentów",
          text: "Analizujemy przekazane informacje i dokumenty, ustalamy potrzebne szczegóły.",
        },
        {
          title: "Rekomendacje",
          text: "Wyjaśniamy możliwe warianty działań, ich kolejność i wymagania do spełnienia.",
        },
        {
          title: "Dodatkowa pomoc",
          text: "W razie potrzeby proponujemy odpowiednie programy szkoleń lub usługi wsparcia dokumentów BAZA.",
        },
      ],
    },
  ),
};

const uk: Record<ServiceId, ServicePageDetail> = {
  "short-course": page(
    "Періодичне навчання професійних водіїв у Польщі — в нашому навчальному центрі у Варшаві.",
    [
      section("Кому підходить короткий курс", [
        "Короткий КОД 95 підходить водіям, які вперше отримали вантажні категорії C1, C1E, C або CE не пізніше 10 вересня 2009 року, або пасажирські категорії D1, D1E, D або DE не пізніше 10 вересня 2008 року.",
        "Також короткий курс призначений для водіїв, яким необхідно продовжити або оновити раніше отриману професійну кваліфікацію КОД 95.",
      ]),
      section("Скільки триває навчання", [
        "5 днів (35 годин) — стандартний курс. 3 дні (21 година) — скорочений курс за наявності чинного свідоцтва ADR. Скорочення програми на 14 годин передбачене для водіїв вантажних категорій за дотримання вимог.",
        "Остаточна тривалість навчання визначається після перевірки документів.",
      ]),
      section("Чи потрібно складати іспит", [
        "Ні. Після короткого КОД 95 державний кваліфікаційний іспит складати не потрібно. Після завершення курсу водій отримує підтвердження проходження періодичного навчання у встановленому порядку.",
      ]),
      section("Як записатися", [
        "Навчальний центр BAZA проводить періодичне навчання КОД 95 у Польщі. Допоможемо перевірити документи, підібрати програму і підготуватися до навчання. Консультації та запис доступні в наших офісах у Мінську і Варшаві.",
      ]),
      section("Важливо", [
        "Можливість проходження короткого курсу визначається індивідуально з урахуванням дати отримання водійських категорій, раніше пройденого навчання та наявних документів.",
      ]),
    ],
    {
steps: [
        {
          title: "Медкомісія та психотест",
          text: "Перед отриманням КОД 95 необхідно пройти медичне та психологічне обстеження. Допоможемо організувати їх у Польщі — зазвичай за один день. Вартість орієнтовно 350–400 zł, оплата в медичному закладі.",
        },
        {
          title: "Отримання PKZ",
          text: "PKZ (Profil Kierowcy Zawodowego) — електронний профіль водія, необхідний для навчання КОД 95 у Польщі. Перевіряємо та готуємо документи, допомагаємо із заявою, у передбачених випадках оформлюємо PKZ за довіреністю.",
        },
        {
          title: "Навчання КОД 95",
          text: "Короткий курс — 35 годин (зазвичай 5 днів). За наявності відповідного чинного свідоцтва ADR можливе скорочення до 21 години (3 дні). Державний іспит після короткого курсу не потрібен.",
        },
        {
          title: "Картка кваліфікації водія",
          text: "Після успішного завершення навчання оформлюється документ, що підтверджує кваліфікацію. Для водіїв з іноземними посвідченнями це може бути польська Karta Kwalifikacji Kierowcy. У передбачених випадках отримуємо документ за довіреністю.",
        },
        {
          title: "Доставка готового документа",
          text: "Після отримання готової картки узгодимо зручний спосіб її передачі та за можливості організуємо відправку на вказану адресу.",
        },
      ],
      checklist: [
        "Паспорт і чинне водійське посвідчення",
        "Документи легального перебування в Польщі",
        "Свідоцтво ADR — якщо плануєте скорочений курс",
        "Медкомісія і психотест — підкажемо, де пройти",
      ],
    },
  ),
  "long-course": page(
    "Первинна професійна кваліфікація водіїв — теорія, практика і державний іспит у Польщі.",
    [
      section("Кому потрібен довгий курс", [
        "Довгий КОД 95 необхідний, як правило, водіям, які вперше отримали вантажні категорії C1, C1E, C або CE після 10 вересня 2009 року, або пасажирські категорії D1, D1E, D або DE після 10 вересня 2008 року — і раніше не проходили відповідну первинну професійну кваліфікацію КОД 95.",
      ]),
      section("Тривалість навчання", [
        "140 годин — прискорена первинна кваліфікація. Для водіїв вантажівок C/CE — зазвичай з 21 року, автобусів D/DE — з 23 років. Для окремих категорій і видів перевезень передбачені нижчі вікові пороги.",
        "280 годин — повна первинна кваліфікація. Дозволяє за дотримання вимог працювати на вантажівках C/CE з 18 років, а на автобусах D/DE — зазвичай з 21 року. Для деяких пасажирських перевезень у Польщі передбачені винятки.",
        "Обидві програми включають теоретичне навчання, практичні заняття і державний кваліфікаційний іспит. Відповідну програму визначаємо після перевірки документів, віку, виду перевезень і раніше отриманої кваліфікації.",
      ]),
    ],
    {
steps: [
        {
          title: "Медкомісія та психотест",
          text: "Перед отриманням КОД 95 необхідно пройти медичне та психологічне обстеження. Допоможемо організувати їх у Польщі — зазвичай за один день. Вартість орієнтовно 350–400 zł, оплата в медичному закладі.",
        },
        {
          title: "Отримання PKZ",
          text: "PKZ (Profil Kierowcy Zawodowego) — електронний профіль водія, необхідний для навчання КОД 95 у Польщі. Перевіряємо та готуємо документи, допомагаємо із заявою, у передбачених випадках оформлюємо PKZ за довіреністю.",
        },
        {
          title: "Навчання КОД 95",
          text: "140 або 280 годин — залежно від віку, водійських категорій і необхідної кваліфікації. Після довгого курсу необхідно скласти державний кваліфікаційний іспит — допомагаємо підготуватися та пояснюємо порядок його проходження.",
        },
        {
          title: "Картка кваліфікації водія",
          text: "Після успішного завершення навчання оформлюється документ, що підтверджує кваліфікацію. Для водіїв з іноземними посвідченнями це може бути польська Karta Kwalifikacji Kierowcy. У передбачених випадках отримуємо документ за довіреністю.",
        },
        {
          title: "Доставка готового документа",
          text: "Після отримання готової картки узгодимо зручний спосіб її передачі та за можливості організуємо відправку на вказану адресу.",
        },
      ],
    },
  ),
  "code95-lt-short": page(
    "Періодичне навчання професійних водіїв у Литві — допоможемо підібрати програму і організувати запис.",
    [
      section("Кому підходить короткий курс", [
        "Короткий КОД 95 підходить водіям, які вперше отримали вантажні категорії C1, C1E, C або CE до 10 вересня 2009 року, або пасажирські категорії D1, D1E, D або DE до 10 вересня 2008 року.",
        "Також програма призначена для водіїв, яким необхідно продовжити або оновити раніше отриману професійну кваліфікацію КОД 95.",
      ]),
      section("Скільки триває навчання", [
        "35 годин — стандартна програма періодичного навчання. Навчання проводиться у відповідних навчальних центрах Литви. Можливість дистанційного вивчення окремих частин програми і розклад уточнюються під час запису.",
      ]),
      section("Чи потрібно складати іспит", [
        "Окремий державний кваліфікаційний іспит, передбачений для первинної кваліфікації, після періодичного навчання не потрібен. Після завершення курсу водій отримує підтвердження проходження періодичного навчання у встановленому порядку.",
      ]),
      section("Як записатися", [
        "BAZA допоможе підібрати відповідну програму в Литві, перевірити необхідні документи і організувати запис у відповідний навчальний центр. Можливість проходження навчання і подальшого оформлення документів визначається індивідуально.",
      ]),
    ],
    {
      steps: [
        {
          title: "Консультація та перевірка документів",
          text: "Перевіряємо документи, визначаємо необхідну програму та можливість проходження обраного курсу в Литві.",
        },
        {
          title: "Запис на навчання",
          text: "Допомагаємо записатися до литовського навчального центру, узгоджуємо терміни, вартість і формат навчання.",
        },
        {
          title: "Дистанційне навчання",
          text: "Водій отримує доступ до навчальної платформи та проходить заняття, передбачені програмою. Після короткого курсу кваліфікаційний іспит не потрібен. Можливість пройти курс без поїздки до Литви уточнюємо до запису.",
        },
        {
          title: "Литовський сертифікат КОД 95",
          text: "Після успішного завершення програми литовський навчальний центр оформлює паперовий сертифікат КОД 95. Допомагаємо організувати отримання готового документа.",
        },
        {
          title: "Пластикова картка КОД 95",
          text: "За потреби можна оформити пластикову картку кваліфікації: литовську — через Regitra (первинне оформлення потребує особистого відвідування), польську — через польський ужонд на підставі литовського сертифіката. У передбачених випадках отримуємо картку за довіреністю.",
        },
        {
          title: "Отримання документів",
          text: "Організуємо передачу готового сертифіката або картки. За можливості надішлемо документи на узгоджену адресу.",
        },
      ],
    },
  ),
  "code95-lt-long": page(
    "Первинна професійна кваліфікація водіїв у Литві — консультація та організація запису.",
    [
      section("Кому необхідний довгий курс", [
        "Довгий КОД 95 необхідний, як правило, водіям, які вперше отримали вантажні категорії C1, C1E, C або CE починаючи з 10 вересня 2009 року, або пасажирські категорії D1, D1E, D або DE починаючи з 10 вересня 2008 року — і раніше не проходили відповідну первинну професійну кваліфікацію КОД 95.",
      ]),
      section("Тривалість навчання", [
        "140 годин — прискорена первинна кваліфікація. Призначена, зокрема, для водіїв вантажівок C/CE від 21 року і автобусів D/DE від 23 років. Для окремих категорій і видів перевезень передбачені інші вікові умови.",
        "280 годин — повна первинна кваліфікація. Дозволяє за дотримання вимог працювати на вантажівках C/CE з 18 років, а на автобусах D/DE — зазвичай з 21 року.",
        "Обидві програми включають теоретичне навчання, практичні заняття і кваліфікаційний іспит. Відповідна програма визначається після перевірки документів, віку і раніше отриманої кваліфікації.",
      ]),
      section("Чи потрібно складати іспит", [
        "Так. Після довгого КОД 95 передбачений кваліфікаційний іспит. У Литві оцінка професійної кваліфікації проводиться в системі професійного навчання — окремо складати іспит з КОД 95 безпосередньо в Regitra не потрібно.",
        "За відповідної організації іспит може проходити на базі навчального центру, де проводилося навчання. Місце проведення, дату і умови складання іспиту уточнюємо до запису.",
      ]),
      section("Як записатися", [
        "BAZA допомагає підібрати програму первинної кваліфікації КОД 95 у Литві, перевірити необхідні документи і організувати запис у відповідний навчальний центр. Навчання проводиться уповноваженими навчальними організаціями Литви.",
        "Можливість проходження програми залежить від документів, громадянства, місця проживання або працевлаштування та інших установлених вимог.",
      ]),
    ],
    {
steps: [
        {
          title: "Консультація та перевірка документів",
          text: "Перевіряємо документи, визначаємо необхідну програму та можливість проходження обраного курсу в Литві.",
        },
        {
          title: "Запис на навчання",
          text: "Допомагаємо записатися до литовського навчального центру, узгоджуємо терміни, вартість і формат навчання.",
        },
        {
          title: "Дистанційне навчання",
          text: "Водій отримує доступ до навчальної платформи та проходить заняття, передбачені програмою. Після довгого курсу необхідно скласти кваліфікаційний іспит — можливість дистанційного складання та потребу в практичних заняттях уточнюємо до початку навчання.",
        },
        {
          title: "Литовський сертифікат КОД 95",
          text: "Після успішного завершення програми литовський навчальний центр оформлює паперовий сертифікат КОД 95. Допомагаємо організувати отримання готового документа.",
        },
        {
          title: "Пластикова картка КОД 95",
          text: "За потреби можна оформити пластикову картку кваліфікації: литовську — через Regitra (первинне оформлення потребує особистого відвідування), польську — через польський ужонд на підставі литовського сертифіката. У передбачених випадках отримуємо картку за довіреністю.",
        },
        {
          title: "Отримання документів",
          text: "Організуємо передачу готового сертифіката або картки. За можливості надішлемо документи на узгоджену адресу.",
        },
      ],
    },
  ),
  "driver-card": page(
    "Підготовка документів і супровід подання заяви через офіційний сервіс Info-Car (PWPW).",
    [
      section("Кому підходить послуга", [
        "Допомагаємо водіям, яким необхідно отримати картку водія вперше — для роботи з цифровим тахографом, продовжити чинну картку, замінити картку при зміні даних, а також відновити картку в разі втрати, крадіжки або пошкодження.",
        "Можливість оформлення польської картки визначається після перевірки документів і установлених вимог.",
      ]),
      section("На який термін видається картка", [
        "Зазвичай до 5 років. Фактичний термін дії визначається з урахуванням водійського посвідчення і вимог.",
      ]),
      section("Чим картка водія відрізняється від КОД 95", [
        "Картка водія для тахографа використовується для ідентифікації водія і реєстрації даних про його роботу, час керування транспортним засобом і відпочинок. КОД 95 підтверджує професійну кваліфікацію водія. Це різні документи, призначені для різних цілей.",
      ]),
      section("Як дізнатися вартість оформлення", [
        "BAZA допоможе перевірити документи, визначити порядок подання заяви і повідомить повну вартість супроводу. Вартість наших послуг і офіційний платіж за виготовлення картки вказуються окремо.",
      ]),
      section("Важлива інформація", [
        "BAZA надає консультаційні послуги і допомагає підготувати та подати заяву на картку водія для цифрового тахографа. Офіційну перевірку заяви, виготовлення і видачу картки здійснює Polska Wytwórnia Papierów Wartościowych S.A. (PWPW).",
        "BAZA не є державним органом або офіційним виготовлювачем карток. Можливість видачі картки залежить від дотримання вимог і результатів перевірки заяви.",
      ]),
    ],
    {
      steps: [
        {
          title: "Консультація і перевірка документів",
          text: "Перевіряємо наявні документи і визначаємо можливість оформлення польської картки водія. Пояснюємо порядок подання і необхідні дії.",
        },
        {
          title: "Підготовка заяви",
          text: "Допомагаємо підготувати необхідні документи, перевірити правильність даних і заповнити заяву польською мовою.",
        },
        {
          title: "Подання через Info-Car (PWPW)",
          text: "Організуємо подання заяви через офіційний сервіс Info-Car з дотриманням порядку підписання і надання документів. За потреби допомагаємо підготувати документи для поштового відправлення.",
        },
        {
          title: "Перевірка статусу заяви",
          text: "Допомагаємо відстежувати статус розгляду заяви і виготовлення картки. За потреби консультуємо щодо усунення зауважень.",
        },
        {
          title: "Отримання картки водія",
          text: "Після позитивного розгляду заяви PWPW виготовляє картку водія і направляє її за вказаною адресою у встановленому порядку.",
        },
      ],
    },
  ),
  "lt-retrain": page(
    "Консультація і супровід оформлення польського КОД 95 на підставі литовського сертифіката.",
    [
      section("Кому підходить послуга", [
        "Водіям, які вже мають литовський сертифікат КОД 95 паперового зразка і хочуть оформити польський КОД 95. Водіям, які планують пройти навчання КОД 95 у Литві з подальшим оформленням польських документів.",
        "А також водіям, які працюють або планують працювати в польській транспортній компанії і потребують підтвердження професійної кваліфікації.",
      ]),
      section("Чи потрібно повторно проходити навчання в Польщі", [
        "Як правило, ні. Польське законодавство передбачає можливість оформлення картки кваліфікації водія на підставі відповідного свідоцтва професійної кваліфікації, виданого в іншій державі ЄС.",
        "Можливість оформлення без повторного навчання визначається після перевірки литовського сертифіката, водійських документів і вимог.",
      ]),
      section("Як дізнатися вартість", [
        "BAZA допоможе перевірити документи, визначити можливий порядок оформлення і розрахувати вартість необхідного супроводу.",
      ]),
      section("Важливо", [
        "BAZA надає консультаційні послуги, допомагає організувати навчання в Литві і супроводить підготовку документів для офіційних процедур у Польщі. Можливість оформлення польського КОД 95 залежить від юридичної сили литовського сертифіката, статусу водія і рішення уповноваженого польського органу. Позитивне рішення не гарантується.",
      ]),
    ],
    {
      steps: [
        {
          title: "Перевірка документів",
          text: "Перевіряємо водійське посвідчення, наявний литовський сертифікат КОД 95 та інші необхідні документи. Визначаємо можливість оформлення польських документів на підставі отриманої кваліфікації.",
        },
        {
          title: "Навчання в Литві — за потреби",
          text: "Якщо у водія ще немає литовського КОД 95, допомагаємо визначити можливість проходження короткої або довгої програми в Литві і організуємо запис у відповідний навчальний центр.",
        },
        {
          title: "Отримання литовського сертифіката",
          text: "Після успішного завершення програми і кваліфікаційних процедур водій отримує литовський сертифікат КОД 95 паперового зразка.",
        },
        {
          title: "Оформлення польського КОД 95",
          text: "Допомагаємо підготувати документи і заяву для отримання польської картки кваліфікації водія (Karta Kwalifikacji Kierowcy). За наявності передбачених законодавством підстав польський уповноважений орган розглядає документи, що підтверджують кваліфікацію, отриману в Литві.",
        },
        {
          title: "Отримання польського документа",
          text: "Після позитивного розгляду заяви уповноважений польський орган видає відповідну картку кваліфікації водія з кодом 95.",
        },
      ],
      checklist: [
        "Литовський сертифікат КОД 95 паперового зразка",
        "Водійське посвідчення і паспорт",
        "Фото на документ — за вимогами польського органу",
        "Решту пакета визначимо після перевірки вашої ситуації",
      ],
    },
  ),
  consultations: page(
    "Перевірка документів і допомога в підготовці до роботи водієм у Європі.",
    [
      section("Плануєте працювати водієм у Європі?", [
        "Навчальний центр BAZA допоможе розібратися у вимогах, оцінити наявні документи і визначити подальші кроки для підготовки до роботи водієм у ЄС.",
        "Консультуємо як початківців, так і фахівців з досвідом міжнародних перевезень.",
      ]),
      section("Перевірка документів водія", [
        "Допоможемо розібратися, які документи у вас уже є, які можуть знадобитися додатково і на що необхідно звернути увагу перед початком роботи.",
      ]),
      section("Підбір програми КОД 95", [
        "Перевіримо дату отримання водійських категорій і інформацію про раніше пройдене навчання. Допоможемо визначити відповідну програму КОД 95 у Польщі або Литві з урахуванням вашої кваліфікації і документів.",
      ]),
      section("Картка водія для тахографа", [
        "Пояснимо вимоги до отримання, продовження або заміни картки водія. За потреби допоможемо підготувати документи і заяву для подання через офіційний сервіс Info-Car (PWPW).",
      ]),
      section("Підготовка до роботи в Європі", [
        "Розповімо про основні професійні вимоги до водіїв міжнародних перевезень і допоможемо визначити послідовність необхідних дій. Якщо у вас нестандартна ситуація з документами або кваліфікацією, розглянемо можливі варіанти вирішення.",
        "З питань, що потребують спеціальних юридичних або міграційних знань, рекомендуємо звернутися до профільних фахівців.",
      ]),
      section("Важлива інформація", [
        "BAZA надає інформаційно-консультаційні послуги з питань професійної підготовки водіїв і допомагає з підготовкою документів у рамках послуг, що надаються.",
        "Наші консультації не замінюють офіційних рішень державних органів і не гарантують отримання документів або працевлаштування. З питань, що потребують спеціальної юридичної, міграційної або бухгалтерської кваліфікації, рекомендуємо звертатися до відповідних фахівців.",
      ]),
    ],
    {
      steps: [
        { title: "Звернення", text: "Ви описуєте свою ситуацію і ставите запитання." },
        {
          title: "Аналіз документів",
          text: "Ми вивчаємо надану інформацію і документи, уточнюємо необхідні деталі.",
        },
        {
          title: "Рекомендації",
          text: "Пояснюємо можливі варіанти дій, їх послідовність і вимоги, які необхідно виконати.",
        },
        {
          title: "Додаткова допомога",
          text: "За потреби пропонуємо відповідні програми навчання або послуги супроводу документів BAZA.",
        },
      ],
    },
  ),
};

export function localizedDetail(locale: Locale, id: ServiceId): ServicePageDetail {
  if (locale === "pl") return pl[id];
  if (locale === "uk") return uk[id];
  const service = SERVICES.find((item) => item.id === id);
  if (!service) {
    return { lead: "", sections: [] };
  }
  return getServicePageDetail(service);
}
