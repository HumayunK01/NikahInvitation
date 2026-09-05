"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import DecorativeDivider from "@/components/ui/DecorativeDivider";
import { invitationConfig } from "@/lib/invitation-config";

interface ClosingSectionProps {
  isActive?: boolean;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isComplete: boolean;
}

// 09 November 2026 at 5:00 PM IST (local time +05:30)
const TARGET_TIMESTAMP = new Date("2026-11-09T17:00:00+05:30").getTime();

function calculateTimeLeft(): TimeLeft {
  const difference = TARGET_TIMESTAMP - Date.now();
  if (difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isComplete: true };
  }
  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / 1000 / 60) % 60),
    seconds: Math.floor((difference / 1000) % 60),
    isComplete: false,
  };
}

export default function ClosingSection({ isActive = true }: ClosingSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });
  const [hasTriggered, setHasTriggered] = useState(false);

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft);
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    if (isActive || isInView) {
      setHasTriggered(true);
    }
  }, [isActive, isInView]);

  useEffect(() => {
    setHasMounted(true);
    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const isRevealed = Boolean(shouldReduceMotion || hasTriggered || isActive || isInView);

  const countdownItems = [
    { label: "DAYS", value: timeLeft.days },
    { label: "HOURS", value: timeLeft.hours },
    { label: "MINS", value: timeLeft.minutes },
    { label: "SECS", value: timeLeft.seconds },
  ];

  return (
    <div
      ref={sectionRef}
      className="flex flex-col items-center justify-center w-full text-center px-4 select-none"
    >
      <div className="flex flex-col items-center justify-center w-full max-w-[360px] sm:max-w-[420px] mx-auto">
        {/* Header - Styled consistently with other sections */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.75, delay: 0.08, ease: [0.25, 0.1, 0.25, 1] }}
          className="flex flex-col items-center justify-center text-center w-full"
        >
          <span className="font-sans text-[10px] sm:text-[11px] tracking-[0.32em] uppercase text-[#8c6f3d] font-semibold block mb-1 drop-shadow-[0_1px_0.5px_rgba(255,255,255,0.85)]">
            COUNTING THE MOMENTS
          </span>
          <h2 className="font-serif text-[clamp(1.75rem,5.8vw,2.4rem)] text-[#231510] font-normal tracking-wide letterpress-text leading-tight">
            Until the Blessed Day
          </h2>
          <DecorativeDivider variant="diamond" className="my-2.5 origin-center" />
        </motion.div>

        {/* 4 Countdown Containers with Signature Debossed Stationery Styling */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={isRevealed ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
          transition={{ duration: 0.75, delay: 0.18, ease: [0.25, 0.1, 0.25, 1] }}
          className="w-full flex justify-center mt-3"
        >
          <div className="grid grid-cols-4 gap-2 sm:gap-3 w-full max-w-[325px] sm:max-w-[370px]">
            {countdownItems.map((item) => (
              <div
                key={item.label}
                className="relative flex flex-col items-center justify-center py-3.5 sm:py-4 px-1 rounded-2xl border border-[#b59560]/35 bg-[#2a1d17]/[0.025] shadow-[inset_0_1.5px_3px_rgba(42,29,23,0.1),inset_0_-1px_1.5px_rgba(255,255,255,0.75),0_1px_1.5px_rgba(255,255,255,0.85)] overflow-hidden"
              >
                {/* Inner concentric deboss hairline frame */}
                <span
                  aria-hidden="true"
                  className="absolute inset-[3.5px] rounded-[12px] border border-[#b59560]/20 pointer-events-none"
                />

                <span
                  className="font-sans text-[22px] sm:text-[26px] text-[#231510] font-medium leading-none tracking-normal tabular-nums drop-shadow-[0_1px_0.5px_rgba(255,255,255,0.85)]"
                  style={{ fontFamily: "var(--font-sans), 'Montserrat', sans-serif" }}
                >
                  {hasMounted ? String(item.value).padStart(2, "0") : "00"}
                </span>
                <span className="font-sans text-[8px] sm:text-[9px] tracking-[0.22em] uppercase text-[#8c6f3d] font-semibold mt-1.5 drop-shadow-[0_0.5px_0.5px_rgba(255,255,255,0.8)]">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Footer: With Best Compliments From */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.75, delay: 0.28, ease: [0.25, 0.1, 0.25, 1] }}
          className="mt-12 sm:mt-16 flex flex-col items-center justify-center text-center w-full max-w-[325px] sm:max-w-[370px]"
        >

          <span className="font-sans text-[9px] sm:text-[9.5px] tracking-[0.28em] uppercase text-[#8c6f3d] font-semibold block mb-1 drop-shadow-[0_0.5px_0.5px_rgba(255,255,255,0.8)]">
            WITH BEST COMPLIMENTS FROM
          </span>

          <p className="font-serif italic text-sm sm:text-base text-[#231510] font-medium tracking-wide paper-ink-text leading-snug">
            {invitationConfig.closing.complimentsFrom || "Near & Dear Ones, Relatives & Friends"}
          </p>
        </motion.div>
      </div>
    </div>
  );
}
