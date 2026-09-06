"use client";

import React, { useRef, useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { invitationConfig } from "@/lib/invitation-config";
import { haptics } from "@/lib/haptics";

interface EnvelopeIntroProps {
  onOpenComplete: () => void;
  onCloseComplete?: () => void;
  onStartOpen?: () => void;
  isClosing?: boolean;
  isMuted?: boolean;
  language?: "en" | "ur";
}

export default function EnvelopeIntro({
  onOpenComplete,
  onCloseComplete,
  onStartOpen,
  isClosing = false,
  isMuted = true,
  language = "en",
}: EnvelopeIntroProps) {
  const openVideoRef = useRef<HTMLVideoElement>(null);
  const closeVideoRef = useRef<HTMLVideoElement>(null);

  const [playbackState, setPlaybackState] = useState<
    "idle" | "opening" | "opened" | "closing"
  >(isClosing ? "closing" : "idle");

  // Track if we just completed a reverse closing sequence to keep the closed frame rock-solid
  const [hasClosedOnce, setHasClosedOnce] = useState(false);

  // Handle open trigger (user taps envelope or button)
  const handleStartOpen = useCallback(
    (e?: React.MouseEvent | React.TouchEvent) => {
      if (e) e.stopPropagation();
      if (playbackState !== "idle") return;

      // Realistic tactile wax seal release vibration
      haptics.waxSeal();

      // Trigger background audio immediately within this trusted user gesture
      onStartOpen?.();

      setPlaybackState("opening");
      setHasClosedOnce(false);

      if (openVideoRef.current) {
        openVideoRef.current.currentTime = 0;
        const playPromise = openVideoRef.current.play();
        if (playPromise !== undefined) {
          playPromise.catch((err) => {
            console.warn("Video playback was interrupted or restricted:", err);
            onOpenComplete();
          });
        }
      }
    },
    [playbackState, onOpenComplete]
  );

  // When opening animation finishes
  const handleOpenEnded = useCallback(() => {
    setPlaybackState("opened");
    setTimeout(() => {
      onOpenComplete();
    }, 120);
  }, [onOpenComplete]);

  // When reverse closing animation finishes
  const handleCloseEnded = useCallback(() => {
    // 1. Keep closeVideoRef paused on its exact final frame (sealed envelope) - do NOT snap back to 0!
    if (closeVideoRef.current) {
      closeVideoRef.current.pause();
    }
    // 2. Prime open video to frame 0 underneath (pixel-identical sealed envelope)
    if (openVideoRef.current) {
      openVideoRef.current.currentTime = 0;
      openVideoRef.current.pause();
    }
    // 3. Keep closeVideoRef visible on its last frame until next open starts
    setHasClosedOnce(true);
    setPlaybackState("idle");
    onCloseComplete?.();
  }, [onCloseComplete]);

  // Trigger closing animation when isClosing prop becomes true
  useEffect(() => {
    if (isClosing) {
      setPlaybackState("closing");
      setHasClosedOnce(false);

      if (closeVideoRef.current) {
        closeVideoRef.current.currentTime = 0;
      }

      // 220ms grace period so overlay opacity is solid before folding motion starts
      const timer = setTimeout(() => {
        if (closeVideoRef.current) {
          const playPromise = closeVideoRef.current.play();
          if (playPromise !== undefined) {
            playPromise.catch((err) => {
              console.warn("Close video playback was interrupted:", err);
              handleCloseEnded();
            });
          }
        }
      }, 220);

      return () => clearTimeout(timer);
    }
  }, [isClosing, handleCloseEnded]);

  // Sync muted property to both video elements
  useEffect(() => {
    if (openVideoRef.current) {
      openVideoRef.current.muted = isMuted;
    }
    if (closeVideoRef.current) {
      closeVideoRef.current.muted = isMuted;
    }
  }, [isMuted]);

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label="Open wedding invitation envelope"
      onClick={handleStartOpen}
      className={`relative w-full h-full flex flex-col items-center justify-center overflow-hidden bg-[#f8f9f3] select-none ${
        playbackState === "idle"
          ? "cursor-pointer group pointer-events-auto"
          : "cursor-default pointer-events-none"
      }`}
    >
      {/* 1. Forward Opening Video: Sealed envelope -> Flap opens & card reveals */}
      <video
        ref={openVideoRef}
        width={1080}
        height={1920}
        src={invitationConfig.assets.envelopeVideo}
        poster={invitationConfig.assets.envelopePoster}
        playsInline
        muted={isMuted}
        preload="auto"
        disablePictureInPicture
        disableRemotePlayback
        onEnded={handleOpenEnded}
        className={`absolute inset-0 w-full h-full object-cover object-center pointer-events-none crisp-media transition-opacity duration-300 ${
          playbackState === "closing" || (playbackState === "idle" && hasClosedOnce)
            ? "opacity-0"
            : "opacity-100"
        }`}
      />

      {/* 2. Reverse Closing Video: Open envelope -> Flap folds down & seals shut */}
      <video
        ref={closeVideoRef}
        width={1080}
        height={1920}
        src={
          invitationConfig.assets.envelopeCloseVideo ||
          "/assets/envelope_close.mp4"
        }
        poster={
          invitationConfig.assets.envelopeClosePoster ||
          "/assets/envelope_close_first.jpg"
        }
        playsInline
        muted={isMuted}
        preload="auto"
        disablePictureInPicture
        disableRemotePlayback
        onEnded={handleCloseEnded}
        className={`absolute inset-0 w-full h-full object-cover object-center pointer-events-none crisp-media transition-opacity duration-300 ${
          playbackState === "closing" || (playbackState === "idle" && hasClosedOnce)
            ? "opacity-100"
            : "opacity-0"
        }`}
      />

      {/* Exquisite Couture Tap To Open Badge - Harmonized with Wedding Stationery */}
      <AnimatePresence>
        {playbackState === "idle" && (
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{
              opacity: 0,
              y: 60,
              transition: {
                duration: 0.35,
                ease: [0.33, 1, 0.68, 1],
              },
            }}
            transition={{
              duration: 0.85,
              delay: 0.25,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="absolute inset-0 z-20 flex flex-col items-center justify-end pb-[max(2.2rem,calc(env(safe-area-inset-bottom)+1.2rem))] sm:pb-14 pointer-events-none"
          >
            {/* Gentle floating breathing container */}
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{
                duration: 3.6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="pointer-events-auto"
            >
              <button
                type="button"
                onClick={handleStartOpen}
                className="group relative flex flex-row items-center gap-2.5 px-6 py-2.5 sm:px-7 sm:py-3 rounded-full bg-gradient-to-b from-[#faf8f5]/96 via-[#f6efe6]/94 to-[#eee5d8]/96 backdrop-blur-md border border-[#b59560]/50 ring-1 ring-inset ring-[#dfca9b]/40 shadow-[0_12px_36px_-6px_rgba(40,25,18,0.22),0_2px_8px_rgba(181,149,96,0.25)] hover:shadow-[0_16px_44px_-6px_rgba(40,25,18,0.28),0_0_20px_rgba(181,149,96,0.35)] transition-all duration-300 hover:scale-[1.03] active:scale-[0.97] cursor-pointer overflow-hidden"
              >
                {/* Luminous diagonal gold shimmer sweep across the badge */}
                <motion.div
                  animate={{ x: ["-140%", "240%"] }}
                  transition={{
                    duration: 3.2,
                    repeat: Infinity,
                    repeatDelay: 1.8,
                    ease: "easeInOut",
                  }}
                  className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/60 to-transparent -skew-x-25 pointer-events-none"
                />

                {/* Petite Ornate Wax Crest / Message Touchpoint */}
                <div className="relative flex items-center justify-center shrink-0">
                  <span className="absolute -inset-1 rounded-full bg-[#b59560]/25 animate-ping" />
                  <div className="relative w-5 h-5 sm:w-5.5 sm:h-5.5 rounded-full bg-gradient-to-tr from-[#9c7c44] via-[#dfca9b] to-[#b59560] p-[1px] shadow-xs">
                    <div className="w-full h-full rounded-full bg-[#faf7f3] flex items-center justify-center">
                      <svg
                        width="11"
                        height="11"
                        viewBox="0 0 24 24"
                        fill="none"
                        className="text-[#8c6b36] transition-transform duration-300 group-hover:scale-110"
                      >
                        <path
                          d="M3 7l9 6 9-6M3 7v10a2 2 0 002 2h14a2 2 0 002-2V7M3 7a2 2 0 012-2h14a2 2 0 012 2"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Main Action Text */}
                <span
                  className={`${
                    language === "ur"
                      ? "font-urdu text-[11.5px] sm:text-[12.5px] leading-tight text-[#261914] font-normal"
                      : "font-serif tracking-[0.28em] text-[11px] sm:text-[12px] uppercase text-[#261914] font-semibold pt-0.5"
                  } transition-colors duration-200 group-hover:text-[#160d0a] select-none`}
                >
                  {language === "ur" ? "کھولنے کے لیے ٹیپ کریں" : "Tap to Open"}
                </span>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Accessibility instruction for screen readers */}
      <span className="sr-only">
        Press Enter or tap anywhere on the envelope to open the wedding invitation.
      </span>
    </div>
  );
}
