"use client";

import type { PpeCategory, PpeSku } from "@/data/ppe-schema";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { EditorialArticle } from "../brand-content";
import type { CategoryMeta, CountryOption } from "../format";
import type { CategorySlug, StandardSlug } from "../seo";
import {
  CATEGORY_META_BY_LOCALE,
  CATEGORY_SEO_BY_LOCALE,
  localizeColorLabel,
  localizeProductForLocale,
  STANDARD_SEO_BY_LOCALE,
  type LocalizedCategorySeoText,
  type LocalizedStandardSeoText,
} from "./catalog-translations";
import { localizeEditorialArticle } from "./editorial-translations";
import {
  DEFAULT_LOCALE,
  getLocalizedCountryOptions,
  isLocale,
  LOCALE_INFO,
  LOCALE_STORAGE_KEY,
  type Locale,
  type LocaleInfo,
} from "./locales";
import { UI_DICTIONARIES } from "./ui-dictionary";
import type { UiDictionary } from "./ui-types";

export interface LanguageContextValue {
  readonly locale: Locale;
  readonly localeInfo: LocaleInfo;
  readonly setLocale: (next: Locale) => void;
  readonly ui: UiDictionary;
  readonly categoryMeta: Record<PpeCategory, CategoryMeta>;
  readonly countryOptions: readonly CountryOption[];
  readonly localizeProduct: (
    product: PpeSku,
  ) => ReturnType<typeof localizeProductForLocale>;
  readonly localizeColor: (color: string) => string;
  readonly localizeArticle: (article: EditorialArticle) => EditorialArticle;
  readonly localizeCategorySeo: (slug: CategorySlug) => LocalizedCategorySeoText;
  readonly localizeStandardSeo: (slug: StandardSlug) => LocalizedStandardSeoText;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { readonly children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(DEFAULT_LOCALE);

  useEffect(() => {
    let resolved: Locale = DEFAULT_LOCALE;
    try {
      const params = new URLSearchParams(window.location.search);
      const paramLang = params.get("lang")?.toLowerCase();
      if (isLocale(paramLang)) {
        resolved = paramLang;
        window.localStorage.setItem(LOCALE_STORAGE_KEY, resolved);
      } else {
        const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
        if (isLocale(stored)) {
          resolved = stored;
        }
      }
    } catch {
      resolved = DEFAULT_LOCALE;
    }

    if (resolved !== DEFAULT_LOCALE) {
      setLocaleState(resolved);
    }
    if (typeof document !== "undefined") {
      document.documentElement.lang = LOCALE_INFO[resolved].htmlLang;
    }
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
    } catch {
      // Ignore storage quota / private mode restrictions
    }
    if (typeof document !== "undefined") {
      document.documentElement.lang = LOCALE_INFO[next].htmlLang;
    }
    if (typeof window !== "undefined") {
      try {
        const url = new URL(window.location.href);
        if (url.searchParams.has("lang")) {
          if (next === DEFAULT_LOCALE) {
            url.searchParams.delete("lang");
          } else {
            url.searchParams.set("lang", next);
          }
          window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
        }
      } catch {
        // Ignore URL replace errors
      }
    }
  }, []);

  const localizeProduct = useCallback(
    (product: PpeSku) => localizeProductForLocale(product, locale),
    [locale],
  );

  const localizeColor = useCallback(
    (color: string) => localizeColorLabel(color, locale),
    [locale],
  );

  const localizeArticle = useCallback(
    (article: EditorialArticle) => localizeEditorialArticle(article, locale),
    [locale],
  );

  const localizeCategorySeo = useCallback(
    (slug: CategorySlug) =>
      CATEGORY_SEO_BY_LOCALE[locale][slug] ?? CATEGORY_SEO_BY_LOCALE.en[slug],
    [locale],
  );

  const localizeStandardSeo = useCallback(
    (slug: StandardSlug) =>
      STANDARD_SEO_BY_LOCALE[locale][slug] ?? STANDARD_SEO_BY_LOCALE.en[slug],
    [locale],
  );

  const value = useMemo<LanguageContextValue>(
    () => ({
      locale,
      localeInfo: LOCALE_INFO[locale],
      setLocale,
      ui: UI_DICTIONARIES[locale],
      categoryMeta: CATEGORY_META_BY_LOCALE[locale],
      countryOptions: getLocalizedCountryOptions(locale),
      localizeProduct,
      localizeColor,
      localizeArticle,
      localizeCategorySeo,
      localizeStandardSeo,
    }),
    [
      locale,
      setLocale,
      localizeProduct,
      localizeColor,
      localizeArticle,
      localizeCategorySeo,
      localizeStandardSeo,
    ],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
