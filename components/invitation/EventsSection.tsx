"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { invitationConfig } from "@/lib/invitation-config";
import DecorativeDivider from "@/components/ui/DecorativeDivider";
import { useLanguage } from "@/lib/language-context";
import { translations } from "@/lib/translations";
import { haptics } from "@/lib/haptics";

type TabId = "nikah" | "location";

interface EventsSectionProps {
  isActive?: boolean;
}

export default function EventsSection({
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  isActive = true,
}: EventsSectionProps) {
  const [activeTab, setActiveTab] = useState<TabId>("nikah");
  const { language } = useLanguage();
  const isUrdu = language === "ur";
  const t = translations[language].events;

  const tabs = [
    { id: "nikah" as TabId, label: t.tabs.nikah },
    { id: "location" as TabId, label: t.tabs.location },
  ];

  return (
    <div
      dir={isUrdu ? "rtl" : "ltr"}
      className="flex flex-col items-center justify-center w-full h-full text-center px-4 select-none"
    >
      {/* 1. Header Section - Symmetrically centered in the middle */}
      <div className="flex flex-col items-center justify-center text-center w-full">
        <span
          className={`${
            isUrdu
              ? "font-urdu text-[11.5px] sm:text-[12.5px] leading-tight"
              : "font-sans text-[10px] sm:text-[11px] tracking-[0.32em] uppercase font-semibold"
          } text-[#8c6f3d] block mb-1 drop-shadow-[0_1px_0.5px_rgba(255,255,255,0.85)]`}
        >
          {t.eyebrow}
        </span>
        <h2
          className={`${
            isUrdu
              ? "font-urdu text-[clamp(1.55rem,5vw,2.1rem)] leading-loose"
              : "font-serif text-[clamp(1.75rem,5.8vw,2.4rem)] font-normal tracking-wide leading-tight"
          } text-[#231510] letterpress-text`}
        >
          {t.title}
        </h2>
      </div>

      {/* Decorative Gold Hairline Divider */}
      <div className="my-1.5 origin-center flex justify-center w-full">
        <DecorativeDivider variant="diamond" className="my-0" />
      </div>

      {/* 2. Embedded Navigation Pills: NIKAH | LOCATION */}
      <div className="flex items-center justify-center my-1.5 w-full">
        <div className="inline-flex items-center justify-center gap-1.5 p-1.5 rounded-full bg-[#2a1d17]/[0.06] border border-[#b59560]/45 shadow-[inset_0_1.5px_3px_rgba(42,29,23,0.12),0_1px_2px_rgba(255,255,255,0.85)]">
          {tabs.map((tab) => {
            const isCurrent = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  haptics.tap();
                  setActiveTab(tab.id);
                }}
                className={`relative px-5 py-2 sm:px-6 sm:py-2.5 rounded-full text-[11px] sm:text-xs cursor-pointer ${
                  isUrdu ? "font-urdu text-[12px] sm:text-[13px] leading-none" : "font-sans tracking-[0.22em] uppercase font-semibold"
                } transition-all duration-300 active:scale-[0.97] ${
                  isCurrent
                    ? "bg-gradient-to-b from-[#2d201a] via-[#241712] to-[#180f0b] text-[#faf6ee] border-[1.5px] border-[#c8a568] shadow-[0_3px_10px_rgba(36,23,18,0.35),0_0_12px_rgba(181,149,96,0.3)] scale-[1.02]"
                    : "bg-white/85 text-[#4e382e] hover:text-[#1c120c] hover:bg-white border border-[#b59560]/35 shadow-xs"
                }`}
              >
                <span className={isCurrent ? "drop-shadow-[0_1px_0.5px_rgba(0,0,0,0.6)]" : "paper-ink-text"}>
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Active Tab Content - Symmetrically centered card with balanced dimensions */}
      <div className="relative w-full max-w-[340px] sm:max-w-[390px] mx-auto min-h-[250px] sm:min-h-[268px] rounded-2xl border border-[#b59560]/35 bg-[#2a1d17]/[0.025] shadow-[inset_0_1.5px_3px_rgba(42,29,23,0.1),inset_0_-1px_1.5px_rgba(255,255,255,0.75),0_1px_1.5px_rgba(255,255,255,0.85)] flex flex-col items-center justify-center text-center mt-2 px-4 py-4 sm:px-5 sm:py-5 overflow-hidden">
        {/* Inner concentric deboss hairline frame */}
        <span
          aria-hidden="true"
          className="absolute inset-[4px] rounded-[13px] border border-[#b59560]/20 pointer-events-none"
        />

        <AnimatePresence mode="wait" initial={false}>
          {activeTab === "nikah" ? (
            <motion.div
              key="tab-nikah"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.22, ease: [0.25, 0.1, 0.25, 1] }}
              className="w-full flex flex-col items-center justify-center text-center my-auto"
            >
              {/* Nikah icon above the title */}
              <Image
                src="/assets/nikah.webp"
                alt=""
                width={2000}
                height={2000}
                quality={90}
                className="paper-press-icon w-16 sm:w-20 h-auto mb-2.5"
              />
              <h3
                className={`${
                  isUrdu
                    ? "font-urdu text-[clamp(1.45rem,4.5vw,1.95rem)] leading-loose"
                    : "font-serif text-[clamp(1.75rem,5.5vw,2.35rem)] font-medium leading-tight"
                } text-[#231510] letterpress-text`}
              >
                {t.ceremonyTitle}
              </h3>
              <p
                className={`${
                  isUrdu
                    ? "font-urdu text-[clamp(0.74rem,2.3vw,0.88rem)] leading-relaxed mt-0.5 text-[#6b625d]"
                    : "font-serif italic text-[clamp(1.05rem,3.4vw,1.25rem)] leading-snug mt-1.5 text-[#4a352c]"
                } paper-ink-text`}
              >
                {t.ceremonySubtitle}
              </p>

              <div className="w-12 h-px bg-[#b59560]/35 mx-auto my-3" />

              <span
                className={`${
                  isUrdu
                    ? "font-urdu text-[10.5px] sm:text-[11.5px] leading-tight text-[#6b625d]"
                    : "font-sans uppercase tracking-[0.2em] text-[#36241c] font-medium text-xs sm:text-[13px]"
                } paper-ink-text drop-shadow-[0_1px_0.5px_rgba(255,255,255,0.8)]`}
              >
                {t.dateString}
              </span>

              {/* Prominent High-Contrast Ceremony & Reception Timing Plaque */}
              <div className="mt-2.5 w-full max-w-[310px] sm:max-w-[340px] rounded-xl bg-gradient-to-b from-[#2b1c14] via-[#21140e] to-[#170d08] p-[1.2px] shadow-[0_5px_16px_rgba(26,17,13,0.3),0_0_12px_rgba(197,160,89,0.22)]">
                <div className="relative rounded-[10px] border border-[#d4af6a]/50 bg-gradient-to-b from-[#2a1d16] via-[#1f140f] to-[#150b07] px-3.5 py-2 sm:py-2.5 flex flex-col items-center justify-center text-center overflow-hidden">
                  {/* Subtle top gold highlight */}
                  <div className="absolute top-0 inset-x-6 h-px bg-gradient-to-r from-transparent via-[#ffd987] to-transparent pointer-events-none" />

                  {/* Eyebrow with Clock Icon */}
                  <div className="flex items-center justify-center gap-1.5 mb-0.5">
                    <svg
                      width="11"
                      height="11"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#dfca9b"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="shrink-0 text-[#dfca9b]"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                    <span
                      className={`${
                        isUrdu ? "font-urdu text-[10px] leading-tight" : "font-sans text-[8px] sm:text-[8.5px] tracking-[0.26em] uppercase font-bold"
                      } text-[#dfca9b] drop-shadow-[0_1px_1px_rgba(0,0,0,0.8)]`}
                    >
                      {t.timingEyebrow}
                    </span>
                  </div>

                  {/* Nikah Time */}
                  <div
                    className={`${
                      isUrdu
                        ? "font-urdu text-[14px] sm:text-[15.5px] leading-relaxed font-bold text-[#fffdfa]"
                        : "font-serif text-[14px] sm:text-[15.5px] font-semibold tracking-wide text-[#fffdfa] leading-tight"
                    } drop-shadow-[0_1px_1.5px_rgba(0,0,0,0.9)]`}
                  >
                    {t.timingNikah}
                  </div>

                  {/* Followed by Reception */}
                  <div
                    className={`${
                      isUrdu
                        ? "font-urdu text-[12px] sm:text-[13px] leading-tight text-[#e8d5a8] mt-0.5"
                        : "font-serif italic text-[12px] sm:text-[13px] tracking-wide text-[#e8d5a8] mt-0.5 leading-snug"
                    } drop-shadow-[0_1px_1px_rgba(0,0,0,0.8)]`}
                  >
                    {t.timingReception}
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="tab-location"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.22, ease: [0.25, 0.1, 0.25, 1] }}
              className="w-full flex flex-col items-center justify-center text-center my-auto"
            >
              {/* Location icon above the title */}
              <Image
                src="/assets/location.webp"
                alt=""
                width={2000}
                height={2000}
                quality={90}
                className="paper-press-icon w-16 sm:w-20 h-auto mb-2.5"
              />
              <h3
                className={`${
                  isUrdu
                    ? "font-urdu text-[clamp(1.35rem,4.2vw,1.8rem)] leading-loose"
                    : "font-serif text-[clamp(1.6rem,5.2vw,2.15rem)] font-medium leading-tight"
                } text-[#231510] letterpress-text`}
              >
                {t.venueName}
              </h3>
              <p
                className={`${
                  isUrdu ? "font-urdu text-[10.5px] sm:text-[11.5px] leading-relaxed mt-0.5 text-[#6b625d]" : "font-sans text-xs sm:text-[13px] tracking-wide mt-1 text-[#4e3a33]"
                } paper-ink-text`}
              >
                {t.venueAddress}
              </p>
              <p
                className={`${
                  isUrdu ? "font-urdu text-[9.5px] sm:text-[10.5px] leading-relaxed mt-0.5 text-[#78716c]" : "font-sans text-[11px] sm:text-xs tracking-wide text-[#755f56]"
                } paper-ink-text`}
              >
                {t.venueCity}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
