"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";

export type Lang = "zh" | "en";
export type L = { zh: string; en: string };

const STORAGE_KEY = "lang";

const LangContext = createContext<{
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (text: L) => string;
}>({
  lang: "zh",
  setLang: () => {},
  t: (text) => text.zh,
});

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("zh");

  // First visit: follow the browser language; later visits: the saved choice.
  // Read after mount on purpose: the page is static HTML (rendered in Chinese), so
  // reading localStorage during render would break hydration.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "zh" || saved === "en") {
      setLangState(saved);
    } else if (!navigator.language.toLowerCase().startsWith("zh")) {
      setLangState("en");
    }
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    localStorage.setItem(STORAGE_KEY, next);
  }, []);

  const t = useCallback((text: L) => text[lang], [lang]);

  return (
    <LangContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}
