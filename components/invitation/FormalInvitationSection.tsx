"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { invitationConfig } from "@/lib/invitation-config";

interface FormalInvitationSectionProps {
  isActive?: boolean;
}

export default function FormalInvitationSection({
  isActive = true,
}: FormalInvitationSectionProps) {
  const { formalInvitation } = invitationConfig;
  const sectionRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const isInView = useInView(sectionRef, { once: true, amount: 0.15 });
  const [hasTriggered, setHasTriggered] = useState(false);

  useEffect(() => {
    if (isActive || isInView) {
      setHasTriggered(true);
    }
  }, [isActive, isInView]);

  const isRevealed = Boolean(shouldReduceMotion || hasTriggered || isActive || isInView);

  return (
    <div
      ref={sectionRef}
      className="flex flex-col items-center justify-center w-full h-full text-center px-4 sm:px-6 select-none"
    >
      {/* Refined Stationery Letterpress Container */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
        className="relative w-full max-w-[420px] sm:max-w-[500px] mx-auto py-8 sm:py-12 px-3 sm:px-6 flex flex-col items-center justify-center"
      >
        {/* 1. Sacred Bismillah in Custom Arabic Font */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={isRevealed ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.92 }}
          transition={{ duration: 0.7, delay: 0.08 }}
          className="flex flex-col items-center mb-5 sm:mb-6 w-full overflow-visible px-2"
        >
          <span
            dir="rtl"
            lang="ar"
            style={{
              fontFamily: "'ArabicCustom', 'DecoType Thuluth', var(--font-arabic), serif",
            }}
            className="inline-block font-arabic text-[clamp(2.1rem,7.5vw,3rem)] sm:text-[2.2rem] bismillah-gold leading-loose tracking-normal px-4 py-1 overflow-visible max-w-full"
          >
            {formalInvitation.bismillahArabic}
          </span>
        </motion.div>

        {/* Delicate Gold Floral Hairline Divider */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={isRevealed ? { opacity: 1, scaleX: 1 } : { opacity: 0, scaleX: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex items-center justify-center gap-2 mb-5 sm:mb-6 w-36 sm:w-40"
        >
          <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#b59560]/60" />
          <div className="w-1.5 h-1.5 rotate-45 bg-[#b59560]" />
          <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#b59560]/60" />
        </motion.div>

        {/* 2. Gratitude to Allah */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="font-serif italic text-[clamp(1.15rem,3.8vw,1.4rem)] sm:text-[1.12rem] text-[#4a352c] font-normal leading-relaxed paper-ink-text max-w-[360px] sm:max-w-[400px]"
        >
          {formalInvitation.gratitudeNote}
        </motion.p>

        {/* 3. The Inviting Hosts */}
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="font-serif text-[clamp(1.45rem,5.1vw,1.95rem)] sm:text-[1.35rem] text-[#231510] font-semibold tracking-wide leading-snug mt-3 sm:mt-4 letterpress-text max-w-[360px] sm:max-w-[400px]"
        >
          {formalInvitation.hosts}
        </motion.h2>

        {/* 4. The Invitation Note */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="font-serif italic text-[clamp(1.12rem,3.7vw,1.35rem)] sm:text-[1.08rem] text-[#36241c] leading-relaxed mt-4 sm:mt-5 max-w-[360px] sm:max-w-[400px] paper-ink-text"
        >
          {formalInvitation.invitationNote}
        </motion.p>

        {/* Delicate Floral Star Divider */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={isRevealed ? { opacity: 1, scaleX: 1 } : { opacity: 0, scaleX: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex items-center justify-center gap-2 my-5 sm:my-6 w-32 sm:w-36"
        >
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
        </motion.div>

        {/* 5. Closing Dua */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="font-serif italic text-[clamp(1.1rem,3.6vw,1.32rem)] sm:text-[1.05rem] text-[#2b1b15] leading-relaxed max-w-[360px] sm:max-w-[400px] font-normal paper-ink-text"
        >
          {formalInvitation.closingBlessing}
        </motion.p>
      </motion.div>
    </div>
  );
}
