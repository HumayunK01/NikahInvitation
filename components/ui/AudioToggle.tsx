"use client";

import React, { useState } from "react";
import { haptics } from "@/lib/haptics";

interface AudioToggleProps {
  onToggle?: (muted: boolean) => void;
  isMuted?: boolean;
}

export default function AudioToggle({ onToggle, isMuted: externalMuted }: AudioToggleProps) {
  const [internalMuted, setInternalMuted] = useState(true);
  const isMuted = externalMuted !== undefined ? externalMuted : internalMuted;

  const handleToggle = () => {
    haptics.toggle();
    const nextState = !isMuted;
    setInternalMuted(nextState);
    onToggle?.(nextState);
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={isMuted ? "Unmute audio" : "Mute audio"}
      style={{ top: "max(14px, env(safe-area-inset-top, 14px))" }}
      className="fixed right-3 sm:right-4 z-[100] p-2.5 rounded-full bg-[#2a2422]/70 hover:bg-[#2a2422]/85 backdrop-blur-md border border-[#b59560]/40 text-[#eaddcf] transition-all duration-300 focus:outline-none focus:ring-1 focus:ring-[#b59560]/50 shadow-md active:scale-95"
    >
      {isMuted ? (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
          <line x1="22" y1="9" x2="16" y2="15" />
          <line x1="16" y1="9" x2="22" y2="15" />
        </svg>
      ) : (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-[#dfca9b]"
        >
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
          <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
          <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
        </svg>
      )}
    </button>
  );
}
