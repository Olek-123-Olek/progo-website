import { LEGAL } from "@/lib/legal";
import { privacyChoicesEn, privacyEn } from "@/lib/privacy/content-en";
import { privacyChoicesPl, privacyPl } from "@/lib/privacy/content-pl";
import type { PrivacyChoicesDocument, PrivacyDocument, PrivacySection } from "@/lib/privacy/types";
import type { Locale } from "@/i18n/routing";

type Pack = {
  label: string;
  title: string;
  updatedPrefix: string;
  tocTitle: string;
  backHome: string;
  contactCta: string;
  privacyChoicesLink: string;
  requestAccessLabel: string;
  intro: string[];
  sectionTitles: string[];
  bulletsBySection: Partial<Record<string, string[]>>;
  paragraphsBySection: Partial<Record<string, string[]>>;
  choices: {
    title: string;
    intro: string[];
    privacyPolicyLink: string;
    requestAccessLabel: string;
    sectionTitles: string[];
    paragraphsBySection: Partial<Record<string, string[]>>;
    bulletsBySection: Partial<Record<string, string[]>>;
  };
};

function applyPack(base: PrivacyDocument, pack: Pack): PrivacyDocument {
  const sections: PrivacySection[] = base.sections.map((section, index) => ({
    ...section,
    title: pack.sectionTitles[index] ?? section.title,
    paragraphs: pack.paragraphsBySection[section.id] ?? section.paragraphs,
    bullets: pack.bulletsBySection[section.id] ?? section.bullets,
  }));

  return {
    label: pack.label,
    title: pack.title,
    updatedPrefix: pack.updatedPrefix,
    tocTitle: pack.tocTitle,
    backHome: pack.backHome,
    contactCta: pack.contactCta,
    privacyChoicesLink: pack.privacyChoicesLink,
    requestAccessLabel: pack.requestAccessLabel,
    intro: pack.intro,
    sections,
  };
}

function applyChoicesPack(base: PrivacyChoicesDocument, pack: Pack["choices"] & Pick<Pack, "label" | "updatedPrefix" | "tocTitle" | "backHome">): PrivacyChoicesDocument {
  return {
    label: pack.label,
    title: pack.title,
    updatedPrefix: pack.updatedPrefix,
    tocTitle: pack.tocTitle,
    backHome: pack.backHome,
    privacyPolicyLink: pack.privacyPolicyLink,
    requestAccessLabel: pack.requestAccessLabel,
    intro: pack.intro,
    sections: base.sections.map((section, index) => ({
      ...section,
      title: pack.sectionTitles[index] ?? section.title,
      paragraphs: pack.paragraphsBySection[section.id] ?? section.paragraphs,
      bullets: pack.bulletsBySection[section.id] ?? section.bullets,
    })),
  };
}

const company = LEGAL.companyName;
const email = LEGAL.dataProtectionEmail;

