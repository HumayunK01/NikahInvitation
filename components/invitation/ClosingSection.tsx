"use client";

import React, { useState, useEffect } from "react";
import DecorativeDivider from "@/components/ui/DecorativeDivider";
import { invitationConfig } from "@/lib/invitation-config";
import { useLanguage } from "@/lib/language-context";
import { translations } from "@/lib/translations";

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

export default function ClosingSection({
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  isActive = true,
}: ClosingSectionProps) {
  const { language } = useLanguage();
  const isUrdu = language === "ur";
  const t = translations[language].closing;

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft);
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const countdownItems = [
    { label: t.countdown.days, value: timeLeft.days },
    { label: t.countdown.hours, value: timeLeft.hours },
    { label: t.countdown.minutes, value: timeLeft.minutes },
    { label: t.countdown.seconds, value: timeLeft.seconds },
  ];

  return (
    <div
      dir={isUrdu ? "rtl" : "ltr"}
      className="flex flex-col items-center justify-center w-full text-center px-4 select-none"
    >
      <div className="flex flex-col items-center justify-center w-full max-w-[360px] sm:max-w-[420px] mx-auto">
        {/* Header - Styled consistently with other sections */}
        <div className="flex flex-col items-center justify-center text-center w-full">
          <span
            className={`${
              isUrdu ? "font-urdu text-[11.5px] sm:text-[12.5px] leading-tight" : "font-sans text-[10px] sm:text-[11px] tracking-[0.32em] uppercase font-semibold"
            } text-[#8c6f3d] block mb-1 drop-shadow-[0_1px_0.5px_rgba(255,255,255,0.85)]`}
          >
            {t.eyebrow}
          </span>
          <h2
            className={`${
              isUrdu ? "font-urdu text-[clamp(1.55rem,5vw,2.1rem)] leading-[2.2]" : "font-serif text-[clamp(1.75rem,5.8vw,2.4rem)] font-normal tracking-wide leading-tight"
            } text-[#231510] letterpress-text`}
          >
            {t.title}
          </h2>
          <DecorativeDivider variant="diamond" className="my-2.5 origin-center" />
        </div>

        {/* 4 Countdown Containers with Signature Debossed Stationery Styling */}
        <div className="w-full flex justify-center mt-3">
          <div
            dir={isUrdu ? "rtl" : "ltr"}
            className="grid grid-cols-4 gap-2 sm:gap-3 w-full max-w-[325px] sm:max-w-[370px]"
          >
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
                <span
                  className={`${
                    isUrdu ? "font-urdu text-[10px] sm:text-[11px] leading-tight tracking-normal font-medium" : "font-sans text-[8px] sm:text-[9px] tracking-[0.22em] uppercase font-semibold"
                  } text-[#8c6f3d] mt-1.5 drop-shadow-[0_0.5px_0.5px_rgba(255,255,255,0.8)]`}
                >
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer: With Best Compliments From */}
        <div className="mt-12 sm:mt-16 flex flex-col items-center justify-center text-center w-full max-w-[325px] sm:max-w-[370px]">
          <span
            className={`${
              isUrdu ? "font-urdu text-[11.5px] sm:text-[12.5px] leading-tight" : "font-sans text-[9px] sm:text-[9.5px] tracking-[0.28em] uppercase font-semibold"
            } text-[#8c6f3d] block mb-1 drop-shadow-[0_0.5px_0.5px_rgba(255,255,255,0.8)]`}
          >
            {t.complimentsEyebrow}
          </span>

          <p
            className={`${
              isUrdu ? "font-urdu text-[11.5px] sm:text-[12.5px] leading-[2.4] text-[#6b625d] font-normal" : "font-serif italic text-sm sm:text-base font-medium tracking-wide leading-snug text-[#231510]"
            } paper-ink-text`}
          >
            {isUrdu ? t.complimentsFrom : (invitationConfig.closing.complimentsFrom || "Near & Dear Ones, Relatives & Friends")}
          </p>
        </div>
      </div>
    </div>
  );
}
