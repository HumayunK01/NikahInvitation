"use client";

import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { invitationConfig } from "@/lib/invitation-config";

interface LuxuryPreloaderProps {
  onLoadingComplete?: () => void;
  minDisplayDuration?: number; // in milliseconds
}

export default function LuxuryPreloader({
  onLoadingComplete,
  minDisplayDuration = 2200,
}: LuxuryPreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [statusMessage, setStatusMessage] = useState("Crafting royal stationery...");

  // Critical assets to preload for instant seamless initial experience
  const criticalAssets = useMemo(
    () => [
      invitationConfig.assets.envelopePoster || "/assets/envelope.webp",
      invitationConfig.assets.invitationBackground || "/assets/background.webp",
      invitationConfig.assets.pageBackground || "/assets/page.webp",
      invitationConfig.assets.firstPagePoster || "/assets/firstpage_poster.jpg",
    ],
    []
  );

  useEffect(() => {
    const startTime = Date.now();
    let loadedCount = 0;
    const totalAssets = criticalAssets.length + 2; // +1 for fonts, +1 for envelope video metadata
    let progressTimer: NodeJS.Timeout;

    const updateProgress = (targetPercent: number) => {
      setProgress((prev) => {
        const next = Math.max(prev, Math.min(targetPercent, 100));
        if (next < 35) {
          setStatusMessage("Crafting royal stationery...");
        } else if (next < 70) {
          setStatusMessage("Embossing golden vows...");
        } else if (next < 95) {
          setStatusMessage("Sealing with blessings...");
        } else {
          setStatusMessage("Welcome to our celebration");
        }
        return next;
      });
    };

    const onItemLoaded = () => {
      loadedCount++;
      const naturalProgress = Math.round((loadedCount / totalAssets) * 90);
      updateProgress(naturalProgress);
    };

    // 1. Preload key images
    criticalAssets.forEach((src) => {
      const img = new Image();
      img.src = src;
      img.onload = onItemLoaded;
      img.onerror = onItemLoaded;
    });

    // 2. Preload fonts
    if (typeof document !== "undefined" && document.fonts) {
      document.fonts.ready
        .then(onItemLoaded)
        .catch(onItemLoaded);
    } else {
      onItemLoaded();
    }

    // 3. Preload initial envelope video metadata
    if (typeof window !== "undefined") {
      const tempVideo = document.createElement("video");
      tempVideo.src = invitationConfig.assets.envelopeVideo || "/assets/envelope_fast.mp4";
      tempVideo.preload = "auto";
      tempVideo.muted = true;
      tempVideo.playsInline = true;
      const onVideoReady = () => {
        onItemLoaded();
        tempVideo.removeEventListener("loadeddata", onVideoReady);
        tempVideo.removeEventListener("error", onVideoReady);
      };
      tempVideo.addEventListener("loadeddata", onVideoReady);
      tempVideo.addEventListener("error", onVideoReady);
      tempVideo.load();
    } else {
      onItemLoaded();
    }

    // Smooth incremental ticker to guarantee progressive fill regardless of cache speed
    let currentVirtualProgress = 0;
    const interval = 45;
    const stepTicker = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const timeRatio = Math.min(1, elapsed / minDisplayDuration);
      
      // Virtual progress advances smoothly up to 96% based on time
      const targetVirtual = Math.round(timeRatio * 96);
      if (currentVirtualProgress < targetVirtual) {
        currentVirtualProgress += 1;
        updateProgress(currentVirtualProgress);
      }

      // Check if both assets are ready and minimum time has elapsed
      if (loadedCount >= totalAssets && elapsed >= minDisplayDuration) {
        clearInterval(stepTicker);
        updateProgress(100);
        
        // Hold at 100% briefly for visual payoff
        progressTimer = setTimeout(() => {
          setIsFinished(true);
          setTimeout(() => {
            onLoadingComplete?.();
          }, 600); // match exit transition
        }, 320);
      }
    }, interval);

    // Fallback safety timeout (maximum 5 seconds) so preloader never hangs
    const safetyTimeout = setTimeout(() => {
      clearInterval(stepTicker);
      updateProgress(100);
      setIsFinished(true);
      setTimeout(() => {
        onLoadingComplete?.();
      }, 500);
    }, 5000);

    return () => {
      clearInterval(stepTicker);
      clearTimeout(progressTimer);
      clearTimeout(safetyTimeout);
    };
  }, [criticalAssets, minDisplayDuration, onLoadingComplete]);

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div
          key="luxury-preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.02,
            filter: "blur(4px)",
            transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[999999] flex flex-col items-center justify-center bg-[#181311] select-none overflow-hidden"
          style={{
            backgroundImage: `
              radial-gradient(ellipse at 50% 45%, rgba(181, 149, 96, 0.16) 0%, rgba(203, 159, 143, 0.05) 50%, transparent 80%),
              radial-gradient(circle at 50% 85%, rgba(181, 149, 96, 0.08) 0%, transparent 60%)
            `,
          }}
        >
          {/* Subtle Ambient Shimmer Particles in Background */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30">
            <motion.div
              animate={{
                backgroundPosition: ["0% 0%", "100% 100%"],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "linear",
              }}
              className="w-full h-full"
              style={{
                backgroundImage:
                  "radial-gradient(circle, rgba(212, 175, 55, 0.35) 1px, transparent 1px)",
                backgroundSize: "42px 42px",
              }}
            />
          </div>

          {/* Centered Luxury Emblem & Status Card */}
          <div className="relative z-10 flex flex-col items-center justify-center px-6 max-w-sm w-full text-center">
            {/* 1. Sacred Bismillah Calligraphy */}
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="mb-2 sm:mb-2.5"
            >
              <span
                className="font-arabic text-xl sm:text-2xl text-[#b59560]/90 tracking-widest leading-snug drop-shadow-[0_1px_4px_rgba(181,149,96,0.35)] inline-block"
                dir="rtl"
              >
                بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
              </span>
            </motion.div>

            {/* Delicate Gold Hairline Divider */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
              className="mb-4 sm:mb-5 mt-1 sm:mt-1.5 flex items-center justify-center gap-2.5 w-full max-w-[120px]"
            >
              <div className="h-[0.5px] flex-1 bg-gradient-to-r from-transparent to-[#b59560]/70" />
              <span className="text-[#b59560]/80 text-[9px]">✦</span>
              <div className="h-[0.5px] flex-1 bg-gradient-to-l from-transparent to-[#b59560]/70" />
            </motion.div>

            {/* Couple Names in Refined Gold Letterpress */}
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25, ease: "easeOut" }}
              className="mb-6 sm:mb-7"
            >
              <h2 className="font-serif text-base sm:text-lg uppercase tracking-[0.3em] text-[#ecd8be] font-medium leading-tight">
                {invitationConfig.couple.bride.split(" ")[0]} &{" "}
                {invitationConfig.couple.groom.split(" ")[0]}
              </h2>
              <p className="font-serif italic text-xs sm:text-[13px] text-[#b59560]/85 tracking-widest mt-1.5">
                The Wedding Celebration
              </p>
            </motion.div>

            {/* 4. Luxury Slim Gold Hairline Progress Bar */}
            <div className="w-full max-w-[180px] sm:max-w-[210px] mx-auto mb-3">
              {/* Outer Track */}
              <div className="relative h-[2px] w-full bg-[#3d3128] rounded-full overflow-hidden">
                {/* Animated Glowing Fill */}
                <motion.div
                  className="h-full bg-gradient-to-r from-[#8C6F3D] via-[#e6c88b] to-[#b59560] rounded-full shadow-[0_0_8px_rgba(212,175,55,0.7)]"
                  style={{ width: `${progress}%` }}
                  transition={{ ease: "easeOut", duration: 0.15 }}
                />
              </div>
            </div>

            {/* 5. Percentage and Poetic Status Caption */}
            <div className="flex flex-col items-center justify-center gap-1 min-h-[36px]">
              {/* Numeric Percentage */}
              <span className="font-sans text-[11px] font-medium tracking-[0.18em] text-[#b59560] tabular-nums">
                {progress}%
              </span>

              {/* Status Caption */}
              <motion.span
                key={statusMessage}
                initial={{ opacity: 0, y: 2 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="font-serif italic text-[11.5px] text-[#ab9784] tracking-wide"
              >
                {statusMessage}
              </motion.span>
            </div>
          </div>

          {/* Bottom Decorative Gold Seal Border */}
          <div className="absolute bottom-6 left-0 right-0 flex justify-center items-center gap-2 opacity-35 pointer-events-none">
            <div className="h-[0.5px] w-12 bg-gradient-to-r from-transparent to-[#b59560]" />
            <span className="text-[10px] text-[#b59560]">❖</span>
            <div className="h-[0.5px] w-12 bg-gradient-to-l from-transparent to-[#b59560]" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