const ukPack: Pack = {
  label: "Юридичне",
  title: "Політика конфіденційності",
  updatedPrefix: "Останнє оновлення",
  tocTitle: "На цій сторінці",
  backHome: "На головну",
  contactCta: "Зв'язатися",
  privacyChoicesLink: "Вибір конфіденційності та запити щодо акаунта",
  requestAccessLabel: "Надіслати запит щодо приватності",
  intro: [
    `Ця Політика конфіденційності пояснює, як ${company} («ProGo», «ми») обробляє персональні дані під час використання вебсайту ProGo (progo.one), логістичної платформи ProGo, мобільних застосунків ProGo Driver і ProGo Dispatcher та пов'язаних логістичних, комунікаційних, документних і сервісних послуг.`,
    "Документ призначений для бізнес-користувачів — перевізників, диспетчерів, водіїв, клієнтів та інших уповноважених учасників — а також для відвідувачів публічного сайту.",
    "Ми не продаємо персональні дані.",
  ],
  sectionTitles: [
    "1. Хто ми",
    "2. Сфера застосування цієї політики",
    "3. Які персональні дані ми можемо обробляти",
    "4. Дані про місцезнаходження",
    "5. Як ми використовуємо персональні дані",
    "6. Правові підстави за GDPR",
    "7. Бізнес-клієнти та ролі користувачів",
    "8. Як дані передаються",
    "9. Міжнародні передачі даних",
    "10. Зберігання даних",
    "11. Безпека",
    "12. Ваші права",
    "13. Видалення акаунта та вибір конфіденційності",
    "14. Cookies і технології сайту",
    "15. Діти",
    "16. Зміни цієї політики",
    "17. Контакт",
  ],
  paragraphsBySection: {
    "who-we-are": [
      `${company} надає спільну операційну систему логістики для перевізників, диспетчерів, водіїв, клієнтів та інших уповноважених бізнес-користувачів.`,
      LEGAL.address
        ? `Контакти контролера: ${company}, ${LEGAL.address}. Email: ${LEGAL.email}.`
        : `Для запитів щодо приватності пишіть на ${LEGAL.email}. Юридична назва компанії, поштова адреса та ідентифікатори будуть опубліковані після підтвердження.`,
      `Контакт із захисту даних: ${email}.`,
    ],
    "scope": [
      "Ця політика охоплює обробку персональних даних під час використання таких ресурсів і функцій:",
    ],
    "data-we-process": [
      "Склад даних залежить від того, як ви користуєтеся ProGo. Ми можемо обробляти такі категорії даних:",
    ],
    "location-data": [
      "ProGo не надає власного GPS-відстеження автомобілів у реальному часі. Перевізник може вказати для конкретного автомобіля власний GPS-сервіс і переглядати його місцезнаходження онлайн через цей сервіс.",
      "Збирання координат і доступ до них у зовнішньому сервісі залежать від налаштувань перевізника й умов постачальника GPS. Доступ до замовлення в ProGo сам по собі не надає доступу до GPS перевізника.",
      "Позначка на карті може вказувати на заплановану зупинку. Водій оновлює статус рейсу й додає фото та документи. Команда й клієнт бачать оновлення та ETA відповідно до своїх прав. Ці дані не підтверджують поточне місцезнаходження автомобіля.",
      "Відомості про місця перевезення доступні уповноваженим учасникам і, за потреби, постачальникам карт, хостингу й засобів зв’язку.",
    ],
    "how-we-use": [
      "Ми використовуємо персональні дані, щоб:",
    ],
    "legal-bases": [
      "Якщо діє GDPR, залежно від мети обробки ми спираємося на одну або кілька правових підстав:",
    ],
    "business-customers": [
      "ProGo призначений насамперед для бізнесу. Перевізник чи компанія-клієнт часто визначає, хто з працівників, водіїв і партнерів має доступ і які відомості вносять до системи.",
      "Коли організація визначає мету й засоби обробки робочих або логістичних даних, ProGo може діяти як обробник від її імені. Щодо роботи сайту, адміністрування облікових записів, безпеки, підтримки й власної аналітики ProGo може бути контролером.",
      "Якщо ви користуєтеся ProGo через роботодавця чи партнера, ознайомтеся також із внутрішніми правилами цієї організації. Цей загальний опис не визначає умов конкретного договору.",
    ],
    "sharing": [
      "Ми передаємо дані лише в обсязі, необхідному для роботи сервісу, і в межах закону. Одержувачами можуть бути:",
    ],
    "transfers": [
      "Деякі постачальники можуть обробляти дані за межами Європейського економічного простору, зокрема у США.",
      "Коли цього вимагає закон, ми застосовуємо відповідні механізми захисту, наприклад рішення про належний рівень захисту або стандартні договірні положення. Зберігання всіх даних виключно в Німеччині або ЄС не гарантується.",
    ],
    "retention": [
      "Ми зберігаємо дані лише протягом часу, необхідного для зазначених цілей. Враховуємо:",
    ],
    "security": [
      "Ми застосовуємо технічні й організаційні заходи відповідно до характеру даних і ризиків. Вони можуть охоплювати автентифікацію, контроль доступу за ролями, шифрування з’єднань (HTTPS), обмеження адміністративного доступу, моніторинг і резервне копіювання.",
      "Жоден спосіб передавання чи зберігання даних не гарантує абсолютної безпеки.",
    ],
    "rights": [
      "Залежно від застосовного законодавства, зокрема GDPR, ви можете мати право:",
    ],
    "account-deletion": [
      "Електронною поштою можна запросити видалення облікового запису або завантажених матеріалів, доступ до даних, їх виправлення чи відкликати добровільну згоду.",
      `Напишіть на ${email} з темою «Privacy Request» або скористайтеся посиланням на цій сторінці. Для виконання запиту може знадобитися перевірка особи й узгодження з вашою організацією.`,
      "Якщо обліковим записом керує компанія, деякі запити на виправлення або видалення спочатку має розглянути вона.",
      "Короткі інструкції для користувачів, зокрема App Store, є на сторінці «Вибір конфіденційності».",
    ],
    "cookies": [
      "На сайті ProGo ми використовуємо:",
    ],
    "children": [
      "ProGo — професійний сервіс для бізнесу, не призначений для дітей. Ми свідомо не збираємо персональні дані дітей для споживчих чи розважальних цілей.",
    ],
    "changes": [
      "На цій сторінці ми публікуємо чинну редакцію політики й дату останнього оновлення. Про суттєві зміни можемо додатково повідомляти на сайті, платформі або електронною поштою.",
    ],
    contact: [
      `Організація / бренд: ${company}`,
      LEGAL.address ? `Адреса: ${LEGAL.address}` : "Поштова адреса: буде опублікована після підтвердження.",
      `Загальний контакт: ${LEGAL.email}`,
      `Приватність / захист даних: ${email}`,
      "Сайт: https://www.progo.one",
    ],
  },
  bulletsBySection: {
    "scope": [
      "сайт ProGo та форми звернень",
      "облікові записи ProGo й автентифікація",
      "планування перевезень, керування автопарком і замовленнями",
      "карти, заплановані зупинки та GPS-сервіс перевізника",
      "листування, обмін документами та сповіщення",
      "підтримка клієнтів і пов’язане з нею листування",
      "мобільні застосунки ProGo Driver і ProGo Dispatcher",
    ],
    "data-we-process": [
      "ім’я, електронна адреса, телефон, компанія, роль та ідентифікатори входу",
      "дані компанії та її профілю",
      "номерний знак, тип, габарити, вантажопідйомність і статус автомобіля",
      "призначення водіїв і диспетчерів",
      "міста, поштові індекси й координати, введені для позначення зупинок",
      "відомості про GPS-сервіс, який перевізник указав для автомобіля",
      "місця завантаження й розвантаження, дати, час, номери замовлень, статуси та очікуваний час прибуття (ETA)",
      "повідомлення в чаті, завантажені документи, фото й файли",
      "IP-адреса, тип браузера і пристрою, операційна система, версія застосунку, відомості про збої та діагностику",
      "звернення до підтримки й дані форми на сайті (ім’я, електронна адреса, компанія, роль, повідомлення, мова)",
      "токени для доставки сповіщень на пристрій і в застосунку",
      "журнали автентифікації та безпеки, зокрема дані для обмеження кількості запитів за IP-адресою",
    ],
    "how-we-use": [
      "забезпечувати роботу сайту, платформи та обох мобільних застосунків ProGo",
      "перевіряти особу користувачів і керувати обліковими записами",
      "показувати автомобілі, замовлення та статуси рейсів",
      "відображати зупинки й очікуваний час прибуття",
      "планувати та координувати перевезення",
      "забезпечувати спілкування уповноважених користувачів",
      "організовувати обмін документами",
      "надсилати сповіщення й попередження",
      "надавати підтримку",
      "захищати систему від зловживань і шахрайства",
      "перевіряти надійність і діагностувати технічні проблеми",
      "виконувати вимоги законодавства",
      "удосконалювати сервіс на основі узагальнених відгуків і зауважень щодо його роботи",
    ],
    "legal-bases": [
      "виконання договору для надання замовлених вами або компанією функцій платформи та застосунків",
      "дії до укладення договору на ваш запит, зокрема відповідь на запит про демонстрацію",
      "виконання правових обов’язків зі зберігання або розкриття даних",
      "законні інтереси у захисті сервісу, запобіганні зловживанням, перевірці надійності сайту й удосконаленні продукту, якщо ваші права не переважають ці інтереси",
      "згода, коли вона потрібна, зокрема для додаткової аналітики сайту або певних дозволів пристрою",
    ],
    "sharing": [
      "ваша компанія та її уповноважені працівники",
      "диспетчери, водії, перевізники, клієнти й інші уповноважені учасники перевезення",
      "постачальники хостингу, зокрема Vercel для сайту та його серверних API",
      "сервіс Resend для доставки повідомлень із контактної форми",
      "постачальники баз даних Redis для лічильників і захисту від зловживань (Vercel KV або Upstash, якщо налаштовано)",
      "постачальники карт і пошуку місць під час використання цих функцій",
      "служби доставки сповіщень",
      "Vercel Analytics і Vercel Speed Insights лише після згоди на аналітику",
      "професійні консультанти й компетентні органи, коли цього вимагає закон",
    ],
    "retention": [
      "активність облікового запису й надання послуг",
      "перевезення та історію операцій",
      "законодавчі й бухгалтерські вимоги",
      "договірні зобов’язання перед компаніями",
      "вирішення спорів",
      "безпеку й запобігання зловживанням",
    ],
    "rights": [
      "отримувати доступ до своїх даних",
      "виправляти неточні дані",
      "вимагати видалення",
      "обмежувати обробку",
      "заперечувати проти окремих видів обробки",
      "отримувати надані вами дані у форматі, придатному для перенесення",
      "відкликати згоду, якщо на ній ґрунтується обробка",
      "подавати скаргу до компетентного органу захисту даних",
    ],
    "cookies": [
      "необхідні технології для роботи сайту й збереження вибору щодо аналітики у localStorage за ключем progo-cookie-consent",
      "Для лічильника візитів localStorage зберігає дату та до підтвердження запису — випадковий ідентифікатор. Дані замінюються під час наступного візиту в інший день за часом Варшави. Сервер зберігає позначку для захисту від повторів до 26 годин. Один візит на браузер за день. За місяць — сума денних візитів.",
      "Vercel Analytics і Vercel Speed Insights працюють лише за вашою згодою. Її можна надати в банері cookies або на сторінці «Вибір конфіденційності». На цій сторінці можна також відкликати згоду.",
      "обробку IP-адреси сервером для обмеження кількості звернень через форму, якщо налаштовано Redis/KV",
    ],
  },
  choices: {
    title: "Вибір конфіденційності",
    intro: [
      "Ця сторінка пояснює, як скористатися правами щодо доступу, виправлення, експорту та видалення даних у ProGo.",
      "Ця сторінка призначена для відвідувачів сайту, користувачів платформи та застосунків ProGo Driver і ProGo Dispatcher.",
    ],
    privacyPolicyLink: "Повна Політика конфіденційності",
    requestAccessLabel: "Написати email із запитом",
    sectionTitles: [
      "Як подати запит",
      "Корпоративні акаунти",
      "Вибір аналітики на сайті",
      "Дозволи геолокації",
      "Час відповіді",
    ],
    paragraphsBySection: {
      "company-accounts": [
        "Якщо ви користуєтеся ProGo через роботодавця чи партнера, деякі запити розглядаються разом із цією організацією, особливо щодо даних перевезень, внесених від її імені.",
      ],
      "website-choices": [
        "Ви можете дозволити аналітику або залишити лише необхідні технології в банері cookies чи на цій сторінці. Щоб змінити вибір або відкликати згоду, скористайтеся перемикачем і збережіть налаштування. Вибір діє в цьому браузері.",
      ],
      "location-choices": [
        "ProGo не надає власного GPS-відстеження. Перевізник може підключити до автомобіля власний GPS-сервіс. Щодо доступу до координат зверніться до перевізника чи постачальника GPS. Дозволи застосунків на геолокацію можна переглянути й змінити в налаштуваннях пристрою.",
      ],
      "response": [
        "Ми прагнемо відповідати на перевірені запити без невиправданих затримок і в передбачені законом строки.",
      ],
      "how-to-request": [
        `Напишіть на ${email} з темою «Privacy Request». Вкажіть ім'я, email, компанію (якщо є) і суть запиту.`,
      ],
    },
    bulletsBySection: {
      "how-to-request": [
        "Доступ до копії ваших даних",
        "Виправлення неточностей в обліковому записі чи профілі",
        "Експорт наданих вами даних у переносному форматі, коли це застосовно",
        "Закриття облікового запису або видалення конкретних матеріалів, якщо це можливо",
        "Відкликання добровільної згоди, зокрема на аналітику сайту",
      ],
    },
  },
};

