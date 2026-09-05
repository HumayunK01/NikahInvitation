"use client";

import React, { useEffect, useState } from "react";
import { invitationConfig } from "@/lib/invitation-config";
import SectionReveal from "@/components/ui/SectionReveal";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isExpired: boolean;
}

export default function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    const targetDate = new Date(invitationConfig.weddingDate.iso).getTime();

    const calculateTime = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference <= 0) {
        setTimeLeft({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
          isExpired: true,
        });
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

  return (
    <section className="px-6 py-6 text-center">
      <SectionReveal>
        <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-[#8c6f3d] font-semibold block mb-1">
          Counting Down The Moments
        </span>
        <p className="font-serif italic text-sm text-[#755f56] mb-5">
          Until we begin our forever
        </p>

        {timeLeft?.isExpired ? (
          <div className="py-4 px-6 rounded-lg bg-[#faf8f5]/60 border border-[#b59560]/30 max-w-[280px] mx-auto">
            <p className="font-serif italic text-lg text-[#342621]">
              The celebration has begun!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-4 gap-2 max-w-[310px] mx-auto">
            {[
              { label: "Days", value: timeLeft ? timeLeft.days : "--" },
              { label: "Hours", value: timeLeft ? timeLeft.hours : "--" },
              { label: "Minutes", value: timeLeft ? timeLeft.minutes : "--" },
              { label: "Seconds", value: timeLeft ? timeLeft.seconds : "--" },
            ].map((item, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center justify-center py-3 px-1 rounded-lg bg-[#faf8f5]/60 border border-[#b59560]/25 backdrop-blur-xs shadow-xs"
              >
                <span className="font-serif text-2xl text-[#342621] font-light leading-none">
                  {typeof item.value === "number"
                    ? String(item.value).padStart(2, "0")
                    : item.value}
                </span>
                <span className="font-sans text-[8px] uppercase tracking-[0.2em] text-[#8c6f3d] mt-1.5 font-medium">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        )}
      </SectionReveal>
    </section>
  );
}
