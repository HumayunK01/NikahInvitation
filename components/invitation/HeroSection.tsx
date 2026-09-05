"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { invitationConfig } from "@/lib/invitation-config";
import { useLanguage } from "@/lib/language-context";
import { translations } from "@/lib/translations";

interface HeroSectionProps {
  isOutro?: boolean;
  isVisible?: boolean;
}

interface WritingTextProps {
  text: string;
  startDelay: number;
  charSpeed?: number;
  className?: string;
  reducedMotion?: boolean;
  nowrap?: boolean;
}

/**
 * Animated calligraphy inker:
 * Each letter inks into the cotton stationery in sequence with wet-ink absorption blur.
 * Words are wrapped in whitespace-nowrap spans to prevent awkward mid-word line-breaks.
 */
function WritingText({
  text,
  startDelay,
  charSpeed = 0.05,
  className = "",
  reducedMotion = false,
  nowrap = false,
}: WritingTextProps) {
  if (reducedMotion) {
    return (
      <span
        className={`${
          nowrap ? "whitespace-nowrap inline-flex justify-center" : "inline-block"
        } ${className}`}
      >
        {text}
      </span>
    );
  }

  const words = text.split(" ");
  let runningCharCount = 0;

  return (
    <span
      className={`relative ${
        nowrap
          ? "whitespace-nowrap inline-flex justify-center items-center text-center"
          : "inline-block"
      } ${className}`}
    >
      {words.map((word, wordIndex) => {
        const wordStartChar = runningCharCount;
        runningCharCount += word.length + 1; // +1 for space

        return (
          <span key={wordIndex} className="inline-flex items-center whitespace-nowrap">
            {Array.from(word).map((char, charIndex) => {
              const globalIndex = wordStartChar + charIndex;
              return (
                <motion.span
                  key={charIndex}
                  initial={{
                    opacity: 0,
                    y: 4,
                    scale: 0.88,
                    filter: "blur(3px)",
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    filter: "blur(0px)",
                  }}
                  transition={{
                    delay: startDelay + globalIndex * charSpeed,
                    duration: 0.22,
                    ease: [0.25, 0.1, 0.25, 1],
                  }}
                  style={{ display: "inline-block" }}
                >
                  {char}
                </motion.span>
              );
            })}
            {wordIndex < words.length - 1 && (
              <span className="inline-block">&nbsp;</span>
            )}
          </span>
        );
      })}
    </span>
  );
}

/**
 * Urdu Nastaliq inker:
 * Each word fades & sharpens into the paper sequentially without splitting characters,
 * ensuring complete Arabic/Urdu ligatures and Nastaliq connections are preserved.
 */
function WritingUrduText({
  text,
  startDelay,
  className = "",
  reducedMotion = false,
}: {
  text: string;
  startDelay: number;
  className?: string;
  reducedMotion?: boolean;
}) {
  if (reducedMotion) {
    return (
      <span dir="rtl" className={`inline-block text-center ${className}`}>
        {text}
      </span>
    );
  }
  const words = text.split(" ");
  return (
    <span
      dir="rtl"
      className={`inline-flex items-center justify-center gap-1.5 ${className}`}
    >
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 3, filter: "blur(3px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{
            delay: startDelay + i * 0.16,
            duration: 0.5,
            ease: "easeOut",
          }}
          className="inline-block"
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}