const dePack: Pack = {
  label: "Rechtliches",
  title: "Datenschutzerklärung",
  updatedPrefix: "Zuletzt aktualisiert",
  tocTitle: "Auf dieser Seite",
  backHome: "Zur Startseite",
  contactCta: "Kontakt",
  privacyChoicesLink: "Datenschutzoptionen & Kontenanfragen",
  requestAccessLabel: "Datenschutzanfrage senden",
  intro: [
    `Diese Datenschutzerklärung erläutert, wie ${company} („ProGo“, „wir“) personenbezogene Daten verarbeitet, wenn Sie die ProGo-Website (progo.one), die ProGo-Logistikplattform, die Apps ProGo Driver und ProGo Dispatcher sowie zugehörige Logistik-, Kommunikations-, Dokumenten- und Support-Dienste nutzen.`,
    "Sie richtet sich an Geschäftsnutzer — Speditionen, Transporteure, Disponenten, Fahrer, Kunden und andere autorisierte Teilnehmer — sowie an Besucher unserer öffentlichen Website.",
    "Wir verkaufen keine personenbezogenen Daten.",
  ],
  sectionTitles: [
    "1. Wer wir sind",
    "2. Geltungsbereich dieser Datenschutzerklärung",
    "3. Personenbezogene Daten, die wir verarbeiten können",
    "4. Standortdaten",
    "5. Wie wir personenbezogene Daten verwenden",
    "6. Rechtsgrundlagen nach der DSGVO",
    "7. Geschäftskunden und Benutzerrollen",
    "8. Wie Daten weitergegeben werden",
    "9. Internationale Datenübermittlungen",
    "10. Speicherdauer",
    "11. Sicherheit",
    "12. Ihre Rechte",
    "13. Kontolöschung und Datenschutzoptionen",
    "14. Cookies und Website-Technologien",
    "15. Kinder",
    "16. Änderungen dieser Erklärung",
    "17. Kontakt",
  ],
  paragraphsBySection: {
    "who-we-are": [
      `${company} stellt ein gemeinsames Logistik-Betriebssystem für Speditionen, Transporteure, Disponenten, Fahrer, Kunden und andere autorisierte Geschäftsnutzer bereit.`,
      LEGAL.address
        ? `Kontaktdaten des Verantwortlichen: ${company}, ${LEGAL.address}. E-Mail: ${LEGAL.email}.`
        : `Für Datenschutz- und Rechtsanfragen kontaktieren Sie uns unter ${LEGAL.email}. Eingetragener Firmenname, Postanschrift und Unternehmenskennungen werden nach Bestätigung veröffentlicht.`,
      `Datenschutzkontakt: ${email}.`,
    ],
    "scope": [
      "Diese Erklärung gilt für die Verarbeitung personenbezogener Daten im Zusammenhang mit folgenden Angeboten:",
    ],
    "data-we-process": [
      "Je nach Nutzung können wir folgende Daten verarbeiten. Nicht jede Kategorie betrifft alle Nutzer.",
    ],
    "location-data": [
      "ProGo bietet keine eigene GPS-Ortung von Fahrzeugen in Echtzeit an. Der Frachtführer kann für jedes Fahrzeug seinen eigenen GPS-Dienst hinterlegen und darüber den Standort online abrufen.",
      "Die Erfassung und der Zugriff auf Positionsdaten richten sich nach den Einstellungen des Frachtführers und den Bedingungen des GPS-Anbieters. Der Zugriff auf einen Auftrag gewährt keinen automatischen Zugriff auf den GPS-Dienst.",
      "Eine Markierung kann einen geplanten Halt bezeichnen. Fahrer aktualisieren den Status und laden Fotos und Dokumente hoch. Team und Kunde sehen Änderungen und ETA entsprechend ihren Rechten. Daraus lässt sich der aktuelle Standort nicht sicher ableiten.",
      "Ortsangaben zum Auftrag sind nur für Berechtigte und bei Bedarf für Karten-, Hosting- und Kommunikationsdienste zugänglich.",
    ],
    "how-we-use": [
      "Wir verwenden personenbezogene Daten für folgende Zwecke:",
    ],
    "legal-bases": [
      "Soweit die DSGVO gilt, stützen wir die Verarbeitung je nach Vorgang auf eine oder mehrere Rechtsgrundlagen:",
    ],
    "business-customers": [
      "ProGo richtet sich vor allem an Unternehmen. Häufig bestimmt das Transportunternehmen oder der Geschäftskunde, welche Mitarbeiter, Fahrer und Partner Zugang haben und welche Betriebsdaten erfasst werden.",
      "Bestimmt die Organisation Zwecke und Mittel der Verarbeitung von Arbeits- oder Logistikdaten, kann ProGo als Auftragsverarbeiter oder Dienstleister handeln. Für Websitebetrieb, Kontoverwaltung, Sicherheit, Support und gegebenenfalls eigene Produktanalysen kann ProGo selbst verantwortlich sein.",
      "Wenn Sie ProGo über Ihren Arbeitgeber oder einen Partner nutzen, beachten Sie auch dessen interne Richtlinien. Diese allgemeine Beschreibung legt keine individuellen Vertragsbedingungen fest.",
    ],
    "sharing": [
      "Wir übermitteln Daten nur, soweit dies für den Betrieb erforderlich und gesetzlich zulässig ist. Mögliche Empfänger sind:",
    ],
    "transfers": [
      "Einige Anbieter können Daten außerhalb des Europäischen Wirtschaftsraums verarbeiten, auch in den USA.",
      "Soweit erforderlich, nutzen wir geeignete Übermittlungsgrundlagen wie Angemessenheitsbeschlüsse oder Standardvertragsklauseln. Eine ausschließliche Speicherung in Deutschland oder der EU ist nicht garantiert.",
    ],
    "retention": [
      "Wir speichern personenbezogene Daten nur so lange, wie dies für die beschriebenen Zwecke erforderlich ist. Maßgeblich sind:",
    ],
    "security": [
      "Wir treffen dem Risiko und der Art der Daten angemessene technische und organisatorische Maßnahmen. Dazu können Authentifizierung, Zugriffskontrollen, Rollenrechte, HTTPS, eingeschränkte Administratorrechte, Überwachung und Sicherungskopien gehören.",
      "Keine Übertragung oder Speicherung ist völlig sicher. Absolute Sicherheit können wir nicht garantieren.",
    ],
    "rights": [
      "Je nach anwendbarem Recht, einschließlich der DSGVO, können Sie folgende Rechte haben:",
    ],
    "account-deletion": [
      "Sie können per E-Mail Auskunft, Berichtigung, Kontolöschung oder Löschung hochgeladener Inhalte beantragen oder eine freiwillige Einwilligung widerrufen.",
      `Schreiben Sie an ${email} mit dem Betreff „Privacy Request“ oder nutzen Sie den Link auf dieser Seite. Wir müssen gegebenenfalls Ihre Identität prüfen und uns bei Firmenkonten mit Ihrer Organisation abstimmen.`,
      "Verwaltet Ihr Unternehmen das Konto, muss es bestimmte Lösch- oder Berichtigungsanträge eventuell zuerst bearbeiten.",
      "Die Seite „Datenschutzoptionen“ enthält eine Kurzanleitung, auch für Nutzer des App Store.",
    ],
    "cookies": [
      "Auf der ProGo-Website nutzen wir:",
    ],
    "children": [
      "ProGo ist ein professioneller Logistikdienst für Unternehmen und richtet sich nicht an Kinder. Wir erfassen wissentlich keine Daten von Kindern für Konsum- oder Unterhaltungszwecke.",
    ],
    "changes": [
      "Hier veröffentlichen wir die aktuelle Fassung und das Datum der letzten Änderung. Über wesentliche Änderungen informieren wir gegebenenfalls auch auf der Website, über die Plattform oder per E-Mail.",
    ],
    contact: [
      `Organisation / Marke: ${company}`,
      LEGAL.address ? `Postanschrift: ${LEGAL.address}` : "Postanschrift: wird nach Bestätigung veröffentlicht.",
      `Allgemeiner Kontakt: ${LEGAL.email}`,
      `Datenschutz: ${email}`,
      "Website: https://www.progo.one",
    ],
  },
  bulletsBySection: {
    "scope": [
      "ProGo-Website und Kontaktformulare",
      "Plattformkonten und Anmeldung",
      "Transportplanung, Fuhrpark- und Auftragsverwaltung",
      "Karten, geplante Halte und GPS-Dienst des Transportunternehmens",
      "Nachrichten, Dokumentenaustausch, Warnungen und Benachrichtigungen",
      "Kundendienst und zugehörige Kommunikation",
      "mobile Apps ProGo Driver und ProGo Dispatcher",
    ],
    "data-we-process": [
      "Name, E-Mail-Adresse, Telefonnummer, Unternehmen, Rolle und Anmeldekennungen",
      "Unternehmens- und Profildaten",
      "Kennzeichen, Fahrzeugtyp, Abmessungen, Nutzlast und Einsatzstatus",
      "Zuordnung von Fahrern und Disponenten",
      "für Halte eingegebene Orte, Postleitzahlen und Koordinaten",
      "Angaben zum GPS-Dienst, den der Frachtführer für ein Fahrzeug hinterlegt hat",
      "Be- und Entladeorte, Termine, Uhrzeiten, Referenzen, Status und voraussichtliche Ankunftszeit (ETA)",
      "Nachrichten, Chats, hochgeladene Dokumente, Fotos und Dateien",
      "IP-Adresse, Browser, Gerätetyp, Betriebssystem, App-Version, Absturz- und Diagnosedaten",
      "Supportanfragen und Formulardaten (Name, E-Mail, Unternehmen, Rolle, Nachricht, Sprache)",
      "Tokens für Push- und App-Benachrichtigungen",
      "Anmelde- und Sicherheitsprotokolle einschließlich IP-basierter Daten zur Begrenzung von Anfragen",
    ],
    "how-we-use": [
      "Betrieb der Website, der Plattform und beider ProGo-Apps",
      "Anmeldung und Kontoverwaltung",
      "Anzeige von Fahrzeugen, Aufträgen und Statusmeldungen",
      "Anzeige von Halten und voraussichtlichen Ankunftszeiten",
      "Transportplanung und Koordination",
      "Kommunikation zwischen berechtigten Nutzern",
      "Dokumentenaustausch",
      "Benachrichtigungen und Warnungen",
      "Kundendienst",
      "Schutz vor Missbrauch und Betrug",
      "Überwachung der Zuverlässigkeit und Fehlerdiagnose",
      "Erfüllung rechtlicher Pflichten",
      "Verbesserung des Dienstes anhand zusammengefasster oder betrieblicher Rückmeldungen",
    ],
    "legal-bases": [
      "Vertragserfüllung für bestellte Plattform- und App-Funktionen",
      "vorvertragliche Maßnahmen auf Anfrage, etwa bei Kontakt- oder Demoanfragen",
      "gesetzliche Pflichten zur Aufbewahrung oder Offenlegung",
      "berechtigte Interessen an Sicherheit, Missbrauchsschutz, Zuverlässigkeit der Website und Produktverbesserung, sofern Ihre Rechte nicht überwiegen",
      "Einwilligung, soweit erforderlich, etwa für optionale Webanalyse oder bestimmte Geräteberechtigungen",
    ],
    "sharing": [
      "Ihr Unternehmen und dessen berechtigte Mitarbeiter",
      "Disponenten, Fahrer, Frachtführer, Kunden und weitere berechtigte Beteiligte",
      "Hosting-Anbieter, derzeit Vercel für Website und zugehörige Serverless-APIs",
      "Resend für E-Mails aus dem Kontaktformular",
      "Datenbank- und Redis-Dienste für Aufrufzähler und Missbrauchsschutz (Vercel KV oder Upstash, falls eingerichtet)",
      "Anbieter von Karten und Ortssuche bei Nutzung dieser Funktionen",
      "Zustelldienste für Benachrichtigungen",
      "Vercel Analytics und Vercel Speed Insights erst nach Einwilligung in die Webanalyse",
      "Fachberater und zuständige Behörden, soweit gesetzlich vorgeschrieben",
    ],
    "retention": [
      "aktive Konten und Leistungserbringung",
      "Transportabläufe und deren Verlauf",
      "gesetzliche und buchhalterische Pflichten",
      "vertragliche Anforderungen von Geschäftskunden",
      "Klärung von Streitfällen",
      "Sicherheit und Missbrauchsschutz",
    ],
    "rights": [
      "Auskunft über Ihre Daten",
      "Berichtigung unrichtiger Daten",
      "Löschung",
      "Einschränkung der Verarbeitung",
      "Widerspruch gegen bestimmte Verarbeitungen",
      "Übertragbarkeit der von Ihnen bereitgestellten Daten",
      "Widerruf einer Einwilligung, auf der die Verarbeitung beruht",
      "Beschwerde bei einer zuständigen Datenschutzaufsichtsbehörde",
    ],
    "cookies": [
      "erforderliche Technologien für den Betrieb und zum Speichern Ihrer Auswahl unter progo-cookie-consent im localStorage",
      "Der Zähler speichert in localStorage das Datum und bis zur Bestätigung des Besuchs eine zufällige Kennung. Der Eintrag wird beim nächsten Besuch an einem anderen Tag nach Warschauer Zeit ersetzt. Der Server speichert die Kennung zur Vermeidung von Doppelzählungen bis zu 26 Stunden. Ein Besuch pro Browser und Tag. Der Monatswert ist die Summe der Tageswerte.",
      "Vercel Analytics und Vercel Speed Insights werden nur mit Ihrer Einwilligung eingesetzt. Diese können Sie im Cookie-Banner oder auf der Seite „Datenschutzoptionen“ erteilen. Dort können Sie Ihre Einwilligung auch widerrufen.",
      "serverseitige Verarbeitung der IP-Adresse zur Begrenzung von Formularanfragen bei konfiguriertem Redis/KV",
    ],
  },
  choices: {
    title: "Datenschutzoptionen",
    intro: [
      "Auf dieser Seite erfahren Sie, wie Sie Auskunfts-, Berichtigungs-, Export- und Löschanfragen bei ProGo stellen können.",
      "Sie richtet sich an Website-, Plattform- und App-Nutzer (ProGo Driver und ProGo Dispatcher).",
    ],
    privacyPolicyLink: "Vollständige Datenschutzerklärung",
    requestAccessLabel: "Datenschutzanfrage per E-Mail",
    sectionTitles: [
      "Anfrage stellen",
      "Unternehmenskonten",
      "Website-Analyseoptionen",
      "Standortberechtigungen",
      "Antwortzeit",
    ],
    paragraphsBySection: {
      "company-accounts": [
        "Bei Nutzung über einen Arbeitgeber oder Partner müssen wir Anfragen gegebenenfalls gemeinsam mit dieser Organisation bearbeiten, insbesondere bei den in ihrem Auftrag erfassten Transportdaten.",
      ],
      "website-choices": [
        "Im Cookie-Banner oder auf dieser Seite können Sie der Analyse zustimmen oder nur notwendige Technologien zulassen. Um Ihre Auswahl zu ändern oder Ihre Einwilligung zu widerrufen, nutzen Sie den Schalter und speichern Sie Ihre Einstellungen. Ihre Auswahl gilt für diesen Browser.",
      ],
      "location-choices": [
        "ProGo bietet keine eigene GPS-Ortung. Der Frachtführer kann seinen GPS-Dienst für das Fahrzeug hinterlegen. Fragen zum Zugriff auf Positionsdaten richten Sie an ihn oder den GPS-Anbieter. Standortberechtigungen der Apps können Sie in den Geräteeinstellungen prüfen und ändern.",
      ],
      "response": [
        "Wir bemühen uns, geprüfte Anfragen unverzüglich und innerhalb der gesetzlichen Fristen zu beantworten.",
      ],
      "how-to-request": [
        `Schreiben Sie an ${email} mit dem Betreff „Privacy Request“. Bitte Name, zugehörige E-Mail, Firma (falls zutreffend) und Anliegen angeben.`,
      ],
    },
    bulletsBySection: {
      "how-to-request": [
        "Auskunft und Kopie Ihrer Daten",
        "Berichtigung falscher Konto- oder Profilangaben",
        "Export Ihrer bereitgestellten Daten in einem übertragbaren Format, soweit anwendbar",
        "Kontoschließung oder Löschung bestimmter Inhalte, soweit möglich",
        "Widerruf freiwilliger Einwilligungen, etwa zur Webanalyse",
      ],
    },
  },
};

