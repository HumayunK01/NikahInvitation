"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

export type SupportedLanguage = "en" | "ur";

interface LanguageContextType {
  language: SupportedLanguage;
  setLanguage: (lang: SupportedLanguage) => void;
}

const LanguageContext = createContext<LanguageContextType>({
  language: "en",
  setLanguage: () => {},
});

export function LanguageProvider({
  children,
  language: controlledLanguage,
  setLanguage: controlledSetLanguage,
  initialLanguage = "en",
}: {
  children: ReactNode;
  language?: SupportedLanguage;
  setLanguage?: (lang: SupportedLanguage) => void;
  initialLanguage?: SupportedLanguage;
}) {
  const [internalLanguage, setInternalLanguage] = useState<SupportedLanguage>(
    controlledLanguage || initialLanguage
  );

  const language = controlledLanguage !== undefined ? controlledLanguage : internalLanguage;
  const setLanguage = controlledSetLanguage !== undefined ? controlledSetLanguage : setInternalLanguage;

  // Keep internal state synchronized whenever external language or initialLanguage changes
  React.useEffect(() => {
    if (controlledLanguage !== undefined) {
      setInternalLanguage(controlledLanguage);
    } else if (initialLanguage) {
      setInternalLanguage(initialLanguage);
    }
  }, [controlledLanguage, initialLanguage]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