export default function HeroSection({
  isOutro = false,
  isVisible = true,
}: HeroSectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const { language } = useLanguage();
  const isUrdu = language === "ur";
  const { couple } = invitationConfig;
  const t = translations[language].hero;

  const brideName = isUrdu ? t.bride : couple.bride;
  const brideParents = isUrdu ? t.brideParents : (couple.brideParents || "");
  const groomName = isUrdu ? t.groom : couple.groom;
  const groomParents = isUrdu ? t.groomParents : (couple.groomParents || "");

  // Timeline starts immediately as the first frame of the first page background appears
  const BASE_DELAY = isVisible ? 0.08 : 9999;
  const BRIDE_NAME_START = BASE_DELAY + 0.02;
  const BRIDE_PARENT_START = BASE_DELAY + 0.68;
  const AMPERSAND_START = BASE_DELAY + 1.40;
  const GROOM_NAME_START = BASE_DELAY + 2.05;
  const GROOM_PARENT_START = BASE_DELAY + 2.80;

  return (
    <motion.header
      dir={isUrdu ? "rtl" : "ltr"}
      initial={{ opacity: 1 }}
      animate={
        isOutro
          ? { opacity: 0, y: -16, scale: 0.96 }
          : { opacity: 1, y: 0, scale: 1 }
      }
      transition={{
        duration: isOutro ? 0.65 : 0.4,
        ease: "easeInOut",
      }}
      className="hero-ink flex flex-col items-center justify-center w-full text-center px-4 sm:px-6 select-none"
    >
      {/* Bride Name - Calligraphy Writing Animation (Perfectly centered on all devices) */}
      <h1
        className={`${
          isUrdu
            ? "font-urdu text-[clamp(1.5rem,4.8vw,2.15rem)] leading-[2.2] text-[#140b07] font-normal"
            : "font-orange-avenue text-[clamp(1.45rem,4.8vw,2.35rem)] sm:text-[2.5rem] md:text-[2.85rem] leading-tight font-normal text-[#1e130f] tracking-normal drop-shadow-xs"
        } whitespace-nowrap w-full text-center flex justify-center items-center mx-auto`}
        style={!isUrdu ? { fontFamily: "var(--font-orange-avenue), 'OrangeAvenue', var(--font-serif), serif" } : undefined}
      >
        {isUrdu ? (
          <WritingUrduText
            text={brideName}
            startDelay={BRIDE_NAME_START}
            reducedMotion={Boolean(shouldReduceMotion)}
          />
        ) : (
          <WritingText
            text={brideName}
            startDelay={BRIDE_NAME_START}
            charSpeed={0.055}
            reducedMotion={Boolean(shouldReduceMotion)}
            nowrap
          />
        )}
      </h1>

      {/* Bride Parentage - Handwritten Italic Flow */}
      <p
        className={`${
          isUrdu
            ? "font-urdu text-[clamp(0.74rem,2.3vw,0.88rem)] text-[#6b625d] mt-1 leading-[2.2]"
            : "font-serif italic text-[clamp(1.08rem,3.5vw,1.32rem)] sm:text-[1.12rem] font-medium text-[#3b2b25] mt-1.5 sm:mt-2 tracking-wide drop-shadow-2xs leading-snug"
        } max-w-full`}
      >
        {isUrdu ? (
          <WritingUrduText
            text={brideParents}
            startDelay={BRIDE_PARENT_START}
            reducedMotion={Boolean(shouldReduceMotion)}
          />
        ) : (
          <WritingText
            text={brideParents}
            startDelay={BRIDE_PARENT_START}
            charSpeed={0.026}
            reducedMotion={Boolean(shouldReduceMotion)}
          />
        )}
      </p>

      {/* Decorated Ampersand with Animated Drawing Gold Flourishes */}
      <div className="my-3 sm:my-4 flex items-center justify-center gap-2 w-full max-w-[240px] sm:max-w-[280px]">
        {/* Left Decorative Gold Wing */}
        <div className="flex items-center flex-1 justify-end">
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{
              delay: AMPERSAND_START,
              duration: 0.5,
              ease: "easeOut",
            }}
            style={{ originX: 1 }}
            className="h-[1px] w-full max-w-[42px] sm:max-w-[50px] bg-gradient-to-r from-transparent to-[#b59560]/70"
          />
          <svg
            width="24"
            height="10"
            viewBox="0 0 28 12"
            fill="none"
            className="text-[#b59560] ml-1 shrink-0 sm:w-[28px] sm:h-[12px]"
          >
            <motion.path
              d="M1 6c4-0.8 8-3.5 13-3.5 4 0 7 1.8 5 4.5s-5.5 1.5-9 0"
              stroke="currentColor"
              strokeWidth="0.85"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{
                delay: AMPERSAND_START,
                duration: 0.6,
                ease: "easeInOut",
              }}
            />
            <motion.circle
              cx="18"
              cy="4"
              r="1.2"
              fill="currentColor"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: AMPERSAND_START + 0.45, duration: 0.2 }}
            />
            <motion.circle
              cx="25"
              cy="6"
              r="0.7"
              fill="currentColor"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: AMPERSAND_START + 0.6, duration: 0.2 }}
            />
          </svg>
        </div>

        {/* Ampersand Inking In */}
        <WritingText
          text="&"
          startDelay={AMPERSAND_START + 0.2}
          charSpeed={0.06}
          className="text-[#b59560] font-serif italic text-2xl sm:text-3xl font-light px-2 select-none leading-none"
          reducedMotion={Boolean(shouldReduceMotion)}
        />

        {/* Right Decorative Gold Wing (Mirrored Drawing) */}
        <div className="flex items-center flex-1 justify-start">
          <svg
            width="24"
            height="10"
            viewBox="0 0 28 12"
            fill="none"
            className="text-[#b59560] mr-1 shrink-0 -scale-x-100 sm:w-[28px] sm:h-[12px]"
          >
            <motion.path
              d="M1 6c4-0.8 8-3.5 13-3.5 4 0 7 1.8 5 4.5s-5.5 1.5-9 0"
              stroke="currentColor"
              strokeWidth="0.85"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{
                delay: AMPERSAND_START,
                duration: 0.6,
                ease: "easeInOut",
              }}
            />
            <motion.circle
              cx="18"
              cy="4"
              r="1.2"
              fill="currentColor"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: AMPERSAND_START + 0.45, duration: 0.2 }}
            />
            <motion.circle
              cx="25"
              cy="6"
              r="0.7"
              fill="currentColor"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: AMPERSAND_START + 0.6, duration: 0.2 }}
            />
          </svg>
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{
              delay: AMPERSAND_START,
              duration: 0.5,
              ease: "easeOut",
            }}
            style={{ originX: 0 }}
            className="h-[1px] w-full max-w-[42px] sm:max-w-[50px] bg-gradient-to-l from-transparent to-[#b59560]/70"
          />
        </div>
      </div>

      {/* Groom Name - Calligraphy Writing Animation (Perfectly centered on all devices) */}
      <h2
        className={`${
          isUrdu
            ? "font-urdu text-[clamp(1.5rem,4.8vw,2.15rem)] leading-[2.2] text-[#140b07] font-normal"
            : "font-orange-avenue text-[clamp(1.45rem,4.8vw,2.35rem)] sm:text-[2.5rem] md:text-[2.85rem] leading-tight font-normal text-[#1e130f] tracking-normal drop-shadow-xs"
        } whitespace-nowrap w-full text-center flex justify-center items-center mx-auto`}
        style={!isUrdu ? { fontFamily: "var(--font-orange-avenue), 'OrangeAvenue', var(--font-serif), serif" } : undefined}
      >
        {isUrdu ? (
          <WritingUrduText
            text={groomName}
            startDelay={GROOM_NAME_START}
            reducedMotion={Boolean(shouldReduceMotion)}
          />
        ) : (
          <WritingText
            text={groomName}
            startDelay={GROOM_NAME_START}
            charSpeed={0.05}
            reducedMotion={Boolean(shouldReduceMotion)}
            nowrap
          />
        )}
      </h2>

      {/* Groom Parentage - Handwritten Italic Flow */}
      <p
        className={`${
          isUrdu
            ? "font-urdu text-[clamp(0.74rem,2.3vw,0.88rem)] text-[#6b625d] mt-1 leading-[2.2]"
            : "font-serif italic text-[clamp(1.08rem,3.5vw,1.32rem)] sm:text-[1.12rem] font-medium text-[#3b2b25] mt-1.5 sm:mt-2 tracking-wide drop-shadow-2xs leading-snug"
        } max-w-full`}
      >
        {isUrdu ? (
          <WritingUrduText
            text={groomParents}
            startDelay={GROOM_PARENT_START}
            reducedMotion={Boolean(shouldReduceMotion)}
          />
        ) : (
          <WritingText
            text={groomParents}
            startDelay={GROOM_PARENT_START}
            charSpeed={0.024}
            reducedMotion={Boolean(shouldReduceMotion)}
          />
        )}
      </p>
    </motion.header>
  );
}
