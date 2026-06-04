import { createContext, useContext, useState, useCallback } from "react";
import { translations } from "@/i18n/translations";

export type Language = "en" | "am";

export const languageLabels: Record<Language, string> = {
  en: "EN",
  am: "አማ",
};

export const languageNames: Record<Language, string> = {
  en: "English",
  am: "አማርኛ",
};

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

function getInitialLanguage(): Language {
  if (typeof window === "undefined") return "en";
  try {
    const stored = localStorage.getItem("oasis-lang");
    if (stored === "en" || stored === "am") return stored;
  } catch {}
  return "en";
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem("oasis-lang", lang);
    } catch {}
  }, []);

  const t = useCallback(
    (key: string) => {
      return translations[language]?.[key] ?? translations.en[key] ?? key;
    },
    [language]
  );

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
