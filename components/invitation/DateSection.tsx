"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { invitationConfig } from "@/lib/invitation-config";

interface DateSectionProps {
  isActive?: boolean;
}

export default function DateSection({ isActive = false }: DateSectionProps) {
  const { weddingDate } = invitationConfig;
  const sectionRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });
  const [hasTriggered, setHasTriggered] = useState(false);

  useEffect(() => {
    if (isActive || isInView) {
      setHasTriggered(true);
    }
  }, [isActive, isInView]);

  const isRevealed = Boolean(shouldReduceMotion || hasTriggered || isActive || isInView);

  // Google Calendar "Add to Calendar" link
  const startTime = "20261109T170000Z";
  const endTime = "20261109T230000Z";
  const calendarTitle = encodeURIComponent(
    `Nikah of ${invitationConfig.couple.bride} & ${invitationConfig.couple.groom}`
  );
  const calendarLocation = encodeURIComponent(
    `${invitationConfig.venue.name}, ${invitationConfig.venue.address}, ${invitationConfig.venue.cityState}`
  );
  const calendarDetails = encodeURIComponent(
    `With the grace and blessings of Allah (SWT), join us in celebrating the sacred Nikah of ${invitationConfig.couple.bride} and ${invitationConfig.couple.groom}.\n\nMay Allah unite their hearts in faith, love, and mercy, and bless their journey together.\n\nVenue: ${invitationConfig.venue.name}, ${invitationConfig.venue.cityState}`
  );
  const gcalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${calendarTitle}&dates=${startTime}/${endTime}&details=${calendarDetails}&location=${calendarLocation}`;

  return (
    <div
      ref={sectionRef}
      className="flex flex-col items-center justify-center w-full text-center px-4 select-none"
    >
      {/* Container with no card background or border, sitting naturally on stationery paper */}
      <div className="flex flex-col items-center justify-center w-full max-w-[360px] sm:max-w-[420px] mx-auto">
        {/* 1. Save The Date - Header styled exactly like the Events "THE NIKAH / A Blessed Beginning" header, with "JOIN US" as the eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.75, delay: 0.08, ease: [0.25, 0.1, 0.25, 1] }}
          className="flex flex-col items-center justify-center text-center w-full"
        >
          <span className="font-sans text-[10px] sm:text-[11px] tracking-[0.32em] uppercase text-[#8c6f3d] font-semibold block mb-1 drop-shadow-[0_1px_0.5px_rgba(255,255,255,0.85)]">
            JOIN US
          </span>
          <h2 className="font-serif text-[clamp(1.75rem,5.8vw,2.4rem)] text-[#231510] font-normal tracking-wide letterpress-text leading-tight">
            Save the Date
          </h2>
        </motion.div>

        {/* 2. Delicate Gold Star Hairline Divider */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={isRevealed ? { opacity: 1, scaleX: 1 } : { opacity: 0, scaleX: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
          className="flex items-center justify-center gap-2 my-4 sm:my-5 w-32 sm:w-36 origin-center"
        >
          <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#b59560]/60" />
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            className="text-[#9c7c44]"
          >
            <path
              d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z"
              fill="currentColor"
            />
          </svg>
          <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#b59560]/60" />
        </motion.div>

        {/* 3. Large Date Numerals, Month & Year (Styled with authentic paper-ink & letterpress effect) */}
        <div className="my-2 sm:my-3 flex flex-col items-center justify-center">
          {/* Day Numeral */}
          <motion.span
            initial={{ opacity: 0, y: 20, scale: 0.92 }}
            animate={isRevealed ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 20, scale: 0.92 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
            className="font-serif text-[clamp(3.8rem,12vw,5.2rem)] leading-none text-[#231510] font-light tracking-tight letterpress-text"
          >
            {weddingDate.day}
          </motion.span>

          {/* Month */}
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.7, delay: 0.55, ease: [0.25, 0.1, 0.25, 1] }}
            className="font-serif text-[clamp(1.4rem,4.8vw,2.1rem)] tracking-[0.28em] text-[#36241c] uppercase mt-2 font-normal paper-ink-text"
          >
            {weddingDate.month}
          </motion.span>

          {/* Year */}
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.65, delay: 0.68, ease: [0.25, 0.1, 0.25, 1] }}
            className="font-sans text-[clamp(0.9rem,2.8vw,1.15rem)] tracking-[0.35em] text-[#7a5e30] uppercase font-light mt-1.5 paper-ink-text"
          >
            {weddingDate.year}
          </motion.span>
        </div>

        {/* 4. Luxury Embedded Letterpress "Add to Calendar" Button */}
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.95 }}
          animate={isRevealed ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 18, scale: 0.95 }}
          transition={{ duration: 0.75, delay: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          className="mt-7 mb-6 sm:mt-9 sm:mb-8 flex justify-center w-full"
        >
          <a
            href={gcalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center justify-center gap-2.5 px-6 py-2.5 sm:px-7 sm:py-3 rounded-full text-[11px] sm:text-xs font-sans tracking-[0.22em] uppercase font-medium text-[#2a1d17] hover:text-[#110905] bg-[#2a1d17]/[0.035] hover:bg-[#2a1d17]/[0.065] border-[1.5px] border-[#b59560] hover:border-[#c8a568] shadow-[0_0_8px_rgba(181,149,96,0.25),inset_0_1.5px_3px_rgba(42,29,23,0.14),inset_0_-1px_1.5px_rgba(255,255,255,0.8),0_1px_1.5px_rgba(255,255,255,0.9)] hover:shadow-[0_0_16px_rgba(181,149,96,0.4),inset_0_1px_2px_rgba(42,29,23,0.1),0_1px_1.5px_rgba(255,255,255,0.95)] transition-all duration-300 active:scale-[0.98]"
          >
            {/* Inner concentric gold hairline border */}
            <span
              aria-hidden="true"
              className="absolute inset-[3px] rounded-full border border-[#b59560]/50 pointer-events-none group-hover:border-[#b59560]/85 transition-colors duration-300"
            />
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-[#9c7c44] group-hover:scale-110 transition-transform duration-300 drop-shadow-[0_1px_0.5px_rgba(255,255,255,0.7)]"
            >
              <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
              <line x1="16" x2="16" y1="2" y2="6" />
              <line x1="8" x2="8" y1="2" y2="6" />
              <line x1="3" x2="21" y1="10" y2="10" />
              <path d="M12 14v4" />
              <path d="M10 16h4" />
            </svg>
            <span className="paper-ink-text drop-shadow-[0_1px_0.5px_rgba(255,255,255,0.8)]">Add to Calendar</span>
          </a>
        </motion.div>
      </div>
    </div>
  );
}