const frPack: Pack = {
  label: "Mentions légales",
  title: "Politique de confidentialité",
  updatedPrefix: "Dernière mise à jour",
  tocTitle: "Sur cette page",
  backHome: "Retour à l'accueil",
  contactCta: "Nous contacter",
  privacyChoicesLink: "Choix de confidentialité et demandes de compte",
  requestAccessLabel: "Envoyer une demande de confidentialité",
  intro: [
    `La présente Politique de confidentialité explique comment ${company} (« ProGo », « nous ») traite les données personnelles lorsque vous utilisez le site ProGo (progo.one), la plateforme logistique ProGo, les applications mobiles ProGo Driver et ProGo Dispatcher et les services associés.`,
    "Elle s'adresse aux utilisateurs professionnels — transporteurs, dispatchers, chauffeurs, clients et autres participants autorisés — ainsi qu'aux visiteurs du site public.",
    "Nous ne vendons pas de données personnelles.",
  ],
  sectionTitles: [
    "1. Qui nous sommes",
    "2. Champ d'application",
    "3. Données personnelles que nous pouvons traiter",
    "4. Données de localisation",
    "5. Comment nous utilisons les données",
    "6. Bases légales selon le RGPD",
    "7. Clients professionnels et rôles",
    "8. Partage des données",
    "9. Transferts internationaux",
    "10. Conservation des données",
    "11. Sécurité",
    "12. Vos droits",
    "13. Suppression de compte et choix de confidentialité",
    "14. Cookies et technologies du site",
    "15. Enfants",
    "16. Modifications de cette politique",
    "17. Contact",
  ],
  paragraphsBySection: {
    "who-we-are": [
      `${company} fournit un système d'exploitation logistique partagé pour transporteurs, dispatchers, chauffeurs, clients et autres utilisateurs professionnels autorisés.`,
      LEGAL.address
        ? `Coordonnées du responsable : ${company}, ${LEGAL.address}. E-mail : ${LEGAL.email}.`
        : `Pour les demandes de confidentialité, contactez ${LEGAL.email}. La dénomination sociale, l'adresse postale et les identifiants seront publiés une fois confirmés.`,
      `Contact protection des données : ${email}.`,
    ],
    "scope": [
      "Cette politique concerne les traitements de données personnelles liés aux services suivants :",
    ],
    "data-we-process": [
      "Selon votre utilisation de ProGo, nous pouvons traiter les catégories suivantes. Toutes ne concernent pas chaque utilisateur.",
    ],
    "location-data": [
      "ProGo ne fournit pas son propre service de suivi GPS des véhicules en temps réel. Le transporteur peut associer son service GPS à chaque véhicule et consulter sa position en ligne via ce service.",
      "La collecte des coordonnées et leur consultation dépendent des paramètres du transporteur et des conditions du fournisseur GPS. L’accès à un ordre de transport ne donne pas automatiquement accès au service GPS.",
      "Un repère peut indiquer un arrêt prévu. Le conducteur actualise le statut et ajoute des photos et des documents. L’équipe et le client voient les mises à jour et l’ETA selon leurs droits. Ces informations ne confirment pas la position actuelle du véhicule.",
      "Les lieux liés au transport sont communiqués uniquement aux participants habilités et, si nécessaire, aux prestataires de cartographie, d’hébergement et de communication.",
    ],
    "how-we-use": [
      "Nous traitons les données personnelles pour :",
    ],
    "legal-bases": [
      "Lorsque le RGPD s’applique, le traitement repose, selon sa finalité, sur une ou plusieurs bases juridiques :",
    ],
    "business-customers": [
      "ProGo s’adresse principalement aux entreprises. Le transporteur ou l’entreprise cliente décide souvent quels salariés, conducteurs ou partenaires ont accès au service et quelles données opérationnelles y sont saisies.",
      "Lorsque l’organisation définit les finalités et les moyens du traitement des données professionnelles ou logistiques, ProGo peut agir comme sous-traitant ou prestataire. ProGo peut rester responsable du traitement pour le site, les comptes, la sécurité, l’assistance et ses propres analyses du produit.",
      "Si vous utilisez ProGo par l’intermédiaire de votre employeur ou d’un partenaire, consultez aussi ses politiques internes. Cette description générale ne définit pas les conditions contractuelles particulières.",
    ],
    "sharing": [
      "Nous ne communiquons les données que dans la mesure nécessaire au service et autorisée par la loi. Les destinataires possibles sont :",
    ],
    "transfers": [
      "Certains prestataires peuvent traiter les données hors de l’Espace économique européen, notamment aux États-Unis.",
      "Lorsque la loi l’exige, nous recourons à des mécanismes adaptés, par exemple des décisions d’adéquation ou des clauses contractuelles types. Nous ne garantissons pas un stockage exclusivement en Allemagne ou dans l’Union européenne.",
    ],
    "retention": [
      "Nous conservons les données uniquement pendant la durée nécessaire aux finalités indiquées, en tenant compte des éléments suivants :",
    ],
    "security": [
      "Nous appliquons des mesures techniques et organisationnelles adaptées aux données et aux risques. Elles peuvent comprendre l’authentification, les contrôles d’accès par rôle, les connexions chiffrées HTTPS, la restriction des accès administratifs, la surveillance et les sauvegardes.",
      "Aucun procédé de transmission ou de stockage ne garantit une sécurité absolue.",
    ],
    "rights": [
      "Selon la législation applicable, notamment le RGPD, vous pouvez disposer des droits suivants :",
    ],
    "account-deletion": [
      "Vous pouvez demander par courriel l’accès, la rectification, la suppression de votre compte ou de contenus transmis et retirer un consentement facultatif.",
      `Écrivez à ${email} avec pour objet « Privacy Request » ou utilisez le lien sur cette page. Nous pouvons avoir à vérifier votre identité et à consulter votre organisation pour un compte professionnel.`,
      "Si votre organisation gère votre compte, elle devra parfois traiter en premier les demandes de suppression ou de rectification.",
      "La page « Choix de confidentialité » résume les démarches, notamment pour les utilisateurs de l’App Store.",
    ],
    "cookies": [
      "Sur le site ProGo, nous utilisons :",
    ],
    "children": [
      "ProGo est un service professionnel destiné aux entreprises. Il ne s’adresse pas aux enfants. Nous ne recueillons pas sciemment leurs données à des fins de consommation ou de divertissement.",
    ],
    "changes": [
      "La version en vigueur et la date de mise à jour figurent sur cette page. Nous pouvons aussi annoncer les modifications importantes sur le site, sur la plateforme ou par courriel.",
    ],
    contact: [
      `Organisation / marque : ${company}`,
      LEGAL.address ? `Adresse postale : ${LEGAL.address}` : "Adresse postale : à publier une fois confirmée.",
      `Contact général : ${LEGAL.email}`,
      `Confidentialité : ${email}`,
      "Site : https://www.progo.one",
    ],
  },
  bulletsBySection: {
    "scope": [
      "site de présentation de ProGo et formulaires de contact",
      "comptes de la plateforme et authentification",
      "planification des transports, gestion de flotte et des ordres",
      "cartes, arrêts prévus et service GPS du transporteur",
      "messagerie, échange de documents, alertes et notifications",
      "assistance et communications associées",
      "applications mobiles ProGo Driver et ProGo Dispatcher",
    ],
    "data-we-process": [
      "Nom, adresse électronique, téléphone, entreprise, rôle et identifiants de connexion",
      "Entreprise et profil professionnel",
      "Immatriculation, type, dimensions, charge utile et état du véhicule",
      "Affectations des conducteurs et des exploitants",
      "Villes, codes postaux et coordonnées saisis pour les arrêts",
      "Informations sur le service GPS indiqué par le transporteur pour un véhicule",
      "Lieux de chargement et de déchargement, dates, horaires, références, statuts et heure d’arrivée estimée (ETA)",
      "Messages, discussions, documents, photos et fichiers transmis",
      "Adresse IP, navigateur, type d’appareil, système, version de l’application, incidents et diagnostics",
      "Demandes d’assistance et données du formulaire (nom, courriel, entreprise, rôle, message, langue)",
      "Jetons nécessaires aux notifications push ou dans l’application",
      "Journaux d’authentification et de sécurité, dont les métadonnées de limitation des requêtes par adresse IP",
    ],
    "how-we-use": [
      "assurer le fonctionnement du site, de la plateforme et des deux applications ProGo",
      "authentifier les utilisateurs et gérer leurs comptes",
      "afficher les véhicules, les ordres et les statuts",
      "afficher les arrêts et les heures d’arrivée estimées",
      "planifier et coordonner les transports",
      "permettre aux utilisateurs habilités de communiquer",
      "faciliter l’échange de documents",
      "envoyer des notifications et des alertes",
      "assurer l’assistance",
      "protéger le système et prévenir les abus et la fraude",
      "contrôler la fiabilité et diagnostiquer les incidents",
      "respecter les obligations légales",
      "améliorer le service grâce aux retours agrégés ou liés aux opérations",
    ],
    "legal-bases": [
      "exécution du contrat pour fournir les fonctions commandées sur la plateforme ou les applications",
      "mesures précontractuelles à votre demande, notamment en réponse à une demande de démonstration ou de contact",
      "obligations légales de conservation ou de communication",
      "intérêts légitimes liés à la sécurité, à la prévention des abus, à la fiabilité du site et à l’amélioration du produit, sous réserve que vos droits ne prévalent pas",
      "consentement lorsqu’il est requis, notamment pour l’analyse facultative du site ou certaines autorisations de l’appareil",
    ],
    "sharing": [
      "votre entreprise et ses membres habilités",
      "exploitants, conducteurs, transporteurs, clients et autres participants autorisés",
      "hébergeurs, actuellement Vercel pour le site et ses API sans serveur",
      "Resend pour les courriels du formulaire de contact",
      "prestataires de bases de données et de services Redis pour le compteur et la prévention des abus (Vercel KV ou Upstash si configurés)",
      "prestataires de cartographie et de recherche de lieux lorsque ces fonctions sont utilisées",
      "services d’envoi de notifications",
      "Vercel Analytics et Vercel Speed Insights uniquement après consentement à l’analyse du site",
      "conseillers professionnels et autorités compétentes lorsque la loi l’exige",
    ],
    "retention": [
      "comptes actifs et fourniture du service",
      "opérations de transport et historique",
      "obligations légales et comptables",
      "engagements contractuels envers les entreprises clientes",
      "règlement des litiges",
      "sécurité et prévention des abus",
    ],
    "rights": [
      "accéder à vos données",
      "faire rectifier les données inexactes",
      "demander leur effacement",
      "limiter le traitement",
      "vous opposer à certains traitements",
      "recevoir une copie portable des données fournies",
      "retirer votre consentement lorsque le traitement en dépend",
      "saisir l’autorité de protection des données compétente",
    ],
    "cookies": [
      "les technologies nécessaires au fonctionnement et à la mémorisation de vos choix dans localStorage sous la clé progo-cookie-consent",
      "Le compteur enregistre dans localStorage la date et, jusqu’à confirmation de la visite, un identifiant aléatoire. Ces données sont remplacées à la prochaine visite un autre jour, selon l’heure de Varsovie. Le serveur conserve un marqueur pendant 26 heures au maximum pour éviter les doublons. Une visite par navigateur et par jour. Le total mensuel cumule les visites quotidiennes.",
      "Vercel Analytics et Vercel Speed Insights ne fonctionnent qu’avec votre consentement. Vous pouvez le donner dans la bannière de cookies ou sur la page « Choix de confidentialité ». Vous pouvez aussi le retirer sur cette page.",
      "le traitement de l’adresse IP sur le serveur pour limiter les envois du formulaire si Redis/KV est configuré",
    ],
  },
  choices: {
    title: "Choix de confidentialité",
    intro: [
      "Cette page explique comment exercer vos droits d'accès, de rectification, d'export et de suppression auprès de ProGo.",
      "Elle s’adresse aux utilisateurs du site, de la plateforme et des applications ProGo Driver et ProGo Dispatcher.",
    ],
    privacyPolicyLink: "Politique de confidentialité complète",
    requestAccessLabel: "Envoyer une demande par e-mail",
    sectionTitles: [
      "Comment faire une demande",
      "Comptes gérés par l'entreprise",
      "Choix d'analytique du site",
      "Autorisations de localisation",
      "Délai de réponse",
    ],
    paragraphsBySection: {
      "company-accounts": [
        "Si vous utilisez ProGo par l’intermédiaire d’un employeur ou d’un partenaire, certaines demandes peuvent nécessiter sa participation, notamment pour les données logistiques saisies pour son compte.",
      ],
      "website-choices": [
        "Dans la bannière de cookies ou sur cette page, vous pouvez autoriser l’analyse ou conserver uniquement les technologies nécessaires. Pour modifier votre choix ou retirer votre consentement, utilisez le bouton ci-dessous et enregistrez vos choix. Ils s’appliquent à ce navigateur.",
      ],
      "location-choices": [
        "ProGo ne propose pas son propre suivi GPS. Le transporteur peut associer son service GPS au véhicule. Pour l’accès aux positions, contactez le transporteur ou son fournisseur GPS. Les autorisations de localisation des applications se consultent et se modifient dans les réglages de l’appareil.",
      ],
      "response": [
        "Nous nous efforçons de répondre aux demandes vérifiées sans retard injustifié et dans les délais légaux.",
      ],
      "how-to-request": [
        `Écrivez à ${email} avec l'objet « Privacy Request ». Indiquez votre nom, e-mail, entreprise (le cas échéant) et votre demande.`,
      ],
    },
    bulletsBySection: {
      "how-to-request": [
        "Accès à une copie de vos données",
        "Rectification des informations inexactes du compte ou du profil",
        "Export des données fournies dans un format portable, le cas échéant",
        "Fermeture du compte ou suppression de contenus précis, lorsque cela est possible",
        "Retrait d’un consentement facultatif, par exemple à l’analyse du site",
      ],
    },
  },
};

