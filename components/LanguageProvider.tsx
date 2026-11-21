"use client";

import { createContext, useContext, useEffect, useSyncExternalStore, type ReactNode } from "react";
import Image, { type ImageProps } from "next/image";
import { locales, type Language, type Localized } from "@/lib/content";

const storageKey = "hoshikuzu-language";
const languageEvent = "hoshikuzu-language-change";
let sessionLanguage: Language | undefined;

function readLanguage(): Language {
  if (sessionLanguage) return sessionLanguage;
  try {
    return localStorage.getItem(storageKey) === "en" ? "en" : "pt";
  } catch {
    return "pt";
  }
}

function subscribe(callback: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key === storageKey || event.key === null) {
      sessionLanguage = undefined;
      callback();
    }
  };

  window.addEventListener(languageEvent, callback);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(languageEvent, callback);
    window.removeEventListener("storage", onStorage);
  };
}

function setLanguage(language: Language) {
  sessionLanguage = language;
  try {
    localStorage.setItem(storageKey, language);
  } catch {
    // Keep the selection in memory when storage is unavailable.
  }
  window.dispatchEvent(new Event(languageEvent));
}

const LanguageContext = createContext({ language: "pt" as Language, setLanguage });

export function LanguageProvider({ children }: { children: ReactNode }) {
  const language = useSyncExternalStore(subscribe, readLanguage, () => "pt" as const);

  useEffect(() => {
    document.documentElement.lang = locales[language];
  }, [language]);

  return <LanguageContext.Provider value={{ language, setLanguage }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}

export function Text({ value }: { value: Localized }) {
  const { language } = useLanguage();
  return value[language];
}

export function LocalizedImage({ alt, ...props }: Omit<ImageProps, "alt"> & { alt: Localized }) {
  const { language } = useLanguage();
  return <Image {...props} alt={alt[language]} />;
}
