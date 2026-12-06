import React, { createContext, useContext, useState } from "react";
import { track } from "../lib/analytics.js";

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState("en");
  const setLang = (l) => {
    setLangState((prev) => {
      if (prev !== l) track("language_changed", { lang: l });
      return l;
    });
  };
  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