const itPack: Pack = {
  label: "Legale",
  title: "Informativa sulla privacy",
  updatedPrefix: "Ultimo aggiornamento",
  tocTitle: "In questa pagina",
  backHome: "Torna alla home",
  contactCta: "Contattaci",
  privacyChoicesLink: "Scelte sulla privacy e richieste account",
  requestAccessLabel: "Invia una richiesta privacy",
  intro: [
    `La presente Informativa sulla privacy spiega come ${company} («ProGo», «noi») tratta i dati personali quando utilizzi il sito ProGo (progo.one), la piattaforma logistica ProGo, le app ProGo Driver e ProGo Dispatcher e i servizi correlati.`,
    "È destinata a utenti professionali — vettori, responsabili del traffico, autisti, clienti e altri partecipanti autorizzati — e ai visitatori del sito pubblico.",
    "Non vendiamo dati personali.",
  ],
  sectionTitles: [
    "1. Chi siamo",
    "2. Ambito di applicazione",
    "3. Dati personali che possiamo trattare",
    "4. Dati di localizzazione",
    "5. Come utilizziamo i dati personali",
    "6. Basi giuridiche ai sensi del GDPR",
    "7. Clienti business e ruoli utente",
    "8. Come vengono condivisi i dati",
    "9. Trasferimenti internazionali",
    "10. Conservazione dei dati",
    "11. Sicurezza",
    "12. I tuoi diritti",
    "13. Cancellazione account e scelte privacy",
    "14. Cookie e tecnologie del sito",
    "15. Minori",
    "16. Modifiche a questa informativa",
    "17. Contatto",
  ],
  paragraphsBySection: {
    "who-we-are": [
      `${company} fornisce un sistema operativo logistico condiviso per vettori, dispatcher, autisti, clienti e altri utenti business autorizzati.`,
      LEGAL.address
        ? `Dati del titolare: ${company}, ${LEGAL.address}. Email: ${LEGAL.email}.`
        : `Per richieste privacy contattaci a ${LEGAL.email}. Ragione sociale, indirizzo postale e identificativi saranno pubblicati una volta confermati.`,
      `Contatto protezione dati: ${email}.`,
    ],
    "scope": [
      "Questa informativa riguarda i dati personali trattati in relazione a:",
    ],
    "data-we-process": [
      "In base al modo in cui usi ProGo possiamo trattare le categorie seguenti. Non tutte riguardano ogni utente.",
    ],
    "location-data": [
      "ProGo non offre un proprio servizio di tracciamento GPS dei veicoli in tempo reale. Il trasportatore può associare il proprio servizio GPS a ciascun veicolo e consultarne la posizione online tramite tale servizio.",
      "La raccolta e l’accesso alle coordinate dipendono dalle impostazioni del trasportatore e dalle condizioni del fornitore GPS. L’accesso a un ordine non dà automaticamente accesso al servizio GPS.",
      "Un indicatore può rappresentare una sosta prevista. L’autista aggiorna lo stato e carica foto e documenti. Il team e il cliente vedono gli aggiornamenti e l’ETA in base ai propri permessi. Questi dati non confermano la posizione attuale del veicolo.",
      "I dati sui luoghi del trasporto sono condivisi solo con i partecipanti autorizzati e, se necessario, con i fornitori di mappe, hosting e comunicazioni.",
    ],
    "how-we-use": [
      "Usiamo i dati personali per:",
    ],
    "legal-bases": [
      "Quando si applica il GDPR, in base al trattamento ci avvaliamo di una o più basi giuridiche:",
    ],
    "business-customers": [
      "ProGo si rivolge principalmente alle imprese. Spesso il trasportatore o l’azienda cliente decide quali dipendenti, autisti e partner possono accedere e quali dati operativi inserire.",
      "Quando l’organizzazione determina finalità e mezzi del trattamento dei dati lavorativi o logistici, ProGo può agire come responsabile del trattamento o fornitore di servizi. Può restare titolare del trattamento per sito, gestione degli account, sicurezza, assistenza e proprie analisi del prodotto.",
      "Se usi ProGo tramite il datore di lavoro o un partner, consulta anche le sue politiche interne. Questa descrizione generale non determina le condizioni dei singoli contratti.",
    ],
    "sharing": [
      "Comunichiamo i dati solo nella misura necessaria al servizio e consentita dalla legge. I destinatari possono includere:",
    ],
    "transfers": [
      "Alcuni fornitori possono trattare dati fuori dallo Spazio economico europeo, anche negli Stati Uniti.",
      "Quando necessario, ricorriamo a strumenti adeguati quali decisioni di adeguatezza o clausole contrattuali standard. Non garantiamo che tutti i dati siano conservati esclusivamente in Germania o nell’Unione europea.",
    ],
    "retention": [
      "Conserviamo i dati solo per il tempo necessario alle finalità indicate, tenendo conto di:",
    ],
    "security": [
      "Adottiamo misure tecniche e organizzative adeguate ai dati e ai rischi. Possono includere autenticazione, controlli degli accessi per ruolo, connessioni cifrate HTTPS, accessi amministrativi limitati, monitoraggio e copie di sicurezza.",
      "Nessun metodo di trasmissione o conservazione garantisce una sicurezza assoluta.",
    ],
    "rights": [
      "In base alla normativa applicabile, incluso il GDPR, puoi avere diritto a:",
    ],
    "account-deletion": [
      "Puoi chiedere via e-mail l’accesso, la rettifica, la cancellazione dell’account o dei contenuti caricati oppure revocare un consenso facoltativo.",
      `Scrivi a ${email} con oggetto «Privacy Request» oppure usa il link su questa pagina. Potremmo dover verificare la tua identità e coordinarci con la tua organizzazione per un account aziendale.`,
      "Se l’azienda gestisce il tuo account, potrebbe dover esaminare per prima alcune richieste di cancellazione o rettifica.",
      "La pagina «Scelte sulla privacy» riassume la procedura anche per gli utenti dell’App Store.",
    ],
    "cookies": [
      "Sul sito ProGo usiamo:",
    ],
    "children": [
      "ProGo è un servizio professionale per aziende e non si rivolge ai bambini. Non raccogliamo consapevolmente dati personali di bambini per finalità di consumo o intrattenimento.",
    ],
    "changes": [
      "Pubblichiamo qui la versione in vigore e la data dell’ultimo aggiornamento. Possiamo comunicare le modifiche importanti anche tramite il sito, la piattaforma o l’e-mail.",
    ],
    contact: [
      `Organizzazione / brand: ${company}`,
      LEGAL.address ? `Indirizzo postale: ${LEGAL.address}` : "Indirizzo postale: da pubblicare una volta confermato.",
      `Contatto generale: ${LEGAL.email}`,
      `Privacy: ${email}`,
      "Sito: https://www.progo.one",
    ],
  },
  bulletsBySection: {
    "scope": [
      "sito di presentazione di ProGo e moduli di contatto",
      "account della piattaforma e autenticazione",
      "pianificazione dei trasporti, gestione della flotta e degli ordini",
      "mappe, soste previste e servizio GPS del trasportatore",
      "messaggi, scambio di documenti, avvisi e notifiche",
      "assistenza e relative comunicazioni",
      "app mobili ProGo Driver e ProGo Dispatcher",
    ],
    "data-we-process": [
      "Nome, e-mail, telefono, azienda, ruolo e identificativi di accesso",
      "Dati aziendali e profilo professionale",
      "Targa, tipo di veicolo, dimensioni, portata e stato operativo",
      "Assegnazioni di autisti e responsabili del traffico",
      "Città, codici postali e coordinate inseriti per le soste",
      "Informazioni sul servizio GPS indicato dal trasportatore per il veicolo",
      "Luoghi di carico e scarico, date, orari, riferimenti, stati e orario di arrivo previsto (ETA)",
      "Messaggi, chat, documenti, foto e file caricati",
      "Indirizzo IP, browser, tipo di dispositivo, sistema operativo, versione dell’app, arresti anomali e diagnostica",
      "Richieste di assistenza e dati del modulo (nome, e-mail, azienda, ruolo, messaggio, lingua)",
      "Token per notifiche push o interne all’app",
      "Registri di autenticazione e sicurezza, inclusi i metadati per limitare le richieste in base all’IP",
    ],
    "how-we-use": [
      "gestire il sito, la piattaforma ed entrambe le app ProGo",
      "autenticare gli utenti e gestire gli account",
      "mostrare veicoli, ordini e stati delle spedizioni",
      "mostrare soste e orari di arrivo previsti",
      "pianificare e coordinare i trasporti",
      "consentire agli utenti autorizzati di comunicare",
      "facilitare lo scambio di documenti",
      "inviare notifiche e avvisi",
      "fornire assistenza",
      "proteggere il sistema e prevenire abusi e frodi",
      "controllare l’affidabilità e diagnosticare problemi tecnici",
      "adempiere agli obblighi di legge",
      "migliorare il servizio in base ai riscontri aggregati o operativi",
    ],
    "legal-bases": [
      "esecuzione del contratto per fornire le funzioni richieste sulla piattaforma o nelle app",
      "misure precontrattuali su richiesta, ad esempio in risposta a richieste di contatto o dimostrazione",
      "obblighi di legge relativi alla conservazione o comunicazione dei dati",
      "legittimi interessi di sicurezza, prevenzione degli abusi, verifica dell’affidabilità del sito e miglioramento del prodotto, salvo che prevalgano i tuoi diritti",
      "consenso ove necessario, ad esempio per l’analisi facoltativa del sito o alcuni permessi del dispositivo",
    ],
    "sharing": [
      "la tua azienda e i suoi membri autorizzati",
      "responsabili del traffico, autisti, trasportatori, clienti e altri partecipanti autorizzati",
      "fornitori di hosting, attualmente Vercel per il sito e le relative API serverless",
      "Resend per le e-mail del modulo di contatto",
      "fornitori di database e servizi Redis per il conteggio delle visite e la prevenzione degli abusi (Vercel KV o Upstash se configurati)",
      "fornitori di mappe e ricerca di località quando usi queste funzioni",
      "servizi di recapito delle notifiche",
      "Vercel Analytics e Vercel Speed Insights solo dopo il consenso all’analisi del sito",
      "consulenti professionali e autorità competenti quando richiesto dalla legge",
    ],
    "retention": [
      "account attivi ed erogazione dei servizi",
      "operazioni di trasporto e relativo storico",
      "obblighi legali e contabili",
      "impegni contrattuali con le aziende clienti",
      "risoluzione delle controversie",
      "sicurezza e prevenzione degli abusi",
    ],
    "rights": [
      "accedere ai tuoi dati",
      "rettificare i dati inesatti",
      "chiederne la cancellazione",
      "limitare il trattamento",
      "opporti a determinati trattamenti",
      "ricevere una copia portabile dei dati forniti",
      "revocare il consenso quando il trattamento si basa su di esso",
      "presentare reclamo all’autorità di controllo competente",
    ],
    "cookies": [
      "tecnologie necessarie al funzionamento e alla memorizzazione delle preferenze in localStorage con la chiave progo-cookie-consent",
      "Il contatore salva in localStorage la data e, fino alla conferma della visita, un identificativo casuale. Il dato viene sostituito alla visita successiva in un giorno diverso secondo l’ora di Varsavia. Il server conserva un identificativo per evitare duplicati per un massimo di 26 ore. Una visita al giorno per browser. Il totale mensile è la somma delle visite giornaliere.",
      "Vercel Analytics e Vercel Speed Insights funzionano solo con il tuo consenso. Puoi darlo nel banner dei cookie o nella pagina «Scelte sulla privacy». In questa pagina puoi anche revocarlo.",
      "trattamento dell’indirizzo IP sul server per limitare gli invii dal modulo se Redis/KV è configurato",
    ],
  },
  choices: {
    title: "Scelte sulla privacy",
    intro: [
      "Questa pagina spiega come esercitare i diritti di accesso, rettifica, esportazione e cancellazione presso ProGo.",
      "È rivolta a chi usa il sito, la piattaforma e le app ProGo Driver e ProGo Dispatcher.",
    ],
    privacyPolicyLink: "Informativa sulla privacy completa",
    requestAccessLabel: "Invia richiesta via email",
    sectionTitles: [
      "Come inviare una richiesta",
      "Account aziendali",
      "Scelte analytics del sito",
      "Permessi di localizzazione",
      "Tempi di risposta",
    ],
    paragraphsBySection: {
      "company-accounts": [
        "Se usi ProGo tramite un datore di lavoro o un partner, alcune richieste possono richiedere la collaborazione dell’organizzazione, in particolare per i dati logistici inseriti per suo conto.",
      ],
      "website-choices": [
        "Nel banner dei cookie o in questa pagina puoi consentire l’analisi o mantenere solo le tecnologie necessarie. Per modificare la scelta o revocare il consenso, usa l’interruttore e salva le preferenze. La scelta vale per questo browser.",
      ],
      "location-choices": [
        "ProGo non offre un proprio tracciamento GPS. Il trasportatore può associare il suo servizio GPS al veicolo. Per l’accesso alle posizioni rivolgiti al trasportatore o al fornitore GPS. Puoi controllare e modificare i permessi di localizzazione delle app nelle impostazioni del dispositivo.",
      ],
      "response": [
        "Ci impegniamo a rispondere alle richieste verificate senza ingiustificato ritardo ed entro i termini di legge.",
      ],
      "how-to-request": [
        `Scrivi a ${email} con oggetto «Privacy Request». Includi nome, email, azienda (se applicabile) e la richiesta.`,
      ],
    },
    bulletsBySection: {
      "how-to-request": [
        "Accesso a una copia dei tuoi dati",
        "Rettifica di informazioni inesatte dell’account o del profilo",
        "Esportazione dei dati forniti in formato portabile, ove applicabile",
        "Chiusura dell’account o rimozione di contenuti specifici, quando possibile",
        "Revoca di un consenso facoltativo, ad esempio all’analisi del sito",
      ],
    },
  },
};

