import React from "react";
import { invitationConfig } from "@/lib/invitation-config";
import DecorativeDivider from "@/components/ui/DecorativeDivider";

export default function ClosingSection() {
  const { couple, closing, weddingDate } = invitationConfig;

  return (
    <div className="flex flex-col items-center justify-center w-full h-full text-center px-4">
      <div className="py-6 px-4 rounded-xl border border-[#b59560]/30 bg-[#faf8f5]/65 backdrop-blur-xs max-w-[300px] mx-auto shadow-xs w-full">
        <p className="font-serif italic text-sm text-[#755f56] mb-1">
          {closing.farewell}
        </p>

        <h3
          className="font-orange-avenue text-2xl sm:text-3xl text-[#342621] font-normal tracking-wide whitespace-nowrap"
          style={{ fontFamily: "'OrangeAvenue', 'OrangeAvenueRegular', var(--font-serif), serif" }}
        >
          {couple.bride} &amp; {couple.groom}
        </h3>

        <DecorativeDivider variant="diamond" className="my-4" />

        <p className="font-sans text-[9px] tracking-[0.2em] uppercase text-[#8c6f3d] font-normal max-w-[240px] mx-auto leading-relaxed">
          {closing.gratitude}
        </p>

        {/* Monogram Seal watermark */}
        <div className="mt-6 flex flex-col items-center opacity-70">
          <div className="w-8 h-8 rounded-full border border-[#b59560]/50 flex items-center justify-center">
            <span className="font-serif italic text-[11px] text-[#8c6f3d]">
              {couple.monogram}
            </span>
          </div>
          <span className="font-sans text-[7px] tracking-[0.3em] uppercase text-[#755f56] mt-1.5">
            {weddingDate.month} {weddingDate.year}
          </span>
        </div>
      </div>
    </div>
  );
}
