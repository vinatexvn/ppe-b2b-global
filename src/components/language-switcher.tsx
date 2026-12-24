"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "./i18n/language-context";
import { LOCALE_INFO, SUPPORTED_LOCALES } from "./i18n/locales";

/**
 * Compact 6-language quick-switch strip (VI · EN · JA · FR · DE · KO) for the top header bar.
 */
export function TopBarLanguagePills() {
  const { locale, setLocale, ui } = useLanguage();

  return (
    <div
      role="group"
      aria-label={ui.nav.languageLabel}
      className="inline-flex items-center gap-0.5 rounded border border-zinc-800 bg-zinc-900/90 p-0.5"
    >
      {SUPPORTED_LOCALES.map((code) => {
        const info = LOCALE_INFO[code];
        const active = locale === code;
        return (
          <button
            key={code}
            type="button"
            aria-pressed={active}
            title={`${info.nativeName} (${info.regionTag})`}
            onClick={() => setLocale(code)}
            className={`rounded-xs px-1.5 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-wider transition ${
              active
                ? "bg-[#FF5500] text-white shadow-2xs"
                : "text-zinc-400 hover:bg-zinc-800 hover:text-white"
            }`}
          >
            {info.shortLabel}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Accessible globe dropdown language selector in the main header Action Dock (Desktop & Mobile).
 */
export function HeaderLanguageDropdown() {
  const { locale, localeInfo, setLocale, ui } = useLanguage();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={`${ui.nav.languageLabel}: ${localeInfo.nativeName}`}
        className="inline-flex items-center gap-1 rounded border border-zinc-700 bg-zinc-900 px-1.5 py-1.5 text-xs font-bold text-zinc-200 transition hover:border-[#FF5500] hover:text-white sm:gap-1.5 sm:px-2.5 sm:py-2"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          className="h-3.5 w-3.5 shrink-0 text-[#FF5500] sm:h-4 sm:w-4"
        >
          <circle cx="10" cy="10" r="7.5" />
          <path d="M2.8 10h14.4M10 2.5c2.1 2.1 3.3 4.8 3.3 7.5s-1.2 5.4-3.3 7.5c-2.1-2.1-3.3-4.8-3.3-7.5S7.9 4.6 10 2.5Z" />
        </svg>
        <span className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-white">
          {localeInfo.shortLabel}
        </span>
        <span className="hidden text-[11px] font-semibold text-zinc-300 xl:inline">
          {localeInfo.nativeName}
        </span>
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          fill="currentColor"
          className={`hidden h-3 w-3 text-zinc-400 transition-transform sm:block ${open ? "rotate-180" : ""}`}
        >
          <path d="M4.22 6.22a.75.75 0 0 1 1.06 0L8 8.94l2.72-2.72a.75.75 0 1 1 1.06 1.06l-3.25 3.25a.75.75 0 0 1-1.06 0L4.22 7.28a.75.75 0 0 1 0-1.06Z" />
        </svg>
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={ui.nav.languageLabel}
          className="absolute right-0 z-50 mt-1.5 w-52 overflow-hidden rounded-xl border border-zinc-700 bg-[#0F1218] p-1.5 text-white shadow-2xl"
        >
          <p className="px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-zinc-400">
            {ui.nav.languageLabel} (6)
          </p>
          <div className="mt-0.5 space-y-0.5">
            {SUPPORTED_LOCALES.map((code) => {
              const info = LOCALE_INFO[code];
              const active = locale === code;
              return (
                <button
                  key={code}
                  type="button"
                  role="option"
                  aria-selected={active}
                  onClick={() => {
                    setLocale(code);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs transition ${
                    active
                      ? "bg-[#FF5500] font-extrabold text-white"
                      : "text-zinc-200 hover:bg-zinc-800/90 hover:text-white"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span
                      className={`inline-flex w-7 justify-center rounded px-1 py-0.5 font-mono text-[10px] font-extrabold ${
                        active ? "bg-black/25 text-white" : "bg-zinc-800 text-[#FF5500]"
                      }`}
                    >
                      {info.shortLabel}
                    </span>
                    <span className="font-semibold">{info.nativeName}</span>
                  </span>
                  <span
                    className={`font-mono text-[10px] ${
                      active ? "text-orange-100" : "text-zinc-500"
                    }`}
                  >
                    {info.regionTag}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * 6-button language grid selector used inside the Mobile Navigation Drawer and the Site Footer.
 */
export function LanguageGridSelector({
  onSelectCallback,
}: {
  readonly onSelectCallback?: () => void;
}) {
  const { locale, setLocale, ui } = useLanguage();

  return (
    <div
      role="group"
      aria-label={ui.nav.languageLabel}
      className="grid grid-cols-3 gap-1.5 sm:grid-cols-6"
    >
      {SUPPORTED_LOCALES.map((code) => {
        const info = LOCALE_INFO[code];
        const active = locale === code;
        return (
          <button
            key={code}
            type="button"
            aria-pressed={active}
            onClick={() => {
              setLocale(code);
              onSelectCallback?.();
            }}
            className={`flex items-center justify-center gap-1.5 rounded-md border px-2.5 py-2 text-xs font-bold transition ${
              active
                ? "border-[#FF5500] bg-[#FF5500] text-white shadow-xs"
                : "border-zinc-800 bg-zinc-900/80 text-zinc-200 hover:border-zinc-600 hover:text-white"
            }`}
          >
            <span
              className={`rounded px-1 py-0.2 font-mono text-[10px] font-extrabold ${
                active ? "bg-black/25 text-white" : "bg-zinc-800 text-[#FF5500]"
              }`}
            >
              {info.shortLabel}
            </span>
            <span className="truncate">{info.nativeName}</span>
          </button>
        );
      })}
    </div>
  );
}
