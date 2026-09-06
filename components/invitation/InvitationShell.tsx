"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { invitationConfig } from "@/lib/invitation-config";
import EnvelopeIntro from "@/components/invitation/EnvelopeIntro";
import HeroSection from "@/components/invitation/HeroSection";
import FormalInvitationSection from "@/components/invitation/FormalInvitationSection";
import DateSection from "@/components/invitation/DateSection";
import EventsSection from "@/components/invitation/EventsSection";
import VenueSection from "@/components/invitation/VenueSection";
import RSVPSection from "@/components/invitation/RSVPSection";
import ClosingSection from "@/components/invitation/ClosingSection";
import AudioToggle from "@/components/ui/AudioToggle";
import StationeryBackdrop from "@/components/ui/StationeryBackdrop";
import SplitReveal from "@/components/animata/preloader/split-reveal";
import LanguageToggle from "@/components/ui/LanguageToggle";
import ScrollIndicator from "@/components/ui/ScrollIndicator";
import FanoosLanterns from "@/components/ui/FanoosLanterns";
import { LanguageProvider, SupportedLanguage } from "@/lib/language-context";
import { haptics } from "@/lib/haptics";
import Lenis from "lenis";

const TOTAL_SLIDES = 7;

interface InvitationShellProps {
  whatsappNumber?: string;
}

