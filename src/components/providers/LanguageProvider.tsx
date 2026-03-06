
"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { translations } from "@/lib/translations";

export type Language = "en" | "ar" | "es" | "fr" | "de" | "zh";

export const languages: { key: Language; name: string; flag: string }[] = [
  { key: "en", name: "English", flag: "🇺🇸" },
  { key: "ar", name: "العربية", flag: "🇸🇦" },
  { key: "es", name: "Español", flag: "🇪🇸" },
  { key: "fr", name: "Français", flag: "🇫🇷" },
  { key: "de", name: "Deutsch", flag: "🇩🇪" },
  { key: "zh", name: "中文", flag: "🇨🇳" },
];

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  dir: "ltr" | "rtl";
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>("en");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem("sidra-lang") as Language;
    if (saved && translations[saved]) {
      setLanguage(saved);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    if (typeof window !== "undefined") {
      localStorage.setItem("sidra-lang", lang);
      document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
      document.documentElement.lang = lang;
    }
  };

  const t = (key: string) => {
    const keys = key.split(".");
    let result: any = translations[language];
    for (const k of keys) {
      if (result && result[k]) {
        result = result[k];
      } else {
        let fallback: any = translations["en"];
        for (const fk of keys) {
          if (fallback && fallback[fk]) fallback = fallback[fk];
          else return key;
        }
        return fallback as string;
      }
    }
    return result as string;
  };

  const dir = language === "ar" ? "rtl" : "ltr";

  // We return the children directly to avoid structure mismatch during hydration.
  // The dir attribute is managed on the html tag via setLanguage/useEffect.
  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, dir }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
};