// Insert after translation so existing section title indexes stay aligned.
const dispatcherParagraphs: Record<Locale, string[]> = {
  en: [
    "We use your account, company and role to control access to jobs and vehicles. We share assignments, statuses, messages, photos and transport documents (including CMRs) with authorised participants according to their access rights.",
    "A vehicle marker can show a planned stop. Authorised users set its position manually using a city, postal code or coordinates. Dispatcher does not use your phone’s GPS to track vehicles. Mapbox provides maps. When you use fleet place search, Photon (Komoot) receives the search text you type.",
    "We use Google Firebase for sign-in, data synchronisation and file storage. If you enable push notifications, Expo and the device’s delivery service (Google or Apple) process notification tokens and alert data to deliver updates."
  ],
  uk: [
    "Обліковий запис, компанія та роль визначають ваш доступ до робіт і автомобілів. Уповноважені учасники відповідно до своїх прав бачать призначення, статуси, повідомлення, фотографії та транспортні документи, зокрема накладні CMR.",
    "Маркер автомобіля може позначати заплановану зупинку. Уповноважені користувачі вручну задають позицію за містом, поштовим індексом або координатами. Dispatcher не використовує GPS вашого телефона для відстеження автомобілів. Карти надає Mapbox. Під час пошуку місця в автопарку введений текст отримує Photon (Komoot).",
    "Для входу, синхронізації даних і зберігання файлів ми використовуємо Google Firebase. Якщо ви ввімкнете push-сповіщення, Expo та служба доставки пристрою (Google або Apple) оброблятимуть токени й дані сповіщень для їх доставки."
  ],
  pl: [
    "Konto, firma i rola określają dostęp do zleceń i pojazdów. Zgodnie z uprawnieniami uczestnicy mają dostęp do przydziałów, statusów, wiadomości, zdjęć i dokumentów transportowych, w tym listów CMR.",
    "Znacznik pojazdu może wskazywać planowany postój. Uprawnieni użytkownicy ręcznie podają miasto, kod pocztowy lub współrzędne. Dispatcher nie korzysta z GPS telefonu do śledzenia pojazdów. Mapy dostarcza Mapbox. Podczas wyszukiwania miejsca w module floty wpisany tekst trafia do Photon (Komoot).",
    "Korzystamy z Google Firebase do logowania, synchronizacji danych i przechowywania plików. Po włączeniu powiadomień push Expo i dostawca usługi na urządzeniu (Google lub Apple) przetwarzają tokeny i dane powiadomień w celu ich dostarczenia."
  ],
  de: [
    "Konto, Unternehmen und Rolle bestimmen den Zugriff auf Aufträge und Fahrzeuge. Berechtigte Beteiligte sehen je nach Zugriffsrecht Zuweisungen, Statusmeldungen, Nachrichten, Fotos und Transportdokumente einschließlich CMR-Frachtbriefen.",
    "Eine Fahrzeugmarkierung kann einen geplanten Halt anzeigen. Berechtigte Personen geben Ort, Postleitzahl oder Koordinaten manuell ein. Dispatcher nutzt das GPS Ihres Telefons nicht zur Fahrzeugverfolgung. Mapbox stellt Karten bereit. Bei der Ortssuche in der Flottenverwaltung erhält Photon (Komoot) den eingegebenen Suchtext.",
    "Wir nutzen Google Firebase für Anmeldung, Datensynchronisierung und Dateispeicherung. Wenn Sie Push-Mitteilungen aktivieren, verarbeiten Expo und der Zustelldienst Ihres Geräts (Google oder Apple) die dafür erforderlichen Tokens und Benachrichtigungsdaten."
  ],
  fr: [
    "Votre compte, votre entreprise et votre rôle déterminent vos accès aux missions et aux véhicules. Les participants autorisés peuvent consulter les affectations, les statuts, les messages, les photos et les documents de transport, dont les lettres de voiture CMR, selon leurs droits.",
    "Le repère d’un véhicule peut indiquer un arrêt prévu. Les utilisateurs habilités saisissent manuellement une ville, un code postal ou des coordonnées. Dispatcher n’utilise pas le GPS de votre téléphone pour suivre les véhicules. Mapbox fournit les cartes. Lors de la recherche d’un lieu dans la gestion de flotte, Photon (Komoot) reçoit le texte saisi.",
    "Nous utilisons Google Firebase pour la connexion, la synchronisation des données et le stockage des fichiers. Si vous activez les notifications push, Expo et le service de votre appareil (Google ou Apple) traitent les jetons et les données de notification pour assurer leur livraison."
  ],
  it: [
    "Il tuo account, la tua azienda e il tuo ruolo determinano l’accesso agli incarichi e ai veicoli. In base ai propri permessi, i partecipanti autorizzati possono vedere assegnazioni, stati, messaggi, foto e documenti di trasporto, comprese le lettere di vettura CMR.",
    "Il segnaposto di un veicolo può indicare una sosta prevista. Gli utenti autorizzati impostano manualmente la posizione tramite città, codice postale o coordinate. Dispatcher non usa il GPS del telefono per tracciare i veicoli. Mapbox fornisce le mappe. Quando cerchi un luogo nella gestione della flotta, Photon (Komoot) riceve il testo digitato.",
    "Usiamo Google Firebase per l’accesso, la sincronizzazione dei dati e l’archiviazione dei file. Se attivi le notifiche push, Expo e il servizio del dispositivo (Google o Apple) elaborano i token e i dati delle notifiche per recapitarle."
  ]
};

