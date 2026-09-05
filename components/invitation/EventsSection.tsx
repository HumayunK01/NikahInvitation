"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { invitationConfig } from "@/lib/invitation-config";
import DecorativeDivider from "@/components/ui/DecorativeDivider";

export default function EventsSection() {
  const enabledEvents = invitationConfig.events.filter((event) => event.enabled);
  const [activeIndex, setActiveIndex] = useState(0);

  const currentEvent = enabledEvents[activeIndex] || enabledEvents[0];

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % enabledEvents.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + enabledEvents.length) % enabledEvents.length);
  };

  return (
    <div className="flex flex-col items-center justify-center w-full h-full text-center px-4">
      <span className="font-sans text-[9px] tracking-[0.28em] uppercase text-[#8c6f3d] font-semibold block mb-1">
        Wedding Itinerary
      </span>
      <h2 className="font-serif text-2xl sm:text-3xl text-[#342621] font-normal tracking-wide">
        Celebration of Events
      </h2>
      <DecorativeDivider variant="diamond" className="my-2" />

      {/* Event Selection Pills */}
      <div className="flex items-center justify-center gap-1 my-2 max-w-full overflow-x-auto py-1">
        {enabledEvents.map((evt, idx) => (
          <button
            key={evt.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className={`px-2.5 py-1 rounded-full text-[9px] font-sans tracking-[0.1em] uppercase transition-all duration-300 ${
              activeIndex === idx
                ? "bg-[#342621] text-[#faf8f5] shadow-xs"
                : "bg-[#faf8f5]/60 text-[#755f56] hover:bg-[#faf8f5]"
            }`}
          >
            {evt.title.split(" ")[0]}
          </button>
        ))}
      </div>

      {/* Active Event Card */}
      <div className="relative w-full max-w-[300px] mx-auto min-h-[220px] flex flex-col justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentEvent.id}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="p-4 rounded-xl border border-[#b59560]/30 bg-[#faf8f5]/70 backdrop-blur-xs shadow-xs"
          >
            <h3 className="font-serif text-xl text-[#342621] font-medium leading-tight">
              {currentEvent.title}
            </h3>
            {currentEvent.subtitle && (
              <p className="font-serif italic text-[11px] text-[#8c6f3d] mt-0.5">
                {currentEvent.subtitle}
              </p>
            )}

            <div className="w-8 h-px bg-[#b59560]/30 mx-auto my-2" />

            <div className="flex flex-col gap-0.5 text-[11px]">
              <span className="font-sans uppercase tracking-[0.12em] text-[#4e3a33] font-medium">
                {currentEvent.date}
              </span>
              <span className="font-serif italic text-[#755f56]">
                {currentEvent.time}
              </span>
            </div>

            <div className="my-2">
              <p className="font-serif text-xs font-semibold text-[#342621]">
                {currentEvent.venue}
              </p>
              <p className="font-sans text-[10px] text-[#755f56]">
                {currentEvent.address}
              </p>
            </div>

            {currentEvent.attire && (
              <span className="inline-block font-sans text-[8px] uppercase tracking-[0.16em] text-[#8c6f3d] bg-[#f5efe6] px-2.5 py-0.5 rounded-full border border-[#b59560]/20 my-1">
                Attire: {currentEvent.attire}
              </span>
            )}

            <div className="mt-2 pt-2 border-t border-[#b59560]/20">
              <a
                href={currentEvent.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[10px] font-sans uppercase tracking-[0.16em] text-[#8c6f3d] hover:text-[#342621] transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="11"
                  height="11"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-[#b59560]"
                >
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                View Location
              </a>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Previous / Next Event navigation arrows */}
        <div className="flex items-center justify-between mt-2 px-1">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous event"
            className="p-1 rounded-full text-[#8c6f3d] hover:bg-[#faf8f5]/60 transition-colors text-[11px] flex items-center gap-1 font-sans"
          >
            ← Prev
          </button>
          <span className="font-sans text-[9px] text-[#755f56]">
            {activeIndex + 1} of {enabledEvents.length}
          </span>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next event"
            className="p-1 rounded-full text-[#8c6f3d] hover:bg-[#faf8f5]/60 transition-colors text-[11px] flex items-center gap-1 font-sans"
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  );
}
