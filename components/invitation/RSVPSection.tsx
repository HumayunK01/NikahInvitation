import React from "react";
import { invitationConfig } from "@/lib/invitation-config";
import DecorativeDivider from "@/components/ui/DecorativeDivider";

export default function RSVPSection() {
  const { rsvp } = invitationConfig;

  if (!rsvp.enabled) return null;

  return (
    <div className="flex flex-col items-center justify-center w-full h-full text-center px-4">
      <div className="py-5 px-4 rounded-xl border border-[#b59560]/30 bg-[#faf8f5]/65 backdrop-blur-xs max-w-[300px] mx-auto shadow-xs w-full">
        <span className="font-sans text-[9px] tracking-[0.3em] uppercase text-[#8c6f3d] font-semibold block mb-1">
          Your Response
        </span>
        <h2 className="font-serif text-2xl text-[#342621] font-normal tracking-wide">
          Kindly Respond
        </h2>

        <DecorativeDivider variant="diamond" className="my-3" />

        <p className="font-serif italic text-xs text-[#4e3a33] mb-1.5">
          The favour of a reply is requested by
        </p>

        <p className="font-sans text-[11px] tracking-[0.2em] uppercase text-[#8c6f3d] font-semibold mb-4">
          {rsvp.deadline}
        </p>

        <a
          href={rsvp.rsvpUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 w-full py-3 px-5 rounded-lg text-[11px] font-sans tracking-[0.18em] uppercase text-[#faf8f5] bg-[#342621] hover:bg-[#26201e] border border-[#8c6f3d]/60 transition-all duration-300 shadow-sm active:scale-[0.98]"
        >
          Confirm Attendance
        </a>

        {(rsvp.contactPhone || rsvp.contactEmail) && (
          <div className="mt-4 pt-3 border-t border-[#b59560]/20 text-[9px] font-sans text-[#755f56] space-y-0.5">
            <p className="tracking-wide">For questions or dietary requests:</p>
            {rsvp.contactEmail && (
              <a
                href={`mailto:${rsvp.contactEmail}`}
                className="block text-[#8c6f3d] hover:underline"
              >
                {rsvp.contactEmail}
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
