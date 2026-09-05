import React from "react";

interface DecorativeDividerProps {
  className?: string;
  variant?: "simple" | "ornate" | "diamond";
}

export default function DecorativeDivider({
  className = "",
  variant = "ornate",
}: DecorativeDividerProps) {
  if (variant === "simple") {
    return (
      <div className={`flex items-center justify-center my-6 ${className}`}>
        <div className="w-16 h-px bg-gradient-to-r from-transparent via-[#b59560]/40 to-transparent" />
      </div>
    );
  }

  if (variant === "diamond") {
    return (
      <div className={`flex items-center justify-center gap-3 my-6 ${className}`}>
        <div className="w-12 h-px bg-gradient-to-r from-transparent to-[#b59560]/40" />
        <div className="w-1.5 h-1.5 rotate-45 border border-[#b59560]/60 bg-[#faf8f5]" />
        <div className="w-12 h-px bg-gradient-to-l from-transparent to-[#b59560]/40" />
      </div>
    );
  }

  return (
    <div className={`flex items-center justify-center gap-2 my-7 ${className}`}>
      <div className="w-10 h-px bg-gradient-to-r from-transparent to-[#b59560]/50" />
      <svg
        width="18"
        height="12"
        viewBox="0 0 24 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-[#b59560]/70"
      >
        <path
          d="M12 0C10.5 4 7 7 2 8C7 9 10.5 12 12 16C13.5 12 17 9 22 8C17 7 13.5 4 12 0Z"
          fill="currentColor"
          opacity="0.85"
        />
        <circle cx="12" cy="8" r="1.5" fill="#faf8f5" />
      </svg>
      <div className="w-10 h-px bg-gradient-to-l from-transparent to-[#b59560]/50" />
    </div>
  );
}
