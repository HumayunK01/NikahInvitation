import React from "react";
import { invitationConfig } from "@/lib/invitation-config";
import DecorativeDivider from "@/components/ui/DecorativeDivider";

export default function CoupleSection() {
  const { couple } = invitationConfig;

  return (
    <div className="flex flex-col items-center justify-center w-full h-full text-center px-4">
      <div className="py-5 px-4 rounded-xl border border-[#b59560]/30 bg-[#faf8f5]/65 backdrop-blur-xs shadow-xs w-full max-w-[300px] mx-auto">
        <span className="font-sans text-[9px] tracking-[0.3em] uppercase text-[#8c6f3d] font-semibold block mb-1">
          The Couple
        </span>
        <h2 className="font-serif text-2xl text-[#342621] font-normal tracking-wide">
          Two Souls, One Heart
        </h2>

        <DecorativeDivider variant="diamond" className="my-3" />

        {/* Bride */}
        <div className="my-1.5">
          <span
            className="font-orange-avenue text-2xl sm:text-3xl text-[#261914] font-normal block leading-tight whitespace-nowrap"
            style={{ fontFamily: "'OrangeAvenue', 'OrangeAvenueRegular', var(--font-serif), serif" }}
          >
            {couple.bride}
          </span>
          {couple.brideParents && (
            <span className="font-serif italic text-sm sm:text-base font-medium text-[#4a362f] block mt-1">
              {couple.brideParents}
            </span>
          )}
        </div>

        <div className="my-1 font-serif italic text-base text-[#b59560] font-light">
          joined in union with
        </div>

        {/* Groom */}
        <div className="my-1.5">
          <span
            className="font-orange-avenue text-2xl sm:text-3xl text-[#261914] font-normal block leading-tight whitespace-nowrap"
            style={{ fontFamily: "'OrangeAvenue', 'OrangeAvenueRegular', var(--font-serif), serif" }}
          >
            {couple.groom}
          </span>
          {couple.groomParents && (
            <span className="font-serif italic text-sm sm:text-base font-medium text-[#4a362f] block mt-1">
              {couple.groomParents}
            </span>
          )}
        </div>

        {couple.shortStory && (
          <p className="mt-3 pt-3 border-t border-[#b59560]/20 font-serif italic text-xs leading-relaxed text-[#4e3a33] px-1">
            &ldquo;{couple.shortStory}&rdquo;
          </p>
        )}
      </div>
    </div>
  );
}
