import { defaultLocale, locales, type Locale } from "@/i18n/routing";
import { SITE_URL } from "@/lib/site";

/** Canonical URL + hreflang alternates for a locale-prefixed path (e.g. `privacy`). */
export function localeAlternates(locale: string, path = "") {
  const suffix = path ? `/${path}` : "";
  const languages: Record<string, string> = {};

  for (const l of locales) {
    languages[l] = `${SITE_URL}/${l}${suffix}`;
  }
  languages["x-default"] = languages[defaultLocale];

  return {
    canonical: languages[locale],
    languages,
  };
}

type SocialPage = "home" | "start" | "privacy" | "privacy-choices";

const socialAlt: Record<Locale, Record<SocialPage, string>> = {
  uk: {
    home: "Робот ProGo поруч із вантажівкою. Вся логістика. Одна платформа.",
    start: "Робот ProGo показує планшет із зеленою галочкою. Спробуйте ProGo. Перший місяць безкоштовно.",
    privacy: "Робот ProGo тримає щит із замком. Політика конфіденційності.",
    "privacy-choices": "Робот ProGo тримає щит із замком. Вибір конфіденційності.",
  },
  en: {
    home: "ProGo robot beside a truck. All logistics. One platform.",
    start: "ProGo robot showing a tablet with a green tick. Try ProGo. Your first month is free.",
    privacy: "ProGo robot holding a shield with a padlock. Privacy Policy.",
    "privacy-choices": "ProGo robot holding a shield with a padlock. Privacy Choices.",
  },
  de: {
    home: "ProGo-Roboter neben einem Lkw. Die gesamte Logistik. Eine Plattform.",
    start: "Der ProGo-Roboter zeigt ein Tablet mit einem grünen Häkchen. Testen Sie ProGo. Der erste Monat ist kostenlos.",
    privacy: "Der ProGo-Roboter hält einen Schild mit Schlosssymbol. Datenschutzerklärung.",
    "privacy-choices": "Der ProGo-Roboter hält einen Schild mit Schlosssymbol. Datenschutzoptionen.",
  },
  fr: {
    home: "Le robot ProGo à côté d’un camion. Toute la logistique. Une seule plateforme.",
    start: "Le robot ProGo présente une tablette avec une coche verte. Essayez ProGo. Le premier mois est gratuit.",
    privacy: "Le robot ProGo tient un bouclier orné d’un cadenas. Politique de confidentialité.",
    "privacy-choices": "Le robot ProGo tient un bouclier orné d’un cadenas. Choix de confidentialité.",
  },
  it: {
    home: "Il robot ProGo accanto a un camion. Tutta la logistica. Un’unica piattaforma.",
    start: "Il robot ProGo mostra un tablet con una spunta verde. Prova ProGo. Il primo mese è gratuito.",
    privacy: "Il robot ProGo regge uno scudo con un lucchetto. Informativa sulla privacy.",
    "privacy-choices": "Il robot ProGo regge uno scudo con un lucchetto. Scelte sulla privacy.",
  },
  pl: {
    home: "Robot ProGo obok ciężarówki. Cała logistyka. Jedna platforma.",
    start: "Robot ProGo pokazuje tablet z zielonym znacznikiem wyboru. Wypróbuj ProGo. Pierwszy miesiąc gratis.",
    privacy: "Robot ProGo trzyma tarczę z kłódką. Polityka prywatności.",
    "privacy-choices": "Robot ProGo trzyma tarczę z kłódką. Wybory prywatności.",
  },
};

export function openGraphLocale(locale: string) {
  return locale === "en" ? "en_GB" : locale === "uk" ? "uk_UA" : `${locale}_${locale.toUpperCase()}`;
}

export function socialImage(locale: string, page: SocialPage) {
  const language = locales.find((value) => value === locale) ?? defaultLocale;
  return {
    url: `${SITE_URL}/social/${locale}-${page}.jpg`,
    type: "image/jpeg",
    width: 1200,
    height: 630,
    alt: socialAlt[language][page],
  };
}
