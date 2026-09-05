"use client";

import React, { useEffect, useState } from "react";
import { invitationConfig } from "@/lib/invitation-config";
import DecorativeDivider from "@/components/ui/DecorativeDivider";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isExpired: boolean;
}

export default function DateSection() {
  const { weddingDate } = invitationConfig;
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    const targetDate = new Date(invitationConfig.weddingDate.iso).getTime();

    const calculateTime = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, isExpired: true });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds, isExpired: false });
    };

    calculateTime();
    const timer = setInterval(calculateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  // Google Calendar "Add to Calendar" link
  const startTime = "20261212T170000Z";
  const endTime = "20261212T230000Z";
  const calendarTitle = encodeURIComponent(
    `Wedding of ${invitationConfig.couple.bride} & ${invitationConfig.couple.groom}`
  );
  const calendarLocation = encodeURIComponent(
    `${invitationConfig.venue.name}, ${invitationConfig.venue.address}, ${invitationConfig.venue.cityState}`
  );
  const calendarDetails = encodeURIComponent(
    `We celebrate the marriage of ${invitationConfig.couple.bride} and ${invitationConfig.couple.groom}.`
  );
  const gcalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${calendarTitle}&dates=${startTime}/${endTime}&details=${calendarDetails}&location=${calendarLocation}`;

  return (
    <div className="flex flex-col items-center justify-center w-full h-full text-center px-4">
      <div className="relative py-5 px-4 rounded-xl border border-[#b59560]/30 bg-[#faf8f5]/65 backdrop-blur-xs shadow-xs w-full max-w-[300px] mx-auto">
        <span className="font-sans text-[9px] tracking-[0.3em] uppercase text-[#8c6f3d] font-semibold block mb-1">
          Save The Date
        </span>

        {/* Date Numerals */}
        <div className="my-2 flex flex-col items-center justify-center">
          <span className="font-serif text-5xl leading-none text-[#342621] font-light tracking-tight">
            {weddingDate.day}
          </span>
          <span className="font-serif text-lg tracking-[0.22em] text-[#342621] uppercase mt-1 font-normal">
            {weddingDate.month}
          </span>
          <span className="font-sans text-[10px] tracking-[0.25em] text-[#8c6f3d] mt-0.5 font-light">
            {weddingDate.year}
          </span>
        </div>

        <div className="flex items-center justify-center gap-2 text-[11px] font-serif italic text-[#755f56] my-1">
          <span>{weddingDate.dayName}</span>
          <span>•</span>
          <span>{weddingDate.displayTime}</span>
        </div>

        <DecorativeDivider variant="diamond" className="my-2.5" />

        {/* Live Countdown */}
        <div className="my-2">
          <span className="font-sans text-[8px] uppercase tracking-[0.22em] text-[#8c6f3d] block mb-1.5 font-medium">
            Counting Down The Moments
          </span>

          <div className="grid grid-cols-4 gap-1.5">
            {[
              { label: "Days", value: timeLeft ? timeLeft.days : "--" },
              { label: "Hours", value: timeLeft ? timeLeft.hours : "--" },
              { label: "Mins", value: timeLeft ? timeLeft.minutes : "--" },
              { label: "Secs", value: timeLeft ? timeLeft.seconds : "--" },
            ].map((item, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center justify-center py-2 px-0.5 rounded-lg bg-[#faf8f5]/80 border border-[#b59560]/20 shadow-2xs"
              >
                <span className="font-serif text-lg text-[#342621] font-light leading-none">
                  {typeof item.value === "number"
                    ? String(item.value).padStart(2, "0")
                    : item.value}
                </span>
                <span className="font-sans text-[7px] uppercase tracking-[0.16em] text-[#8c6f3d] mt-1 font-medium">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-3 pt-2.5 border-t border-[#b59560]/20">
          <a
            href={gcalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[10px] font-sans tracking-[0.12em] uppercase text-[#4e3a33] hover:text-[#26201e] border border-[#b59560]/40 hover:border-[#b59560]/80 bg-[#ffffff]/70 hover:bg-[#ffffff] transition-all duration-300 shadow-xs"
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
              <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
              <line x1="16" x2="16" y1="2" y2="6" />
              <line x1="8" x2="8" y1="2" y2="6" />
              <line x1="3" x2="21" y1="10" y2="10" />
            </svg>
            Add to Calendar
          </a>
        </div>
      </div>
    </div>
  );
}
