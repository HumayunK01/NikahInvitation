"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useInView, useReducedMotion } from "motion/react";
import { invitationConfig } from "@/lib/invitation-config";
import DecorativeDivider from "@/components/ui/DecorativeDivider";

type TabId = "nikah" | "location";

interface TabItem {
  id: TabId;
  label: string;
}

const TABS: TabItem[] = [
  { id: "nikah", label: "NIKAH" },
  { id: "location", label: "LOCATION" },
];

interface EventsSectionProps {
  isActive?: boolean;
}

export default function EventsSection({ isActive = true }: EventsSectionProps) {
  const [activeTab, setActiveTab] = useState<TabId>("nikah");
  const { venue, weddingDate } = invitationConfig;
  const nikahEvent = invitationConfig.events[0];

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
      className="flex flex-col items-center justify-center w-full h-full text-center px-4 select-none"
    >
      {/* 1. Header Section - Symmetrically centered in the middle */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
        transition={{ duration: 0.75, delay: 0.08, ease: [0.25, 0.1, 0.25, 1] }}
        className="flex flex-col items-center justify-center text-center w-full"
      >
        <span className="font-sans text-[10px] sm:text-[11px] tracking-[0.32em] uppercase text-[#8c6f3d] font-semibold block mb-1 drop-shadow-[0_1px_0.5px_rgba(255,255,255,0.85)]">
          THE NIKAH
        </span>
        <h2 className="font-serif text-[clamp(1.75rem,5.8vw,2.4rem)] text-[#231510] font-normal tracking-wide letterpress-text leading-tight">
          A Blessed Beginning
        </h2>
      </motion.div>

      {/* Decorative Gold Hairline Divider */}
      <motion.div
        initial={{ opacity: 0, scaleX: 0 }}
        animate={isRevealed ? { opacity: 1, scaleX: 1 } : { opacity: 0, scaleX: 0 }}
        transition={{ duration: 0.65, delay: 0.22, ease: [0.25, 0.1, 0.25, 1] }}
        className="my-1.5 origin-center flex justify-center w-full"
      >
        <DecorativeDivider variant="diamond" className="my-0" />
      </motion.div>

      {/* 2. Embedded Navigation Pills: NIKAH | LOCATION */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
        transition={{ duration: 0.65, delay: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
        className="flex items-center justify-center gap-3 my-1 no-scrollbar w-full"
      >
        {TABS.map((tab) => {
          const isCurrent = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`relative px-5 py-2 rounded-full text-[10px] sm:text-[11px] font-sans tracking-[0.2em] uppercase font-medium transition-all duration-300 active:scale-[0.98] ${
                isCurrent
                  ? "bg-[#2a1d17] text-[#faf8f5] border-[1.5px] border-[#b59560] shadow-[inset_0_1.5px_2.5px_rgba(0,0,0,0.35),0_1px_1.5px_rgba(255,255,255,0.9),0_0_12px_rgba(181,149,96,0.25)] scale-[1.02]"
                  : "bg-[#2a1d17]/[0.035] text-[#5c443b] hover:text-[#231510] hover:bg-[#2a1d17]/[0.065] border border-[#b59560]/45 shadow-[inset_0_1px_2px_rgba(42,29,23,0.12),0_1px_1px_rgba(255,255,255,0.85)]"
              }`}
            >
              {/* Inner deboss hairline for inactive pill */}
              {!isCurrent && (
                <span
                  aria-hidden="true"
                  className="absolute inset-[2.5px] rounded-full border border-[#b59560]/20 pointer-events-none"
                />
              )}
              <span className={isCurrent ? "drop-shadow-[0_1px_0.5px_rgba(0,0,0,0.5)]" : "paper-ink-text"}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </motion.div>

      {/* 3. Active Tab Content - Symmetrically centered card with balanced dimensions */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
        transition={{ duration: 0.75, delay: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
        className="relative w-full max-w-[340px] sm:max-w-[390px] mx-auto min-h-[205px] sm:min-h-[215px] rounded-2xl border border-[#b59560]/35 bg-[#2a1d17]/[0.025] shadow-[inset_0_1.5px_3px_rgba(42,29,23,0.1),inset_0_-1px_1.5px_rgba(255,255,255,0.75),0_1px_1.5px_rgba(255,255,255,0.85)] flex flex-col items-center justify-center text-center mt-2 px-5 py-6 sm:px-6 sm:py-7 overflow-hidden"
      >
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
                src="/assets/nikah.png"
                alt=""
                width={2000}
                height={2000}
                quality={90}
                className="paper-press-icon w-16 sm:w-20 h-auto mb-2.5"
              />
              <h3 className="font-serif text-[clamp(1.75rem,5.5vw,2.35rem)] text-[#231510] font-medium leading-tight letterpress-text">
                Nikah Ceremony
              </h3>
              <p className="font-serif italic text-[clamp(1.05rem,3.4vw,1.25rem)] text-[#4a352c] mt-1.5 paper-ink-text leading-snug">
                In the presence of family and loved ones
              </p>

              <div className="w-12 h-px bg-[#b59560]/35 mx-auto my-3.5" />

              <span className="font-sans uppercase tracking-[0.2em] text-[#36241c] font-medium text-xs sm:text-[13px] paper-ink-text drop-shadow-[0_1px_0.5px_rgba(255,255,255,0.8)]">
                {nikahEvent?.date || `${weddingDate.dayName}, ${weddingDate.month} ${weddingDate.day}, ${weddingDate.year}`}
              </span>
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
                src="/assets/location.png"
                alt=""
                width={2000}
                height={2000}
                quality={90}
                className="paper-press-icon w-16 sm:w-20 h-auto mb-2.5"
              />
              <h3 className="font-serif text-[clamp(1.6rem,5.2vw,2.15rem)] text-[#231510] font-medium leading-tight letterpress-text">
                {venue.name}
              </h3>
              <p className="font-sans text-xs sm:text-[13px] text-[#4e3a33] mt-1 tracking-wide paper-ink-text">
                {venue.address}
              </p>
              <p className="font-sans text-[11px] sm:text-xs text-[#755f56] tracking-wide paper-ink-text">
                {venue.cityState}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
