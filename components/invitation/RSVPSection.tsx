"use client";

import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { invitationConfig } from "@/lib/invitation-config";
import DecorativeDivider from "@/components/ui/DecorativeDivider";
import RSVPModal, { RSVPData } from "./RSVPModal";
import { useLanguage } from "@/lib/language-context";
import { translations } from "@/lib/translations";
import { haptics } from "@/lib/haptics";

interface RSVPSectionProps {
  isActive?: boolean;
  whatsappNumber?: string;
  onModalToggle?: (isOpen: boolean) => void;
}

export default function RSVPSection({
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  isActive = true,
  whatsappNumber,
  onModalToggle,
}: RSVPSectionProps) {
  const { language } = useLanguage();
  const isUrdu = language === "ur";
  const { rsvp } = invitationConfig;
  const t = translations[language].rsvp;
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [savedResponse, setSavedResponse] = useState<RSVPData | null>(null);

  useEffect(() => {
    onModalToggle?.(isModalOpen);
  }, [isModalOpen, onModalToggle]);

  const loadSavedResponse = () => {
    try {
      const data = localStorage.getItem("nikah_rsvp_response");
      if (data) {
        setSavedResponse(JSON.parse(data));
      }
    } catch {
      // Storage unavailable
    }
  };

  useEffect(() => {
    loadSavedResponse();
  }, []);

  if (!rsvp.enabled) return null;

  return (
    <>
      <div
        dir={isUrdu ? "rtl" : "ltr"}
        className="flex flex-col items-center justify-center w-full h-full text-center px-4 select-none"
      >
        {/* 1. Header Section - Symmetrically centered matching previous sections */}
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
                ? "font-urdu text-[clamp(1.55rem,5vw,2.1rem)] leading-[2.2]"
                : "font-serif text-[clamp(1.75rem,5.8vw,2.4rem)] font-normal tracking-wide leading-tight"
            } text-[#231510] letterpress-text`}
          >
            {t.title}
          </h2>
        </div>

        {/* Decorative Gold Hairline Divider */}
        <div className="my-3 origin-center flex justify-center w-full">
          <DecorativeDivider variant="diamond" className="my-0" />
        </div>

        {/* 2. Embedded Stationery Cartouche Card */}
        <div className="relative w-full max-w-[340px] sm:max-w-[390px] mx-auto rounded-2xl border border-[#b59560]/35 bg-[#2a1d17]/[0.025] shadow-[inset_0_1.5px_3px_rgba(42,29,23,0.1),inset_0_-1px_1.5px_rgba(255,255,255,0.75),0_1px_1.5px_rgba(255,255,255,0.85)] flex flex-col items-center justify-center text-center mt-2 px-5 py-6 sm:px-6 sm:py-7 overflow-hidden">
          {/* Inner concentric deboss hairline frame */}
          <span
            aria-hidden="true"
            className="absolute inset-[4px] rounded-[13px] border border-[#b59560]/20 pointer-events-none"
          />

          <p
            className={`${
              isUrdu
                ? "font-urdu text-[clamp(0.75rem,2.4vw,0.92rem)] leading-[2.4] text-[#6b625d]"
                : "font-serif italic text-[clamp(1.05rem,3.4vw,1.25rem)] leading-snug mt-0.5 text-[#4a352c]"
            } paper-ink-text`}
          >
            {t.requestNote}
          </p>

          <div className="w-12 h-px bg-[#b59560]/35 mx-auto my-3" />

          <span
            className={`${
              isUrdu
                ? "font-urdu text-[10px] sm:text-[11px] leading-[2.0] text-[#78716c]"
                : "font-sans uppercase tracking-[0.22em] text-[#36241c] font-semibold text-xs sm:text-[13px]"
            } paper-ink-text drop-shadow-[0_1px_0.5px_rgba(255,255,255,0.8)]`}
          >
            {isUrdu ? t.deadline : rsvp.deadline}
          </span>

          {/* Radiant Royal Gold "Confirm Presence" CTA Button */}
          <button
            type="button"
            onClick={() => {
              haptics.tap();
              setIsModalOpen(true);
            }}
            aria-haspopup="dialog"
            className="group relative inline-flex items-center justify-center gap-3 px-8 py-3.5 sm:px-9 sm:py-4 rounded-full text-xs sm:text-[13px] font-sans tracking-[0.24em] uppercase font-bold text-[#1a0f08] bg-gradient-to-r from-[#9c793f] via-[#c9a665] to-[#9c793f] border-[1.8px] border-[#fae8c8] ring-1 ring-[#8c6f3d]/60 shadow-[0_8px_26px_-4px_rgba(156,121,63,0.5),0_3px_8px_rgba(35,20,12,0.25)] hover:shadow-[0_12px_32px_-4px_rgba(156,121,63,0.7),0_0_20px_rgba(235,205,145,0.6)] hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 mt-5 cursor-pointer overflow-hidden"
          >
            {/* Animated Luminous Shimmer Sweep */}
            <motion.div
              animate={{ x: ["-150%", "260%"] }}
              transition={{
                duration: 2.8,
                repeat: Infinity,
                repeatDelay: 1.8,
                ease: "easeInOut",
              }}
              className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/80 to-transparent -skew-x-25 pointer-events-none"
            />

            {/* Inner debossed gold hairline ring */}
            <span
              aria-hidden="true"
              className="absolute inset-[3px] rounded-full border border-[#fef3db]/60 pointer-events-none group-hover:border-[#ffffff]/90 transition-colors duration-300"
            />

            <div className="w-5 h-5 rounded-full bg-[#20130b] flex items-center justify-center shrink-0 relative z-10 shadow-xs">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="11"
                height="11"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-[#f5d9a0] group-hover:scale-110 transition-transform duration-300"
              >
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
            </div>

            <span
              className={`${
                isUrdu ? "font-urdu text-[13.5px] sm:text-[14.5px] leading-tight tracking-normal font-bold" : "font-sans tracking-[0.24em] uppercase font-bold"
              } relative z-10 text-[#1a0f08] drop-shadow-[0_1px_0.5px_rgba(255,255,255,0.4)]`}
            >
              {savedResponse ? t.updateResponse : t.confirmPresence}
            </span>
          </button>

          {/* Already Responded Subtle Badge */}
          {savedResponse && (
            <div
              className={`mt-3 flex items-center gap-1.5 text-[10.5px] sm:text-[11px] ${
                isUrdu ? "font-urdu text-[10.5px] sm:text-[11.5px] leading-normal" : "font-sans tracking-wide"
              } text-[#3f6344]`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span>
                {t.responseReceivedFor} <strong>{savedResponse.guestName}</strong>
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Accessible Interactive RSVP Modal */}
      <RSVPModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={() => loadSavedResponse()}
        whatsappNumber={whatsappNumber}
      />
    </>
  );
}