export function getPrivacyDocument(locale: Locale): PrivacyDocument {
  const doc = getBasePrivacyDocument(locale);
  const dispatcher: PrivacySection = {
    id: "progo-dispatcher",
    title: "2.1 ProGo Dispatcher",
    paragraphs: dispatcherParagraphs[locale] ?? dispatcherParagraphs.en,
  };
  return {
    ...doc,
    sections: doc.sections.flatMap(section =>
      section.id === "scope" ? [section, dispatcher] : [section]
    ),
  };
}

function getBasePrivacyDocument(locale: Locale): PrivacyDocument {
  if (locale === "pl") return privacyPl;
  if (locale === "en") return privacyEn;
  if (locale === "uk") return applyPack(privacyEn, ukPack);
  if (locale === "de") return applyPack(privacyEn, dePack);
  if (locale === "fr") return applyPack(privacyEn, frPack);
  if (locale === "it") return applyPack(privacyEn, itPack);
  return privacyEn;
}

export function getPrivacyChoicesDocument(locale: Locale): PrivacyChoicesDocument {
  if (locale === "pl") return privacyChoicesPl;
  if (locale === "en") return privacyChoicesEn;
  const pack =
    locale === "uk" ? ukPack : locale === "de" ? dePack : locale === "fr" ? frPack : locale === "it" ? itPack : null;
  if (!pack) return privacyChoicesEn;
  return applyChoicesPack(privacyChoicesEn, {
    label: pack.label,
    updatedPrefix: pack.updatedPrefix,
    tocTitle: pack.tocTitle,
    backHome: pack.backHome,
    ...pack.choices,
  });
}

export function formatPrivacyUpdated(prefix: string, isoDate: string, locale: Locale): string {
  const date = new Date(`${isoDate}T12:00:00Z`);
  const formatted = new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
  return `${prefix}: ${formatted}`;
}
