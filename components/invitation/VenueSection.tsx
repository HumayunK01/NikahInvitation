import React from "react";
import { invitationConfig } from "@/lib/invitation-config";
import DecorativeDivider from "@/components/ui/DecorativeDivider";

export default function VenueSection() {
  const { venue } = invitationConfig;

  return (
    <div className="flex flex-col items-center justify-center w-full h-full text-center px-4">
      <div className="py-5 px-4 rounded-xl border border-[#b59560]/30 bg-[#faf8f5]/65 backdrop-blur-xs max-w-[300px] mx-auto shadow-xs w-full">
        <span className="font-sans text-[9px] tracking-[0.3em] uppercase text-[#8c6f3d] font-semibold block mb-1">
          Destination &amp; Setting
        </span>
        <h2 className="font-serif text-2xl text-[#342621] font-normal tracking-wide">
          The Venue
        </h2>

        <DecorativeDivider variant="diamond" className="my-3" />

        <div className="w-8 h-8 rounded-full bg-[#f5efe6] border border-[#b59560]/30 flex items-center justify-center mx-auto mb-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-[#8c6f3d]"
          >
            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
        </div>

        <h3 className="font-serif text-xl text-[#342621] font-medium mb-1">
          {venue.name}
        </h3>

        <p className="font-sans text-[11px] text-[#4e3a33] tracking-wide mt-1">
          {venue.address}
        </p>
        <p className="font-sans text-[11px] text-[#755f56] tracking-wide">
          {venue.cityState}
        </p>

        <div className="w-6 h-px bg-[#b59560]/30 mx-auto my-3" />

        <p className="font-serif italic text-[11px] leading-relaxed text-[#755f56] mb-4">
          Complimentary guest valet provided upon arrival at the estate gates.
        </p>

        <a
          href={venue.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 w-full py-2.5 px-4 rounded-lg text-[11px] font-sans tracking-[0.16em] uppercase text-[#faf8f5] bg-[#342621] hover:bg-[#26201e] border border-[#8c6f3d]/50 transition-all duration-300 shadow-xs active:scale-[0.98]"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polygon points="3 11 22 2 13 21 11 13 3 11" />
          </svg>
          View on Google Maps
        </a>
      </div>
    </div>
  );
}
