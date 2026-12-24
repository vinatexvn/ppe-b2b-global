import type { Locale } from "./locales";
import { UI_EN, UI_JA, UI_VI } from "./ui-dict-asia-en";
import { UI_DE, UI_FR, UI_KO } from "./ui-dict-eu-ko";
import type { UiDictionary } from "./ui-types";

export type { UiDictionary } from "./ui-types";

export const UI_DICTIONARIES: Record<Locale, UiDictionary> = {
  vi: UI_VI,
  en: UI_EN,
  ja: UI_JA,
  fr: UI_FR,
  de: UI_DE,
  ko: UI_KO,
};
