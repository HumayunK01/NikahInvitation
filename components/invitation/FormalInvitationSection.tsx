"use client";

import React from "react";
import { invitationConfig } from "@/lib/invitation-config";
import { useLanguage } from "@/lib/language-context";
import { translations } from "@/lib/translations";

interface FormalInvitationSectionProps {
  isActive?: boolean;
}

export default function FormalInvitationSection({
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  isActive = true,
}: FormalInvitationSectionProps) {
  const { language } = useLanguage();
  const configFormal = invitationConfig.formalInvitation;
  const t = translations[language].formalInvitation;
  const isUrdu = language === "ur";

  return (
    <div
      dir={isUrdu ? "rtl" : "ltr"}
      className="flex flex-col items-center justify-center w-full h-full text-center px-4 sm:px-6 select-none"
    >
      {/* Refined Stationery Letterpress Container */}
      <div className="relative w-full max-w-[420px] sm:max-w-[500px] mx-auto py-8 sm:py-12 px-3 sm:px-6 flex flex-col items-center justify-center">
        {/* 1. Sacred Bismillah in Custom Arabic Font */}
        <div className="flex flex-col items-center mb-5 sm:mb-6 w-full overflow-visible px-2">
          <span
            dir="rtl"
            lang="ar"
            style={{
              fontFamily: "'ArabicCustom', 'DecoType Thuluth', var(--font-arabic), serif",
            }}
            className="inline-block font-arabic text-[clamp(2.1rem,7.5vw,3rem)] sm:text-[2.2rem] bismillah-gold leading-loose tracking-normal px-4 py-1 overflow-visible max-w-full"
          >
            {configFormal.bismillahArabic}
          </span>
        </div>

        {/* Delicate Gold Floral Hairline Divider */}
        <div className="flex items-center justify-center gap-2 mb-5 sm:mb-6 w-36 sm:w-40">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#b59560]/60" />
          <div className="w-1.5 h-1.5 rotate-45 bg-[#b59560]" />
          <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#b59560]/60" />
        </div>

        {/* 2. Gratitude to Allah */}
        <p
          className={`${
            isUrdu
              ? "font-urdu text-[clamp(0.75rem,2.4vw,0.92rem)] leading-[2.4] text-[#6b625d]"
              : "font-serif italic text-[clamp(1.15rem,3.8vw,1.4rem)] sm:text-[1.12rem] text-[#4a352c] font-normal leading-relaxed"
          } paper-ink-text max-w-[360px] sm:max-w-[400px]`}
        >
          {isUrdu ? t.gratitudeNote : configFormal.gratitudeNote}
        </p>

        {/* 3. The Inviting Hosts */}
        <h2
          className={`${
            isUrdu
              ? "font-urdu text-[clamp(1.2rem,4.2vw,1.55rem)] leading-[2.5] text-[#1a0f0b] mt-2 sm:mt-3 font-semibold"
              : "font-serif text-[clamp(1.45rem,5.1vw,1.95rem)] sm:text-[1.35rem] text-[#231510] font-semibold tracking-wide leading-snug mt-3 sm:mt-4"
          } letterpress-text max-w-[360px] sm:max-w-[400px]`}
        >
          {isUrdu ? t.hosts : configFormal.hosts}
        </h2>

        {/* 4. The Invitation Note */}
        <p
          className={`${
            isUrdu
              ? "font-urdu text-[clamp(0.75rem,2.4vw,0.92rem)] leading-[2.4] text-[#6b625d] mt-2 sm:mt-3"
              : "font-serif italic text-[clamp(1.12rem,3.7vw,1.35rem)] sm:text-[1.08rem] text-[#36241c] leading-relaxed mt-4 sm:mt-5"
          } max-w-[360px] sm:max-w-[400px] paper-ink-text`}
        >
          {isUrdu ? t.invitationNote : configFormal.invitationNote}
        </p>

        {/* Delicate Floral Star Divider */}
        <div className="flex items-center justify-center gap-2 my-5 sm:my-6 w-32 sm:w-36">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#b59560]/50" />
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            className="text-[#9c7c44]/90"
          >
            <path
              d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z"
              fill="currentColor"
            />
          </svg>
          <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#b59560]/50" />
        </div>

        {/* 5. Closing Dua */}
        <p
          className={`${
            isUrdu
              ? "font-urdu text-[clamp(0.75rem,2.4vw,0.92rem)] leading-[2.4] text-[#6b625d]"
              : "font-serif italic text-[clamp(1.1rem,3.6vw,1.32rem)] sm:text-[1.05rem] text-[#2b1b15] leading-relaxed font-normal"
          } max-w-[360px] sm:max-w-[400px] paper-ink-text`}
        >
          {isUrdu ? t.closingBlessing : configFormal.closingBlessing}
        </p>
      </div>
    </div>
  );
}