export default function InvitationShell({ whatsappNumber }: InvitationShellProps = {}) {
  const [isPreloaderActive, setIsPreloaderActive] = useState(true);
  const [language, setLanguage] = useState<SupportedLanguage>("en");
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [isFirstPageOutro, setIsFirstPageOutro] = useState(false);
  const [isResetting, setIsResetting] = useState(false);
  const [isAudioMuted, setIsAudioMuted] = useState(true);
  const [activeSlide, setActiveSlide] = useState(0);
  const [targetSlide, setTargetSlide] = useState(0);

  const audioRef = useRef<HTMLAudioElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const activeSlideRef = useRef(0);
  const lenisRef = useRef<Lenis | null>(null);
  const isResettingRef = useRef(false);
  const scrollAnimRef = useRef<number | null>(null);

  const [isRSVPModalOpen, setIsRSVPModalOpen] = useState(false);
  const isRSVPModalOpenRef = useRef(false);

  // Play background audio with guaranteed unmuting
  const playAudio = useCallback(() => {
    setIsAudioMuted(false);
    if (audioRef.current) {
      audioRef.current.muted = false;
      audioRef.current.volume = 1;
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch((err) => {
          console.warn("Audio waiting for user gesture:", err);
        });
      }
    }
  }, []);

  // Handle manual toggle from top-right AudioToggle button
  const handleAudioToggle = useCallback((muted: boolean) => {
    setIsAudioMuted(muted);
    if (audioRef.current) {
      if (muted) {
        audioRef.current.pause();
        audioRef.current.muted = true;
      } else {
        audioRef.current.muted = false;
        audioRef.current.volume = 1;
        audioRef.current.play().catch(() => {});
      }
    }
  }, []);

  // When user taps anywhere on the envelope or clicks 'Tap To Open', start audio immediately
  const handleEnvelopeStartOpen = useCallback(() => {
    playAudio();
  }, [playAudio]);

  // Synchronize isRSVPModalOpen and lock Lenis scrolling when modal is active
  useEffect(() => {
    isRSVPModalOpenRef.current = isRSVPModalOpen;
    if (isRSVPModalOpen) {
      lenisRef.current?.stop();
    } else {
      lenisRef.current?.start();
    }
  }, [isRSVPModalOpen]);

  const [isVideoIntroEnded, setIsVideoIntroEnded] = useState(false);
  const introVideoRef = useRef<HTMLVideoElement>(null);
  const loopVideoRef = useRef<HTMLVideoElement>(null);
  const outroVideoRef = useRef<HTMLVideoElement>(null);

  // Keep activeSlideRef synchronized
  useEffect(() => {
    activeSlideRef.current = activeSlide;
  }, [activeSlide]);

  // Keep isResettingRef synchronized
  useEffect(() => {
    isResettingRef.current = isResetting;
  }, [isResetting]);

  // Synchronize document direction and language attributes
  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.setAttribute("dir", language === "ur" ? "rtl" : "ltr");
      document.documentElement.setAttribute("lang", language);
    }
  }, [language]);

  // Clean up scroll animation on unmount
  useEffect(() => {
    return () => {
      if (scrollAnimRef.current) {
        cancelAnimationFrame(scrollAnimRef.current);
      }
    };
  }, []);

  // Track active slide based on actual scroll position for video playback and animations
  const handleScroll = useCallback(() => {
    if (!scrollContainerRef.current) return;
    const { scrollTop, clientHeight } = scrollContainerRef.current;
    const currentIndex = Math.round(scrollTop / (clientHeight || 1));
    if (currentIndex !== activeSlideRef.current) {
      setActiveSlide(currentIndex);
      setTargetSlide(currentIndex);
    }
  }, []);

  // Orchestrated reset: scroll all the way back to top -> first page outro animation -> envelope closing animation
  const handleResetEnvelope = useCallback(() => {
    if (isResettingRef.current || isClosing) return;

    haptics.tap();

    // Immediately stop and reset audio when user resets
    setIsAudioMuted(true);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current.muted = true;
    }

    setIsResetting(true);
    isResettingRef.current = true;

    const triggerOutroAndClose = () => {
      setIsFirstPageOutro(true);

      if (loopVideoRef.current) {
        loopVideoRef.current.pause();
      }

      if (outroVideoRef.current) {
        outroVideoRef.current.currentTime = 0;
        const playPromise = outroVideoRef.current.play();
        if (playPromise !== undefined) {
          playPromise.catch((err) => {
            console.warn("Outro video playback error:", err);
          });
        }
      }

      // Duration of firstpage_outro.mp4 is 1.79s
      // At 1500ms, as couple finishes lowering and hero text has dissolved, begin envelope closing
      setTimeout(() => {
        setIsClosing(true);
        setIsResetting(false);
        isResettingRef.current = false;
      }, 1500);
    };

    const container = scrollContainerRef.current;
    if (!container) {
      triggerOutroAndClose();
      return;
    }

    const startY = container.scrollTop;

    // If already at or very near the top (Slide 0)
    if (startY <= 8) {
      container.scrollTop = 0;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      }
      setActiveSlide(0);
      setTargetSlide(0);
      triggerOutroAndClose();
      return;
    }

    // High-performance smooth scroll all the way back to the top
    // Scales dynamically with scroll distance (e.g. 500ms to 950ms)
    const scrollDuration = Math.min(950, Math.max(500, startY * 0.22));
    const startTime = performance.now();

    const easeInOutCubic = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    if (scrollAnimRef.current) {
      cancelAnimationFrame(scrollAnimRef.current);
    }

    const scrollStep = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(1, elapsed / scrollDuration);
      const eased = easeInOutCubic(progress);
      const newY = Math.round(startY * (1 - eased));

      container.scrollTop = newY;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(newY, { immediate: true });
      }

      if (progress < 1) {
        scrollAnimRef.current = requestAnimationFrame(scrollStep);
      } else {
        scrollAnimRef.current = null;
        container.scrollTop = 0;
        if (lenisRef.current) {
          lenisRef.current.scrollTo(0, { immediate: true });
        }
        setActiveSlide(0);
        setTargetSlide(0);

        // Pause briefly (~100ms) so the viewer clearly perceives the top hero slide before outro commences
        setTimeout(() => {
          triggerOutroAndClose();
        }, 100);
      }
    };

    scrollAnimRef.current = requestAnimationFrame(scrollStep);
  }, [isClosing]);

  // Manage first page background video playback
  useEffect(() => {
    if (
      !isEnvelopeOpen ||
      isClosing ||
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
  }, [isEnvelopeOpen, activeSlide, isVideoIntroEnded, isClosing, isFirstPageOutro]);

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

  // Initialize Lenis smooth scrolling on the invitation scroll container
  // syncTouch: false ensures mobile devices use native GPU/hardware compositor for touch (0% GPU/CPU overhead)
  useEffect(() => {
    if (!isEnvelopeOpen || isClosing || !scrollContainerRef.current) return;
    const container = scrollContainerRef.current;

    const lenis = new Lenis({
      wrapper: container,
      content: container,
      eventsTarget: container,
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      syncTouch: false, // Mobile GPU friendly: delegates touch momentum directly to native compositor thread
      touchMultiplier: 1,
      wheelMultiplier: 1,
      infinite: false,
    });

    lenisRef.current = lenis;

    // Track active slide in sync with Lenis frame updates
    const onLenisScroll = ({ scroll }: { scroll: number }) => {
      const clientHeight = container.clientHeight || 1;
      const currentIndex = Math.round(scroll / clientHeight);
      if (currentIndex !== activeSlideRef.current) {
        setActiveSlide(currentIndex);
        setTargetSlide(currentIndex);
      }
    };

    lenis.on("scroll", onLenisScroll);

    let rafId: number;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [isEnvelopeOpen, isClosing]);

  // Controlled transition between Page 1 and Page 2; normal smooth scroll from Page 2 onwards
  useEffect(() => {
    if (!isEnvelopeOpen || isClosing || !scrollContainerRef.current) return;
    const container = scrollContainerRef.current;

    let touchStartY = 0;
    let touchStartScrollTop = 0;
    let isTransitioning = false;

    const scrollToPosition = (top: number) => {
      isTransitioning = true;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(top, {
          duration: 0.85,
          lock: true,
          onComplete: () => {
            isTransitioning = false;
          },
        });
      } else {
        container.scrollTo({ top, behavior: "smooth" });
        setTimeout(() => {
          isTransitioning = false;
        }, 850);
      }
    };

    const handleWheel = (e: WheelEvent) => {
      if (isTransitioning || isResettingRef.current || isRSVPModalOpenRef.current) {
        e.preventDefault();
        return;
      }

      const clientHeight = container.clientHeight;
      const currentScroll = container.scrollTop;

      // On Page 1: any scroll down smoothly locks to Page 2 (clientHeight)
      if (currentScroll < 30 && e.deltaY > 5) {
        e.preventDefault();
        scrollToPosition(clientHeight);
        return;
      }

      // On Page 2 near top: scrolling up returns smoothly to Page 1
      if (currentScroll <= clientHeight + 10 && currentScroll > 20 && e.deltaY < -10) {
        e.preventDefault();
        scrollToPosition(0);
        return;
      }

      // From Page 2 onwards: Lenis handles smooth continuous scrolling
    };

    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
      touchStartScrollTop = container.scrollTop;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (isTransitioning || isResettingRef.current || isRSVPModalOpenRef.current) {
        e.preventDefault();
        return;
      }

      const clientHeight = container.clientHeight;

      // If gesture started on Page 1: prevent native dragging so it cannot overshoot past Page 2
      if (touchStartScrollTop < 30) {
        e.preventDefault();
        return;
      }

      // If on Page 2 and dragging down towards Page 1: prevent pull-down bounce
      if (touchStartScrollTop <= clientHeight + 10 && e.touches[0].clientY > touchStartY) {
        e.preventDefault();
        return;
      }
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (isTransitioning || isResettingRef.current || isRSVPModalOpenRef.current) return;
      const deltaY = touchStartY - e.changedTouches[0].clientY;
      const clientHeight = container.clientHeight;

      // If gesture started on Page 1:
      if (touchStartScrollTop < 30) {
        if (deltaY > 30) {
          // Swiped up: smoothly land exactly on Page 2 (clientHeight) without overshooting
          scrollToPosition(clientHeight);
        } else {
          // Weak swipe: stay on Page 1
          scrollToPosition(0);
        }
        return;
      }

      // If on Page 2 near the top and swiped down: return smoothly to Page 1
      if (touchStartScrollTop <= clientHeight + 20 && deltaY < -30) {
        scrollToPosition(0);
        return;
      }

      // From Page 2 onwards: standard free continuous scrolling
    };

    container.addEventListener("wheel", handleWheel, { passive: false });
    container.addEventListener("touchstart", handleTouchStart, { passive: true });
    container.addEventListener("touchmove", handleTouchMove, { passive: false });
    container.addEventListener("touchend", handleTouchEnd, { passive: true });

    return () => {
      container.removeEventListener("wheel", handleWheel);
      container.removeEventListener("touchstart", handleTouchStart);
      container.removeEventListener("touchmove", handleTouchMove);
      container.removeEventListener("touchend", handleTouchEnd);
    };
  }, [isEnvelopeOpen, isClosing]);

  // Keyboard navigation handler: full page between 1 and 2, smooth scrolling onwards
  useEffect(() => {
    if (!isEnvelopeOpen || isClosing) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (isResettingRef.current || isRSVPModalOpenRef.current) {
        e.preventDefault();
        return;
      }

      // Ignore keyboard navigation if user is typing in an input/textarea or if a modal is open
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable ||
          target.closest('[role="dialog"]') ||
          target.closest(".modal-container"))
      ) {
        return;
      }

      if (document.body.classList.contains("overflow-hidden") || document.body.style.overflow === "hidden") {
        return;
      }

      if (!scrollContainerRef.current) return;
      const clientHeight = scrollContainerRef.current.clientHeight;
      const currentScroll = scrollContainerRef.current.scrollTop;

      if (e.key === "ArrowDown" || e.key === "PageDown" || e.key === " ") {
        e.preventDefault();
        if (currentScroll < 30) {
          if (lenisRef.current) {
            lenisRef.current.scrollTo(clientHeight, { duration: 0.85 });
          } else {
            scrollContainerRef.current.scrollTo({ top: clientHeight, behavior: "smooth" });
          }
        } else {
          if (lenisRef.current) {
            lenisRef.current.scrollTo(currentScroll + 320, { duration: 0.5 });
          } else {
            scrollContainerRef.current.scrollBy({ top: 320, behavior: "smooth" });
          }
        }
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        if (currentScroll <= clientHeight + 30 && currentScroll > 20) {
          if (lenisRef.current) {
            lenisRef.current.scrollTo(0, { duration: 0.85 });
          } else {
            scrollContainerRef.current.scrollTo({ top: 0, behavior: "smooth" });
          }
        } else {
          if (lenisRef.current) {
            lenisRef.current.scrollTo(Math.max(0, currentScroll - 320), { duration: 0.5 });
          } else {
            scrollContainerRef.current.scrollBy({ top: -320, behavior: "smooth" });
          }
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isEnvelopeOpen, isClosing]);

  return (
    <LanguageProvider language={language} setLanguage={setLanguage}>
      <div className="h-[100dvh] max-h-[100dvh] w-full flex items-center justify-center desktop-ambient-bg overflow-hidden select-none">
        {/* Split Reveal Preloader */}
        {isPreloaderActive && (
          <SplitReveal
            onComplete={() => setIsPreloaderActive(false)}
            backgroundColor="#181311"
            foregroundColor="#b59560"
            revealDuration={0.85}
            progressFadeMs={280}
            holdMs={240}
            zIndex={999999}
          >
            <SplitReveal.Images
              urls={[
                invitationConfig.assets.envelopePoster || "/assets/envelope.webp",
                invitationConfig.assets.invitationBackground || "/assets/background.webp",
                invitationConfig.assets.pageBackground || "/assets/page.webp",
                invitationConfig.assets.firstPagePoster || "/assets/firstpage_poster.jpg",
              ]}
            />
            <SplitReveal.Overlay>
              <SplitReveal.Shutter side="top" />
              <SplitReveal.Shutter side="bottom" />
              <SplitReveal.Progress />
            </SplitReveal.Overlay>
          </SplitReveal>
        )}

        {/* Floating Replay Envelope Button (top-left, visible after envelope opens) */}
        {isEnvelopeOpen && !isClosing && !isResetting && !isRSVPModalOpen && (
          <button
            type="button"
            onClick={handleResetEnvelope}
            aria-label={language === "ur" ? "لفافہ دوبارہ بند کریں" : "Close and reset envelope"}
            title={language === "ur" ? "لفافہ دوبارہ بند کریں" : "Close and reset envelope"}
            style={{ top: "max(14px, env(safe-area-inset-top, 14px))" }}
            className="fixed left-3 sm:left-4 z-[100] p-2.5 rounded-full bg-[#2a2422]/70 hover:bg-[#2a2422]/85 backdrop-blur-md border border-[#b59560]/40 text-[#eaddcf] transition-all duration-300 focus:outline-none focus:ring-1 focus:ring-[#b59560]/50 shadow-md active:scale-95"
          >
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
              <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
              <path d="M3 3v5h5" />
            </svg>
          </button>
        )}

        {/* Background Wedding Nasheed Audio */}
        <audio
          ref={audioRef}
          src={invitationConfig.assets.audioTrack || "/audio/nasheed.mp3"}
          loop
          preload="auto"
        />

        {/* Floating Language & Audio Toggles (top-right, shown once preloader finishes) */}
        {!isPreloaderActive && (
          <>
            <LanguageToggle
              language={language}
              onToggle={(newLang) => setLanguage(newLang)}
            />
            <AudioToggle
              isMuted={isAudioMuted}
              onToggle={handleAudioToggle}
            />
          </>
        )}

      {/* Main Responsive Mobile Frame (edge-to-edge on mobile, luxury centered 9:16 card on desktop) */}
      <main
        dir={language === "ur" ? "rtl" : "ltr"}
        className="relative h-[100dvh] max-h-[100dvh] w-full sm:w-auto sm:aspect-[1080/1920] luxury-card-shadow sm:rounded-2xl overflow-hidden flex flex-col justify-center items-center bg-[#ece7df]"
      >
        {/* The Wedding Invitation Card Deck */}
        <div
          className={`relative w-full h-full transition-opacity duration-700 ${
            isEnvelopeOpen ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
          aria-hidden={!isEnvelopeOpen}
        >
          {/* Ambient Flickering Islamic Fanoos Lanterns with candlelight glow */}
          <FanoosLanterns />

          {/* Natural Smooth Scrolling Container */}
          <div
            ref={scrollContainerRef}
            onScroll={handleScroll}
            className={`relative w-full h-full ${
              isRSVPModalOpen ? "overflow-hidden" : "overflow-y-auto"
            } no-scrollbar [overscroll-behavior:contain]`}
            style={{ WebkitOverflowScrolling: isRSVPModalOpen ? "auto" : "touch" }}
          >
            {/* Slide 0: First Page (Hero with Custom Animated Floral Video Background - Pinned so Slide 1 slides on top of it) */}
            <section
              data-slide-index="0"
              className="sticky top-0 z-0 w-full h-[100dvh] shrink-0 overflow-hidden flex flex-col justify-center items-center"
            >
              {/* First Page Animated Background (Anchored to Slide 0) */}
              <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
                {/* Intro Video: Couple rises up smoothly (0s to ~2.2s) */}
                <video
                  ref={introVideoRef}
                  width={1080}
                  height={1920}
                  src={
                    invitationConfig.assets.firstPageIntroVideo ||
                    "/assets/firstpage_intro.mp4"
                  }
                  poster={
                    invitationConfig.assets.firstPagePoster ||
                    "/assets/firstpage_poster.jpg"
                  }
                  muted
                  playsInline
                  preload="auto"
                  disablePictureInPicture
                  disableRemotePlayback
                  onTimeUpdate={handleIntroTimeUpdate}
                  onEnded={handleIntroEnded}
                  className={`absolute inset-0 w-full h-full min-h-full object-cover crisp-media transition-opacity duration-500 ease-in-out ${
                    isVideoIntroEnded || isFirstPageOutro
                      ? "opacity-0 pointer-events-none"
                      : "opacity-100"
                  }`}
                />

                {/* Seamless Loop Video: Couple waving & butterflies fluttering */}
                <video
                  ref={loopVideoRef}
                  width={1080}
                  height={1920}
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
                  className={`absolute inset-0 w-full h-full min-h-full object-cover crisp-media transition-opacity duration-500 ease-in-out ${
                    isVideoIntroEnded && !isFirstPageOutro
                      ? "opacity-100"
                      : "opacity-0 pointer-events-none"
                  }`}
                />

                {/* Outro Video: Couple sinks back down smoothly behind flowers */}
                <video
                  ref={outroVideoRef}
                  width={1080}
                  height={1920}
                  src={
                    invitationConfig.assets.firstPageOutroVideo ||
                    "/assets/firstpage_outro.mp4"
                  }
                  muted
                  playsInline
                  preload="auto"
                  disablePictureInPicture
                  disableRemotePlayback
                  className={`absolute inset-0 w-full h-full min-h-full object-cover crisp-media transition-opacity duration-300 ease-in-out ${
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

              {/* Floating Scroll Indicator on Slide 0 */}
              <AnimatePresence>
                {isEnvelopeOpen && !isClosing && !isFirstPageOutro && activeSlide === 0 && targetSlide === 0 && (
                  <div className="absolute bottom-5 sm:bottom-7 left-0 right-0 z-20 flex justify-center pointer-events-auto">
                    <ScrollIndicator
                      language={language}
                      onClick={() => {
                        haptics.tap();
                        if (!scrollContainerRef.current) return;
                        const clientHeight = scrollContainerRef.current.clientHeight;
                        if (lenisRef.current) {
                          lenisRef.current.scrollTo(clientHeight, { duration: 0.95 });
                        } else {
                          scrollContainerRef.current.scrollTo({ top: clientHeight, behavior: "smooth" });
                        }
                      }}
                    />
                  </div>
                )}
              </AnimatePresence>
            </section>

            {/* Slide 1: Formal Invitation Card (Second Page with background.webp - Glides ON TOP of Slide 0) */}
            <section
              data-slide-index="1"
              className="relative z-10 w-full h-[100dvh] shrink-0 overflow-hidden flex flex-col justify-center items-center"
            >
              <StationeryBackdrop src="/assets/background.webp" priority />
              <div className="relative z-10 w-full h-full flex flex-col justify-center items-center pt-10 pb-10 px-4 sm:px-6">
                <FormalInvitationSection isActive={targetSlide >= 1 || activeSlide >= 1} />
              </div>
            </section>

            {/* Slide 2: Date Section (Save the Date) - only uses required height */}
            <section
              data-slide-index="2"
              className="relative w-full shrink-0 overflow-hidden flex flex-col justify-center items-center py-12 sm:py-16"
            >
              <StationeryBackdrop src="/assets/page.webp" priority />
              <div className="relative z-10 w-full flex flex-col justify-center items-center px-4 sm:px-6">
                <DateSection isActive={targetSlide >= 2 || activeSlide >= 2} />
              </div>
            </section>

            {/* Slide 3: Events Section (The Nikah - with background.webp matching Page 2) */}
            <section
              data-slide-index="3"
              className="relative w-full h-[100dvh] shrink-0 overflow-hidden flex flex-col justify-center items-center"
            >
              <StationeryBackdrop src="/assets/background.webp" />
              <div className="relative z-10 w-full h-full flex flex-col justify-center items-center px-4 sm:px-6">
                <EventsSection isActive={targetSlide >= 3 || activeSlide >= 3} />
              </div>
            </section>

            {/* Slide 4: Venue Section (with page.webp) - only uses required height */}
            <section
              data-slide-index="4"
              className="relative w-full shrink-0 overflow-hidden flex flex-col justify-center items-center py-16 sm:py-24"
            >
              <StationeryBackdrop src="/assets/page.webp" />
              <div className="relative z-10 w-full flex flex-col justify-center items-center px-4 sm:px-6">
                <VenueSection isActive={targetSlide >= 4 || activeSlide >= 4} />
              </div>
            </section>

            {/* Slide 5: RSVP Section (with background.webp matching Page 2 & Page 4) */}
            <section
              data-slide-index="5"
              className="relative w-full h-[100dvh] shrink-0 overflow-hidden flex flex-col justify-center items-center"
            >
              <StationeryBackdrop src="/assets/background.webp" />
              <div className="relative z-10 w-full h-full flex flex-col justify-center items-center px-4 sm:px-6">
                <RSVPSection
                  isActive={targetSlide >= 5 || activeSlide >= 5}
                  whatsappNumber={whatsappNumber}
                  onModalToggle={setIsRSVPModalOpen}
                />
              </div>
            </section>

            {/* Slide 6: Countdown & Closing Section (with page.webp, height as per need) */}
            <section
              data-slide-index="6"
              className="relative w-full shrink-0 overflow-hidden flex flex-col justify-center items-center py-14 sm:py-20 min-h-fit"
            >
              <StationeryBackdrop src="/assets/page.webp" />
              <div className="relative z-10 w-full flex flex-col justify-center items-center px-4 sm:px-6">
                <ClosingSection isActive={targetSlide >= 6 || activeSlide >= 6} />
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* Full-Screen Envelope Intro Scene (Active and revealed when Preloader shutters split open) */}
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
                language={language}
                onStartOpen={handleEnvelopeStartOpen}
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
                  isResettingRef.current = false;

                  // Ensure audio is confirmed stopped and muted
                  setIsAudioMuted(true);
                  if (audioRef.current) {
                    audioRef.current.pause();
                    audioRef.current.currentTime = 0;
                    audioRef.current.muted = true;
                  }

                  if (scrollAnimRef.current) {
                    cancelAnimationFrame(scrollAnimRef.current);
                    scrollAnimRef.current = null;
                  }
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
                  if (lenisRef.current) {
                    lenisRef.current.scrollTo(0, { immediate: true });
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
    </LanguageProvider>
  );
}
