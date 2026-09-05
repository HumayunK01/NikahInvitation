"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { invitationConfig } from "@/lib/invitation-config";
import EnvelopeIntro from "@/components/invitation/EnvelopeIntro";
import HeroSection from "@/components/invitation/HeroSection";
import FormalInvitationSection from "@/components/invitation/FormalInvitationSection";
import DateSection from "@/components/invitation/DateSection";
import CoupleSection from "@/components/invitation/CoupleSection";
import EventsSection from "@/components/invitation/EventsSection";
import VenueSection from "@/components/invitation/VenueSection";
import RSVPSection from "@/components/invitation/RSVPSection";
import ClosingSection from "@/components/invitation/ClosingSection";
import AudioToggle from "@/components/ui/AudioToggle";

const TOTAL_SLIDES = 8;

export default function InvitationShell() {
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [isFirstPageOutro, setIsFirstPageOutro] = useState(false);
  const [isResetting, setIsResetting] = useState(false);
  const [isAudioMuted, setIsAudioMuted] = useState(true);
  const [activeSlide, setActiveSlide] = useState(0);
  const [targetSlide, setTargetSlide] = useState(0);

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const activeSlideRef = useRef(0);
  const isAnimatingRef = useRef(false);

  const [isVideoIntroEnded, setIsVideoIntroEnded] = useState(false);
  const introVideoRef = useRef<HTMLVideoElement>(null);
  const loopVideoRef = useRef<HTMLVideoElement>(null);
  const outroVideoRef = useRef<HTMLVideoElement>(null);

  // Keep activeSlideRef synchronized
  useEffect(() => {
    activeSlideRef.current = activeSlide;
  }, [activeSlide]);

  // Stately, calm 1.1s smooth scroll between slides (or custom rewind duration with completion callback)
  const smoothScrollTo = useCallback(
    (targetIndex: number, customDuration?: number, onComplete?: () => void) => {
      if (!scrollContainerRef.current) return;
      if (targetIndex < 0 || targetIndex >= TOTAL_SLIDES) return;
      if (isAnimatingRef.current && !customDuration) return;

      isAnimatingRef.current = true;
      setTargetSlide(targetIndex);

      // If heading back to slide 0, activate slide 0 immediately so its video plays during reveal
      if (targetIndex === 0) {
        setActiveSlide(0);
      }

      const container = scrollContainerRef.current;
      const targetY = targetIndex * container.clientHeight;
      const startY = container.scrollTop;
      const distance = targetY - startY;
      const duration = customDuration ?? 1100;
      const startTime = performance.now();

      // Silky smooth easeInOutCubic curve
      const easeInOutCubic = (t: number): number => {
        return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      };

      let animationFrameId: number;

      const step = (currentTime: number) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = easeInOutCubic(progress);

        container.scrollTop = startY + distance * eased;

        if (progress < 1) {
          animationFrameId = requestAnimationFrame(step);
        } else {
          container.scrollTop = targetY;
          setTimeout(() => {
            isAnimatingRef.current = false;
            setActiveSlide(targetIndex);
            onComplete?.();
          }, 60);
        }
      };

      animationFrameId = requestAnimationFrame(step);
    },
    []
  );

  // Orchestrated reset: scroll back to first page -> first page outro -> envelope closing
  const handleResetEnvelope = useCallback(() => {
    if (isResetting || isClosing) return;

    setIsResetting(true);

    const triggerOutroAndClose = () => {
      setIsFirstPageOutro(true);

      if (loopVideoRef.current) {
        loopVideoRef.current.pause();
      }

      if (outroVideoRef.current) {
        outroVideoRef.current.currentTime = 0;
        outroVideoRef.current.play().catch(() => {});
      }

      // Duration of firstpage_outro.mp4 is 1.79s
      // At 1500ms, as couple finishes lowering and hero text has dissolved, begin envelope closing
      setTimeout(() => {
        setIsClosing(true);
        setIsResetting(false);
      }, 1500);
    };

    if (activeSlideRef.current !== 0) {
      // Calculate rewind speed: smooth glide back to slide 0
      const slidesAway = Math.abs(activeSlideRef.current - 0);
      const rewindDuration = Math.min(800 + slidesAway * 70, 1100);

      smoothScrollTo(0, rewindDuration, () => {
        triggerOutroAndClose();
      });
    } else {
      triggerOutroAndClose();
    }
  }, [isResetting, isClosing, smoothScrollTo]);

  const goNext = useCallback(() => {
    smoothScrollTo(activeSlideRef.current + 1);
  }, [smoothScrollTo]);

  const goPrev = useCallback(() => {
    smoothScrollTo(activeSlideRef.current - 1);
  }, [smoothScrollTo]);

  // Controlled wheel scrolling (strictly one page per wheel gesture)
  useEffect(() => {
    if (!isEnvelopeOpen || isClosing || isResetting || !scrollContainerRef.current) return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (isAnimatingRef.current) return;

      if (Math.abs(e.deltaY) > 18) {
        if (e.deltaY > 0) {
          goNext();
        } else {
          goPrev();
        }
      }
    };

    const container = scrollContainerRef.current;
    container.addEventListener("wheel", handleWheel, { passive: false });
    return () => container.removeEventListener("wheel", handleWheel);
  }, [isEnvelopeOpen, goNext, goPrev]);

  // Controlled touch swipe on mobile (strictly one page per swipe gesture)
  useEffect(() => {
    if (!isEnvelopeOpen || isClosing || isResetting || !scrollContainerRef.current) return;

    let touchStartY = 0;
    let touchStartX = 0;

    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
      touchStartX = e.touches[0].clientX;
    };

    const handleTouchMove = (e: TouchEvent) => {
      const deltaY = Math.abs(e.touches[0].clientY - touchStartY);
      const deltaX = Math.abs(e.touches[0].clientX - touchStartX);
      if (deltaY > deltaX) {
        // Prevent uncontrolled browser overscroll
        e.preventDefault();
      }
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (isAnimatingRef.current) return;
      const deltaY = touchStartY - e.changedTouches[0].clientY;

      if (Math.abs(deltaY) > 35) {
        if (deltaY > 0) {
          goNext();
        } else {
          goPrev();
        }
      }
    };

    const container = scrollContainerRef.current;
    container.addEventListener("touchstart", handleTouchStart, { passive: true });
    container.addEventListener("touchmove", handleTouchMove, { passive: false });
    container.addEventListener("touchend", handleTouchEnd, { passive: true });

    return () => {
      container.removeEventListener("touchstart", handleTouchStart);
      container.removeEventListener("touchmove", handleTouchMove);
      container.removeEventListener("touchend", handleTouchEnd);
    };
  }, [isEnvelopeOpen, goNext, goPrev]);

  // Window resize handler: keeps active slide centered
  useEffect(() => {
    if (!isEnvelopeOpen || isClosing || isResetting) return;

    const handleResize = () => {
      if (scrollContainerRef.current) {
        scrollContainerRef.current.scrollTop =
          activeSlideRef.current * scrollContainerRef.current.clientHeight;
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isEnvelopeOpen]);

  // Manage first page background video playback
  useEffect(() => {
    if (
      !isEnvelopeOpen ||
      isClosing ||
      isResetting ||
      isFirstPageOutro ||
      activeSlide !== 0
    ) {
      introVideoRef.current?.pause();
      loopVideoRef.current?.pause();
      return;
    }

    if (!isVideoIntroEnded) {
      introVideoRef.current?.play().catch(() => {});
    } else {
      loopVideoRef.current?.play().catch(() => {});
    }
  }, [isEnvelopeOpen, activeSlide, isVideoIntroEnded]);

  // When intro video approaches completion (frame 55 / ~2.2s), hand over to seamless loop video
  const handleIntroTimeUpdate = () => {
    if (introVideoRef.current && introVideoRef.current.currentTime >= 2.15) {
      if (!isVideoIntroEnded) {
        setIsVideoIntroEnded(true);
        if (loopVideoRef.current) {
          loopVideoRef.current.play().catch(() => {});
        }
      }
    }
  };

  const handleIntroEnded = () => {
    setIsVideoIntroEnded(true);
    if (loopVideoRef.current) {
      loopVideoRef.current.currentTime = 0;
      loopVideoRef.current.play().catch(() => {});
    }
  };

  // Keyboard navigation handler
  useEffect(() => {
    if (!isEnvelopeOpen || isClosing || isResetting) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (isAnimatingRef.current) return;

      if (e.key === "ArrowDown" || e.key === "PageDown" || e.key === " ") {
        e.preventDefault();
        goNext();
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        goPrev();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isEnvelopeOpen, goNext, goPrev]);

  return (
    <div className="h-[100dvh] max-h-[100dvh] w-full flex items-center justify-center desktop-ambient-bg overflow-hidden select-none">
      {/* Floating Replay Envelope Button (top-left, visible after envelope opens) */}
      {isEnvelopeOpen && !isClosing && !isResetting && (
        <button
          type="button"
          onClick={handleResetEnvelope}
          aria-label="Close and reset envelope"
          style={{ top: "max(14px, env(safe-area-inset-top, 14px))" }}
          className="fixed left-3 sm:left-4 z-40 flex items-center gap-1.5 px-3 py-2 rounded-full bg-[#2a2422]/70 hover:bg-[#2a2422]/85 backdrop-blur-md border border-[#b59560]/40 text-[#eaddcf] transition-all duration-300 focus:outline-none focus:ring-1 focus:ring-[#b59560]/50 shadow-md active:scale-95 text-xs font-serif tracking-wider"
        >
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
          >
            <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
            <path d="M3 3v5h5" />
          </svg>
          <span className="hidden sm:inline text-[10px] uppercase tracking-widest text-[#d9ba8f]">
            Envelope
          </span>
        </button>
      )}

      {/* Floating Audio Toggle (top-right) */}
      <AudioToggle
        isMuted={isAudioMuted}
        onToggle={(muted) => setIsAudioMuted(muted)}
      />

      {/* Main Responsive Mobile Frame (edge-to-edge on mobile, luxury centered 9:16 card on desktop) */}
      <main className="relative h-[100dvh] max-h-[100dvh] w-full sm:w-auto sm:aspect-[1080/1920] luxury-card-shadow sm:rounded-2xl overflow-hidden flex flex-col justify-center items-center bg-[#ece7df]">
        {/* The Wedding Invitation Card Deck */}
        <div
          className={`relative w-full h-full transition-opacity duration-700 ${
            isEnvelopeOpen ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
          aria-hidden={!isEnvelopeOpen}
        >
          {/* Controlled Continuous Smooth Scrolling Container */}
          <div
            ref={scrollContainerRef}
            className="relative w-full h-full overflow-y-auto no-scrollbar"
          >
            {/* Slide 0: First Page (Hero with Custom Animated Floral Video Background) */}
            <section
              data-slide-index="0"
              className="sticky top-0 z-0 w-full h-[100dvh] shrink-0 overflow-hidden flex flex-col justify-center items-center"
            >
              {/* First Page Animated Background (Anchored to Slide 0) */}
              <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
                {/* Intro Video: Couple rises up smoothly (0s to ~2.2s) */}
                <video
                  ref={introVideoRef}
                  src={
                    invitationConfig.assets.firstPageIntroVideo ||
                    "/assets/firstpage_intro.mp4"
                  }
                  poster={
                    invitationConfig.assets.firstPagePoster ||
                    "/assets/firstpage-frames/frame-001.jpg"
                  }
                  muted
                  playsInline
                  preload="auto"
                  disablePictureInPicture
                  disableRemotePlayback
                  onTimeUpdate={handleIntroTimeUpdate}
                  onEnded={handleIntroEnded}
                  className={`absolute inset-0 w-full h-full object-cover crisp-media transition-opacity duration-500 ease-in-out ${
                    isVideoIntroEnded || isFirstPageOutro
                      ? "opacity-0 pointer-events-none"
                      : "opacity-100"
                  }`}
                />

                {/* Seamless Loop Video: Couple waving & butterflies fluttering */}
                <video
                  ref={loopVideoRef}
                  src={
                    invitationConfig.assets.firstPageLoopVideo ||
                    "/assets/firstpage_loop.mp4"
                  }
                  muted
                  playsInline
                  loop
                  preload="auto"
                  disablePictureInPicture
                  disableRemotePlayback
                  className={`absolute inset-0 w-full h-full object-cover crisp-media transition-opacity duration-500 ease-in-out ${
                    isVideoIntroEnded && !isFirstPageOutro
                      ? "opacity-100"
                      : "opacity-0 pointer-events-none"
                  }`}
                />

                {/* Outro Video: Couple sinks back down smoothly behind flowers */}
                <video
                  ref={outroVideoRef}
                  src={
                    invitationConfig.assets.firstPageOutroVideo ||
                    "/assets/firstpage_outro.mp4"
                  }
                  muted
                  playsInline
                  preload="auto"
                  disablePictureInPicture
                  disableRemotePlayback
                  className={`absolute inset-0 w-full h-full object-cover crisp-media transition-opacity duration-300 ease-in-out ${
                    isFirstPageOutro
                      ? "opacity-100"
                      : "opacity-0 pointer-events-none"
                  }`}
                />
              </div>

              {/* Slide 0 Content - In middle and center, slightly to top */}
              <div className="relative z-10 w-full h-full flex flex-col items-center justify-center pb-14 sm:pb-20 px-4 sm:px-6">
                <HeroSection
                  key={isEnvelopeOpen ? "hero-visible" : "hero-hidden"}
                  isOutro={isFirstPageOutro}
                  isVisible={isEnvelopeOpen}
                />
              </div>
            </section>

            {/* Slide 1: Formal Invitation Card (Glides smoothly on top of Slide 0) */}
            <section
              data-slide-index="1"
              className="sticky top-0 z-10 w-full h-[100dvh] shrink-0 overflow-hidden flex flex-col justify-center items-center"
            >
              <div className="absolute inset-0 pointer-events-none z-0">
                <Image
                  src={invitationConfig.assets.invitationBackground}
                  alt="Invitation Card Stationery"
                  fill
                  priority
                  quality={100}
                  sizes="100vw"
                  className="object-cover crisp-media"
                />
              </div>
              <div className="relative z-10 w-full h-full flex flex-col justify-center items-center pt-10 pb-10 px-4 sm:px-6">
                <FormalInvitationSection isActive={targetSlide === 1 || activeSlide === 1} />
              </div>
            </section>

            {/* Slide 2: Date & Countdown (Glides smoothly on top of Slide 1) */}
            <section
              data-slide-index="2"
              className="sticky top-0 z-20 w-full h-[100dvh] shrink-0 overflow-hidden flex flex-col justify-center items-center"
            >
              <div className="absolute inset-0 pointer-events-none z-0">
                <Image
                  src={invitationConfig.assets.invitationBackground}
                  alt="Invitation Card Stationery"
                  fill
                  priority
                  quality={100}
                  sizes="100vw"
                  className="object-cover crisp-media"
                />
              </div>
              <div className="relative z-10 w-full h-full flex flex-col justify-center items-center pt-14 pb-14 px-6">
                <DateSection />
              </div>
            </section>

            {/* Slide 3: Couple Section */}
            <section
              data-slide-index="3"
              className="sticky top-0 z-30 w-full h-[100dvh] shrink-0 overflow-hidden flex flex-col justify-center items-center"
            >
              <div className="absolute inset-0 pointer-events-none z-0">
                <Image
                  src={invitationConfig.assets.invitationBackground}
                  alt="Invitation Card Stationery"
                  fill
                  quality={100}
                  sizes="100vw"
                  className="object-cover crisp-media"
                />
              </div>
              <div className="relative z-10 w-full h-full flex flex-col justify-center items-center pt-14 pb-14 px-6">
                <CoupleSection />
              </div>
            </section>

            {/* Slide 4: Events Section */}
            <section
              data-slide-index="4"
              className="sticky top-0 z-40 w-full h-[100dvh] shrink-0 overflow-hidden flex flex-col justify-center items-center"
            >
              <div className="absolute inset-0 pointer-events-none z-0">
                <Image
                  src={invitationConfig.assets.invitationBackground}
                  alt="Invitation Card Stationery"
                  fill
                  quality={100}
                  sizes="100vw"
                  className="object-cover crisp-media"
                />
              </div>
              <div className="relative z-10 w-full h-full flex flex-col justify-center items-center pt-14 pb-14 px-6">
                <EventsSection />
              </div>
            </section>

            {/* Slide 5: Venue Section */}
            <section
              data-slide-index="5"
              className="sticky top-0 z-50 w-full h-[100dvh] shrink-0 overflow-hidden flex flex-col justify-center items-center"
            >
              <div className="absolute inset-0 pointer-events-none z-0">
                <Image
                  src={invitationConfig.assets.invitationBackground}
                  alt="Invitation Card Stationery"
                  fill
                  quality={100}
                  sizes="100vw"
                  className="object-cover crisp-media"
                />
              </div>
              <div className="relative z-10 w-full h-full flex flex-col justify-center items-center pt-14 pb-14 px-6">
                <VenueSection />
              </div>
            </section>

            {/* Slide 6: RSVP Section */}
            <section
              data-slide-index="6"
              className="sticky top-0 z-[60] w-full h-[100dvh] shrink-0 overflow-hidden flex flex-col justify-center items-center"
            >
              <div className="absolute inset-0 pointer-events-none z-0">
                <Image
                  src={invitationConfig.assets.invitationBackground}
                  alt="Invitation Card Stationery"
                  fill
                  quality={100}
                  sizes="100vw"
                  className="object-cover crisp-media"
                />
              </div>
              <div className="relative z-10 w-full h-full flex flex-col justify-center items-center pt-14 pb-14 px-6">
                <RSVPSection />
              </div>
            </section>

            {/* Slide 7: Closing Section */}
            <section
              data-slide-index="7"
              className="sticky top-0 z-[70] w-full h-[100dvh] shrink-0 overflow-hidden flex flex-col justify-center items-center"
            >
              <div className="absolute inset-0 pointer-events-none z-0">
                <Image
                  src={invitationConfig.assets.invitationBackground}
                  alt="Invitation Card Stationery"
                  fill
                  quality={100}
                  sizes="100vw"
                  className="object-cover crisp-media"
                />
              </div>
              <div className="relative z-10 w-full h-full flex flex-col justify-center items-center pt-14 pb-14 px-6">
                <ClosingSection />
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* Full-Screen Envelope Intro Scene (Edge-to-edge on mobile, luxury centered frame on desktop matching the card) */}
      <AnimatePresence mode="wait">
        {(!isEnvelopeOpen || isClosing) && (
          <motion.div
            key="envelope-intro"
            initial={isClosing ? { opacity: 0 } : false}
            animate={{ opacity: 1 }}
            exit={{
              opacity: 0,
              scale: 1.01,
            }}
            transition={{
              duration: isClosing ? 0.35 : 0.85,
              ease: "easeOut",
            }}
            className="fixed inset-0 z-50 w-full h-[100dvh] desktop-ambient-bg flex items-center justify-center overflow-hidden"
          >
            <div className="relative h-[100dvh] max-h-[100dvh] w-full sm:w-auto sm:aspect-[1080/1920] luxury-card-shadow sm:rounded-2xl overflow-hidden flex items-center justify-center bg-[#f8f9f3]">
              <EnvelopeIntro
                isClosing={isClosing}
                onOpenComplete={() => {
                  setIsClosing(false);
                  setIsEnvelopeOpen(true);
                  setIsFirstPageOutro(false);
                  setIsResetting(false);
                }}
                onCloseComplete={() => {
                  setIsClosing(false);
                  setIsEnvelopeOpen(false);
                  setIsResetting(false);
                  setIsFirstPageOutro(false);
                  setIsVideoIntroEnded(false);
                  if (introVideoRef.current) {
                    introVideoRef.current.currentTime = 0;
                    introVideoRef.current.pause();
                  }
                  if (loopVideoRef.current) {
                    loopVideoRef.current.currentTime = 0;
                    loopVideoRef.current.pause();
                  }
                  if (outroVideoRef.current) {
                    outroVideoRef.current.currentTime = 0;
                    outroVideoRef.current.pause();
                  }
                  if (scrollContainerRef.current) {
                    scrollContainerRef.current.scrollTop = 0;
                  }
                }}
                isMuted={isAudioMuted}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
