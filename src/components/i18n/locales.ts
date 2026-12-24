import { COUNTRY_CODES } from "@/data/countries";
import type { CountryOption } from "../format";

export const SUPPORTED_LOCALES = ["vi", "en", "ja", "fr", "de", "ko"] as const;

export type Locale = (typeof SUPPORTED_LOCALES)[number];

/** Default SSR/static export locale per B2B global storefront rules. */
export const DEFAULT_LOCALE: Locale = "en";

export const LOCALE_STORAGE_KEY = "vtgs_workx_locale_v1";

export interface LocaleInfo {
  readonly code: Locale;
  readonly shortLabel: string;
  readonly nativeName: string;
  readonly regionTag: string;
  readonly htmlLang: string;
  readonly intlLocale: string;
  readonly ogLocale: string;
}

export const LOCALE_INFO: Record<Locale, LocaleInfo> = {
  vi: {
    code: "vi",
    shortLabel: "VI",
    nativeName: "Tiếng Việt",
    regionTag: "Việt Nam",
    htmlLang: "vi",
    intlLocale: "vi-VN",
    ogLocale: "vi_VN",
  },
  en: {
    code: "en",
    shortLabel: "EN",
    nativeName: "English",
    regionTag: "Global",
    htmlLang: "en",
    intlLocale: "en-US",
    ogLocale: "en_US",
  },
  ja: {
    code: "ja",
    shortLabel: "JA",
    nativeName: "日本語",
    regionTag: "日本",
    htmlLang: "ja",
    intlLocale: "ja-JP",
    ogLocale: "ja_JP",
  },
  fr: {
    code: "fr",
    shortLabel: "FR",
    nativeName: "Français",
    regionTag: "France / UE",
    htmlLang: "fr",
    intlLocale: "fr-FR",
    ogLocale: "fr_FR",
  },
  de: {
    code: "de",
    shortLabel: "DE",
    nativeName: "Deutsch",
    regionTag: "DACH / EU",
    htmlLang: "de",
    intlLocale: "de-DE",
    ogLocale: "de_DE",
  },
  ko: {
    code: "ko",
    shortLabel: "KO",
    nativeName: "한국어",
    regionTag: "대한민국",
    htmlLang: "ko",
    intlLocale: "ko-KR",
    ogLocale: "ko_KR",
  },
};

export function isLocale(value: unknown): value is Locale {
  return (
    typeof value === "string" &&
    (SUPPORTED_LOCALES as readonly string[]).includes(value)
  );
}

const PRIORITY_DESTINATIONS = [
  "DE",
  "FR",
  "JP",
  "KR",
  "VN",
  "NL",
  "BE",
  "IT",
  "ES",
  "PL",
  "SE",
  "NO",
  "CH",
  "GB",
  "US",
  "CA",
  "AU",
  "SG",
  "AE",
  "SA",
  "OM",
  "QA",
] as const;

const countryCacheByLocale = new Map<Locale, readonly CountryOption[]>();

export function getLocalizedCountryOptions(locale: Locale): readonly CountryOption[] {
  const cached = countryCacheByLocale.get(locale);
  if (cached) return cached;

  const intlTag = LOCALE_INFO[locale].intlLocale;
  let display: Intl.DisplayNames | null = null;
  try {
    if (typeof Intl !== "undefined" && typeof Intl.DisplayNames === "function") {
      display = new Intl.DisplayNames([intlTag, "en"], { type: "region" });
    }
  } catch {
    display = null;
  }

  const prioritySet = new Set<string>(PRIORITY_DESTINATIONS);
  const priorityList: CountryOption[] = [];
  for (const code of PRIORITY_DESTINATIONS) {
    if (COUNTRY_CODES.has(code)) {
      priorityList.push({
        code,
        name: display?.of(code) ?? code,
        priority: true,
      });
    }
  }

  const restList: CountryOption[] = [];
  for (const code of COUNTRY_CODES) {
    if (!prioritySet.has(code)) {
      restList.push({
        code,
        name: display?.of(code) ?? code,
        priority: false,
      });
    }
  }
  restList.sort((a, b) => a.name.localeCompare(b.name, intlTag));

  const built = [...priorityList, ...restList];
  countryCacheByLocale.set(locale, built);
  return built;
}
