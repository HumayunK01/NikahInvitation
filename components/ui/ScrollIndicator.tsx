"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { translations } from "@/lib/translations";
import { SupportedLanguage } from "@/lib/language-context";

interface ScrollIndicatorProps {
  onClick?: () => void;
  language?: SupportedLanguage;
  className?: string;
}

export default function ScrollIndicator({
  onClick,
  language = "en",
  className = "",
}: ScrollIndicatorProps) {
  const shouldReduceMotion = useReducedMotion();
  const label = translations[language]?.scrollToView || "Scroll to view";

  return (
    <motion.button
      type="button"
      onClick={onClick}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8, transition: { duration: 0.2 } }}
      transition={{
        delay: 2.2, // Emerges softly as bride & groom names finish calligraphy
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ scale: 1.04, y: -2 }}
      whileTap={{ scale: 0.96 }}
      className={`group flex items-center justify-center gap-2 px-4 py-1.5 rounded-full bg-[#FAF8F5]/85 hover:bg-[#FAF8F5] backdrop-blur-md border border-[#b59560]/40 shadow-[0_4px_16px_rgba(52,38,33,0.1)] hover:shadow-[0_6px_20px_rgba(181,149,96,0.25)] transition-all duration-300 focus:outline-none focus:ring-1 focus:ring-[#b59560]/50 cursor-pointer select-none ${className}`}
      aria-label={label}
      title={label}
    >
      {/* Animated Mini Mouse Capsule */}
      <div className="w-3 h-4.5 rounded-full border-[1.2px] border-[#b59560]/85 flex justify-center pt-0.5 shrink-0">
        <motion.div
          className="w-0.5 h-1 rounded-full bg-[#b59560]"
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  y: [0, 4, 0],
                  opacity: [1, 0.3, 1],
                }
          }
          transition={{
            repeat: Infinity,
            duration: 1.6,
            ease: "easeInOut",
          }}
        />
      </div>

      {/* Text Label in Gold & Espresso Typography */}
      <span
        className={`${
          language === "ur"
            ? "font-urdu text-xs pt-0.5 leading-none"
            : "font-sans text-[9.5px] sm:text-[10px] font-semibold tracking-[0.22em] uppercase leading-none"
        } text-[#4a3b32] group-hover:text-[#261d19] transition-colors`}
      >
        {label}
      </span>

      {/* Downward Chevron Arrow */}
      <motion.svg
        width="11"
        height="11"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-[#b59560] shrink-0"
        animate={
          shouldReduceMotion
            ? undefined
            : {
                y: [0, 2.5, 0],
              }
        }
        transition={{
          repeat: Infinity,
          duration: 1.4,
          ease: "easeInOut",
          delay: 0.15,
        }}
      >
        <path d="m6 9 6 6 6-6" />
      </motion.svg>
    </motion.button>
  );
}
