"use client";

import React from "react";
import { SupportedLanguage } from "@/lib/language-context";
import { haptics } from "@/lib/haptics";

interface LanguageToggleProps {
  language: SupportedLanguage;
  onToggle: (lang: SupportedLanguage) => void;
}

export default function LanguageToggle({ language, onToggle }: LanguageToggleProps) {
  const handleToggle = () => {
    haptics.toggle();
    onToggle(language === "en" ? "ur" : "en");
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={`Switch language to ${language === "en" ? "Urdu" : "English"}`}
      style={{ top: "max(14px, env(safe-area-inset-top, 14px))" }}
      className="fixed right-14 sm:right-16 z-[100] h-[38px] min-w-[42px] px-3 rounded-full bg-[#2a2422]/70 hover:bg-[#2a2422]/85 backdrop-blur-md border border-[#b59560]/40 text-[#dfca9b] transition-all duration-300 focus:outline-none focus:ring-1 focus:ring-[#b59560]/50 shadow-md active:scale-95 flex items-center justify-center select-none"
    >
      {language === "en" ? (
        <span className="font-urdu text-[13px] leading-none font-medium">
          اردو
        </span>
      ) : (
        <span className="font-sans text-xs tracking-wider font-semibold">
          EN
        </span>
      )}
    </button>
  );
}
