"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import { translations, type Lang, type Translations } from "@/lib/i18n";

// ============================================================
// Language & Theme Context
// ============================================================

interface LanguageContextValue {
  lang: Lang;
  t: Translations;
  setLang: (lang: Lang) => void;
  theme: "light" | "dark";
  toggleTheme: () => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  t: translations.en,
  setLang: () => {},
  theme: "light",
  toggleTheme: () => {},
});

// ============================================================
// Provider
// ============================================================

const LANG_STORAGE_KEY = "listicle-admin-lang";
const THEME_STORAGE_KEY = "listicle-admin-theme";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const [theme, setTheme] = useState<"light" | "dark">("light");

  // Restore persisted preference on mount
  useEffect(() => {
    const storedLang = localStorage.getItem(LANG_STORAGE_KEY) as Lang | null;
    if (storedLang === "en" || storedLang === "es") {
      setLangState(storedLang);
    }

    const storedTheme = localStorage.getItem(THEME_STORAGE_KEY) as "light" | "dark" | null;
    if (storedTheme === "light" || storedTheme === "dark") {
      setTheme(storedTheme);
    } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
      setTheme("dark");
    }
  }, []);

  // Sync <html lang="…"> and classList for Dark Mode
  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem(LANG_STORAGE_KEY, lang);
  }, [lang]);

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  const setLang = (newLang: Lang) => {
    setLangState(newLang);
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <LanguageContext.Provider
      value={{ lang, t: translations[lang], setLang, theme, toggleTheme }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

// ============================================================
// Hook
// ============================================================

export function useLanguage() {
  return useContext(LanguageContext);
}
