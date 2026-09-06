"use client";

import React from "react";
import { motion } from "motion/react";

interface FanoosLanternProps {
  /** Optional side override */
  side?: "left" | "right";
  /** Chain length in px */
  chainLength?: number;
  /** Width of the lantern body in px */
  width?: number;
  /** Height of the lantern body in px */
  height?: number;
  /** Custom sway delay for natural asynchronous movement */
  swayDelay?: number;
  /** Custom className */
  className?: string;
}

export function SingleLantern({
  side = "left",
  chainLength = 65,
  width = 44,
  height = 92,
  swayDelay = 0,
  className = "",
}: FanoosLanternProps) {
  const swayDuration = side === "left" ? 5.2 : 6.0;
  const swayAngle = side === "left" ? 1.4 : -1.4;

  return (
    <motion.div
      style={{
        transformOrigin: "top center",
      }}
      animate={{
        rotate: [-swayAngle, swayAngle, -swayAngle],
      }}
      transition={{
        duration: swayDuration,
        delay: swayDelay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className={`relative flex flex-col items-center pointer-events-none select-none z-30 ${className}`}
    >
      {/* Hanging Chain */}
      <svg
        width="6"
        height={chainLength}
        viewBox={`0 0 6 ${chainLength}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="opacity-85"
      >
        <line
          x1="3"
          y1="0"
          x2="3"
          y2={chainLength}
          stroke="#8c6f3d"
          strokeWidth="1.2"
          strokeDasharray="2 2.5"
        />
        {/* Decorative Brass Beads along the chain */}
        <circle cx="3" cy={chainLength * 0.35} r="1.6" fill="#b59560" stroke="#6e5124" strokeWidth="0.5" />
        <circle cx="3" cy={chainLength * 0.7} r="1.6" fill="#b59560" stroke="#6e5124" strokeWidth="0.5" />
      </svg>

      {/* Ambient Pulsing Warm Halo on the stationery - centered on flame */}
      <div
        style={{
          width: width * 2.2,
          height: width * 2.2,
          top: chainLength + height * 0.49 - (width * 2.2) / 2,
          left: `calc(50% - ${(width * 2.2) / 2}px)`,
        }}
        className="absolute rounded-full bg-[radial-gradient(circle,rgba(245,180,90,0.28)_0%,rgba(215,145,55,0.1)_45%,transparent_70%)] animate-[lantern-ambient-glow_3.6s_ease-in-out_infinite] pointer-events-none blur-xs"
      />

      {/* Ornate Islamic Lantern (Fanoos) Body */}
      <div
        style={{ width, height }}
        className="relative flex items-center justify-center -mt-0.5"
      >
        <svg
          viewBox="0 0 64 130"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-[0_4px_10px_rgba(40,25,18,0.22)]"
        >
          <defs>
            {/* Antique Metallic Brass Gradient */}
            <linearGradient id={`goldBrass-${side}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#d4af37" />
              <stop offset="35%" stopColor="#8c6f3d" />
              <stop offset="70%" stopColor="#b59560" />
              <stop offset="100%" stopColor="#543b15" />
            </linearGradient>

            {/* Glowing Amber Glass Interior */}
            <radialGradient id={`glassGlow-${side}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fff2cf" stopOpacity="0.95" />
              <stop offset="30%" stopColor="#ffd276" stopOpacity="0.8" />
              <stop offset="70%" stopColor="#f59e0b" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#b45309" stopOpacity="0.2" />
            </radialGradient>

            {/* Flame Glow */}
            <radialGradient id={`flameCore-${side}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="25%" stopColor="#fff4b8" />
              <stop offset="60%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#d97706" />
            </radialGradient>
          </defs>

          {/* Top Hanging Ring */}
          <circle cx="32" cy="7" r="5" stroke={`url(#goldBrass-${side})`} strokeWidth="2.2" fill="none" />
          <path d="M32 12 L32 16" stroke={`url(#goldBrass-${side})`} strokeWidth="2.5" strokeLinecap="round" />

          {/* Ornate Crescent Finial & Islamic Crown Cap */}
          <path
            d="M32 16 C25 21 21 27 18 34 L46 34 C43 27 39 21 32 16 Z"
            fill={`url(#goldBrass-${side})`}
            stroke="#543b15"
            strokeWidth="0.8"
          />

          {/* Decorative Dome Crest Pattern */}
          <circle cx="32" cy="24" r="2.2" fill="#ffd700" opacity="0.8" />
          <path d="M25 34 Q32 30 39 34" stroke="#ffd700" strokeWidth="0.8" fill="none" opacity="0.7" />

          {/* Cap Base Ring */}
          <rect x="16" y="34" width="32" height="4.5" rx="1.2" fill={`url(#goldBrass-${side})`} stroke="#452f10" strokeWidth="0.8" />

          {/* Translucent Glowing Glass Chamber */}
          <path
            d="M19 38.5 L15 84 L49 84 L45 38.5 Z"
            fill={`url(#glassGlow-${side})`}
            stroke="#6e5124"
            strokeWidth="0.5"
          />

          {/* Moroccan Arabesque Glass Lattice Filigree */}
          <g stroke="#8c6f3d" strokeWidth="0.9" opacity="0.65">
            {/* Vertical Ribs */}
            <line x1="26" y1="38.5" x2="23.5" y2="84" />
            <line x1="32" y1="38.5" x2="32" y2="84" strokeWidth="1.2" />
            <line x1="38" y1="38.5" x2="40.5" y2="84" />

            {/* Geometric Pointed Arches */}
            <path d="M19 55 Q26 49 32 55 Q38 49 45 55" fill="none" />
            <path d="M17 72 Q24 66 32 72 Q40 66 47 72" fill="none" />
          </g>

          {/* Living Diya / Candlelight Flame inside Glass */}
          <g className="animate-[lantern-flicker_2.4s_ease-in-out_infinite]" style={{ transformOrigin: "32px 64px" }}>
            {/* Candle Base */}
            <rect x="29" y="73" width="6" height="8" rx="0.8" fill="#faf5eb" stroke="#c4a568" strokeWidth="0.6" />

            {/* Diya Wick */}
            <line x1="32" y1="73" x2="32" y2="69.5" stroke="#3d2a1b" strokeWidth="0.8" strokeLinecap="round" />

            {/* Radiant Flame Aura */}
            <circle cx="32" cy="64" r="8" fill="rgba(255, 205, 95, 0.45)" className="blur-[1.5px]" />

            {/* Outer Flame Teardrop */}
            <path
              d="M32 55 C33.5 59 36 62.5 35 67 C34.2 70.5 29.8 70.5 29 67 C28 62.5 30.5 59 32 55 Z"
              fill={`url(#flameCore-${side})`}
            />

            {/* Inner White-Hot Flame Spark */}
            <ellipse cx="32" cy="65.5" rx="1.5" ry="3" fill="#ffffff" opacity="0.9" />
          </g>

          {/* Lantern Lower Basin & Ornamental Base */}
          <rect x="14" y="84" width="36" height="4.5" rx="1.2" fill={`url(#goldBrass-${side})`} stroke="#452f10" strokeWidth="0.8" />
          <path
            d="M17 88.5 L24 105 L40 105 L47 88.5 Z"
            fill={`url(#goldBrass-${side})`}
            stroke="#543b15"
            strokeWidth="0.8"
          />

          {/* Bottom Filigree Drop Pendant & Pearl */}
          <path d="M28 105 L32 113 L36 105 Z" fill={`url(#goldBrass-${side})`} />
          <circle cx="32" cy="118" r="3.2" fill="#ffd700" stroke="#785922" strokeWidth="0.8" />
          <circle cx="32" cy="124" r="1.4" fill="#cda851" />
        </svg>
      </div>
    </motion.div>
  );
}

/**
 * FanoosLanterns Component
 * Renders twin ornamental Moroccan/Islamic lanterns flanking the invitation.
 * Discreetly anchored at top-left and top-right margins with soft ambient candlelight flicker.
 */
export default function FanoosLanterns() {
  return (
    <div className="absolute inset-x-0 top-0 pointer-events-none z-30 flex justify-between px-1.5 sm:px-3 overflow-visible">
      {/* Left Lantern - raised chain, compact elegant scale */}
      <SingleLantern
        side="left"
        chainLength={12}
        width={26}
        height={56}
        swayDelay={0}
        className="opacity-90 sm:opacity-95 drop-shadow-[0_2px_6px_rgba(0,0,0,0.18)]"
      />

      {/* Right Lantern - raised chain, complementary scale */}
      <SingleLantern
        side="right"
        chainLength={18}
        width={26}
        height={56}
        swayDelay={1.2}
        className="opacity-90 sm:opacity-95 drop-shadow-[0_2px_6px_rgba(0,0,0,0.18)]"
      />
    </div>
  );
}
