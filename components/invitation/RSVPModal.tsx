"use client";

import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import DecorativeDivider from "@/components/ui/DecorativeDivider";
import GoldenConfetti from "@/components/ui/GoldenConfetti";
import { invitationConfig } from "@/lib/invitation-config";
import { useLanguage } from "@/lib/language-context";
import { translations } from "@/lib/translations";
import { haptics } from "@/lib/haptics";
import { fetchQuestionsFromBackend, submitRSVPToBackend, BackendQuestion } from "@/lib/api";

interface RSVPModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export interface RSVPData {
  familySide: string;
  attending: string;
  guestName: string;
  submittedAt: string;
}

const FAMILY_SIDE_OPTIONS = [
  {
    id: "bride",
    label: "Bride's Side",
    subtitle: "Shaikh Family",
    icon: "/assets/bride.webp",
  },
  {
    id: "groom",
    label: "Groom's Side",
    subtitle: "Khan Family",
    icon: "/assets/groom.webp",
  },
  {
    id: "both",
    label: "Both / Dear Friends",
    subtitle: "Blessing both families",
    icon: "/assets/friends.webp",
  },
];

const ATTENDANCE_OPTIONS = [
  {
    id: "yes",
    label: "Insha'Allah, Joyfully Attending",
    subtitle: "We will be there to celebrate with you",
    icon: "/assets/dua.webp",
  },
  {
    id: "no",
    label: "Warm Wishes from Afar",
    subtitle: "Unable to attend, but keeping you in our Duas",
    icon: "/assets/afar.webp",
  },
];

export default function RSVPModal({
  isOpen,
  onClose,
  onSuccess,
}: RSVPModalProps) {
  const { language } = useLanguage();
  const isUrdu = language === "ur";
  const t = translations[language].rsvp.modal;

  const [step, setStep] = useState<number>(1);
  const [familySide, setFamilySide] = useState<string>("");
  const [attending, setAttending] = useState<string>("");
  const [guestName, setGuestName] = useState<string>("");
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [nameError, setNameError] = useState<string>("");
  const [confettiTrigger, setConfettiTrigger] = useState<number>(0);
  const [mounted, setMounted] = useState(false);
  const [backendQuestions, setBackendQuestions] = useState<BackendQuestion[] | null>(null);

  useEffect(() => {
    setMounted(true);
    fetchQuestionsFromBackend().then((qs) => {
      if (qs && qs.length > 0) {
        setBackendQuestions(qs);
      }
    });
  }, []);

  const q1 = backendQuestions?.find((q) => q.step_number === 1 || q.slug === "family_side");
  const q2 = backendQuestions?.find((q) => q.step_number === 2 || q.slug === "attending");
  const q3 = backendQuestions?.find((q) => q.step_number === 3 || q.slug === "guest_name");

  const q1Eyebrow = q1 ? (isUrdu ? q1.eyebrow_ur : q1.eyebrow_en) : t.step1Eyebrow;
  const q1Title = q1 ? (isUrdu ? q1.title_ur : q1.title_en) : t.step1Title;

  const q2Eyebrow = q2 ? (isUrdu ? q2.eyebrow_ur : q2.eyebrow_en) : t.step2Eyebrow;
  const q2Title = q2 ? (isUrdu ? q2.title_ur : q2.title_en) : t.step2Title;

  const q3Eyebrow = q3 ? (isUrdu ? q3.eyebrow_ur : q3.eyebrow_en) : t.step3Eyebrow;
  const q3Title = q3 ? (isUrdu ? q3.title_ur : q3.title_en) : t.step3Title;
  const q3Subtitle = q3 ? (isUrdu ? (q3.subtitle_ur || "") : (q3.subtitle_en || "")) : t.step3Subtitle;
  const q3Placeholder = q3 ? (isUrdu ? (q3.placeholder_ur || t.namePlaceholder) : (q3.placeholder_en || t.namePlaceholder)) : t.namePlaceholder;
  const q3Error = q3 ? (isUrdu ? (q3.error_message_ur || t.nameError) : (q3.error_message_en || t.nameError)) : t.nameError;

  const activeFamilyOptions = q1 && q1.options.length > 0
    ? q1.options.map((opt) => ({
        id: opt.option_key,
        label: isUrdu ? opt.label_ur : opt.label_en,
        subtitle: isUrdu ? (opt.subtitle_ur || "") : (opt.subtitle_en || ""),
        icon: opt.icon || "/assets/bride.webp",
      }))
    : [
        {
          id: "bride",
          label: t.sides.bride.label,
          subtitle: t.sides.bride.subtitle,
          icon: "/assets/bride.webp",
        },
        {
          id: "groom",
          label: t.sides.groom.label,
          subtitle: t.sides.groom.subtitle,
          icon: "/assets/groom.webp",
        },
        {
          id: "both",
          label: t.sides.both.label,
          subtitle: t.sides.both.subtitle,
          icon: "/assets/friends.webp",
        },
      ];

  const activeAttendanceOptions = q2 && q2.options.length > 0
    ? q2.options.map((opt) => ({
        id: opt.option_key,
        label: isUrdu ? opt.label_ur : opt.label_en,
        subtitle: isUrdu ? (opt.subtitle_ur || "") : (opt.subtitle_en || ""),
        icon: opt.icon || "/assets/dua.webp",
      }))
    : [
        {
          id: "yes",
          label: t.attendance.yes.label,
          subtitle: t.attendance.yes.subtitle,
          icon: "/assets/dua.webp",
        },
        {
          id: "no",
          label: t.attendance.no.label,
          subtitle: t.attendance.no.subtitle,
          icon: "/assets/afar.webp",
        },
      ];

  // Load existing response if available and trigger confetti on open if already submitted
  useEffect(() => {
    if (isOpen) {
      try {
        const saved = localStorage.getItem("nikah_rsvp_response");
        if (saved) {
          const parsed: RSVPData = JSON.parse(saved);
          setFamilySide(parsed.familySide || "");
          setAttending(parsed.attending || "");
          setGuestName(parsed.guestName || "");
          setIsSubmitted(true);
          setConfettiTrigger((prev) => prev + 1);
        } else {
          setIsSubmitted(false);
          setStep(1);
        }
      } catch {
        // localStorage not accessible
      }
    }
  }, [isOpen]);

  // Prevent background scroll when modal is active
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      document.body.style.touchAction = "none";
    } else {
      document.body.style.overflow = "";
      document.body.style.touchAction = "";
    }
    return () => {
      document.body.style.overflow = "";
      document.body.style.touchAction = "";
    };
  }, [isOpen]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const handleSelectSide = (id: string) => {
    haptics.tap();
    setFamilySide(id);
    setStep(2);
  };

  const handleSelectAttending = (id: string) => {
    haptics.tap();
    setAttending(id);
    setStep(3);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) {
      setNameError(q3Error);
      return;
    }

    // Celebratory haptic pulse on mobile
    haptics.success();

    const payload: RSVPData = {
      familySide,
      attending,
      guestName: guestName.trim(),
      submittedAt: new Date().toISOString(),
    };

    // Save to local storage for instant offline resilience
    try {
      localStorage.setItem("nikah_rsvp_response", JSON.stringify(payload));
    } catch {
      // Ignored if storage is blocked
    }

    // Submit to PostgreSQL backend in background
    submitRSVPToBackend({
      guest_name: guestName.trim(),
      family_side: familySide,
      attending,
      answers: {
        familySide,
        attending,
        guestName: guestName.trim(),
        submittedAt: payload.submittedAt,
      },
    }).catch((err) => {
      console.warn("Could not reach backend, stored locally:", err);
    });

    setIsSubmitted(true);
    setConfettiTrigger((prev) => prev + 1);
    if (onSuccess) onSuccess();
  };

  const handleReset = () => {
    setStep(1);
    setIsSubmitted(false);
  };

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          onKeyDown={(e) => e.stopPropagation()}
          onWheel={(e) => e.stopPropagation()}
          onTouchMove={(e) => e.stopPropagation()}
          className="fixed inset-0 z-[99999] flex items-center justify-center px-3 sm:px-4 py-4 overflow-y-auto select-none"
        >
          {/* Backdrop: warm atmospheric espresso shadow with soft gold glow */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#120a06]/80 backdrop-blur-md transition-opacity"
          />

        {/* Shimmering Golden Confetti Celebration (bursts every time JazakAllahu Khayran screen is shown) */}
        {isSubmitted && (
          <GoldenConfetti key={`confetti-${confettiTrigger}`} />
        )}

        {/* Modal Card: Real stationery paper backdrop, debossed gold hairline borders, and letterpress depth */}
        <motion.div
          dir={isUrdu ? "rtl" : "ltr"}
          initial={{ opacity: 0, scale: 0.93, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.93, y: 16 }}
          transition={{ duration: 0.32, ease: [0.25, 0.1, 0.25, 1] }}
          className="relative w-full max-w-[430px] rounded-3xl overflow-hidden border-[1.5px] border-[#b59560]/50 shadow-[0_25px_65px_-12px_rgba(18,10,6,0.7),0_0_35px_rgba(181,149,96,0.2),inset_0_1px_2px_rgba(255,255,255,0.95)] z-10 text-center my-auto bg-[#faf7f2]"
        >
          {/* Authentic cotton paper texture backdrop */}
          <div className="absolute inset-0 pointer-events-none z-0">
            <Image
              src="/assets/page.webp"
              alt="Stationery Card Texture"
              fill
              quality={90}
              className="object-cover opacity-90 crisp-media"
            />
          </div>

          {/* Dual concentric gold hairline frames */}
          <span
            aria-hidden="true"
            className="absolute inset-[6px] rounded-[20px] border border-[#b59560]/40 pointer-events-none z-10"
          />
          <span
            aria-hidden="true"
            className="absolute inset-[10px] rounded-[16px] border border-[#b59560]/20 pointer-events-none z-10"
          />

          {/* Content container */}
          <div className="relative z-10 px-5 sm:px-7 py-5 sm:py-6 flex flex-col items-center">
            {/* Top Navigation Bar: Back & Close */}
            <div className="flex items-center justify-between w-full mb-2">
              {step > 1 && !isSubmitted ? (
                <button
                  type="button"
                  onClick={() => setStep((prev) => prev - 1)}
                  className={`group flex items-center gap-1.5 text-[10px] sm:text-[11px] ${
                    isUrdu ? "font-urdu text-[11.5px] leading-none" : "font-sans tracking-[0.2em] uppercase font-medium"
                  } text-[#8c6f3d] hover:text-[#422e12] transition-all py-1.5 px-3 rounded-full bg-[#2a1d17]/[0.035] hover:bg-[#2a1d17]/[0.07] border border-[#b59560]/40 shadow-2xs active:scale-95`}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={`text-[#9c7c44] ${isUrdu ? "rotate-180 group-hover:translate-x-0.5" : "group-hover:-translate-x-0.5"} transition-transform drop-shadow-[0_1px_0.5px_rgba(255,255,255,0.8)]`}
                  >
                    <polyline points="15 18 9 12 15 6" />
                  </svg>
                  <span className="paper-ink-text drop-shadow-[0_1px_0.5px_rgba(255,255,255,0.8)]">
                    {t.backButton}
                  </span>
                </button>
              ) : (
                <div className="w-16" />
              )}

              {/* Center delicate diamond crest */}
              <div className="w-2 h-2 rotate-45 border border-[#b59560]/50 bg-[#b59560]/25" />

              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="w-8 h-8 rounded-full flex items-center justify-center text-[#6e564c] hover:text-[#231510] bg-[#2a1d17]/[0.035] hover:bg-[#2a1d17]/[0.08] border border-[#b59560]/40 transition-all active:scale-95 shadow-2xs"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="drop-shadow-[0_1px_0.5px_rgba(255,255,255,0.8)]"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            {/* Step Contents */}
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.div
                  key={`step-${step}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24, ease: "easeOut" }}
                  className="w-full flex flex-col items-center"
                >
                  {/* STEP 1: Side of Family */}
                  {step === 1 && (
                    <div className="w-full flex flex-col items-center">
                      <span
                        className={`${
                          isUrdu ? "font-urdu text-[11px] sm:text-[12px] leading-tight" : "font-sans text-[10px] tracking-[0.32em] uppercase font-semibold"
                        } text-[#8c6f3d] mb-1 drop-shadow-[0_1px_0.5px_rgba(255,255,255,0.85)]`}
                      >
                        {q1Eyebrow}
                      </span>
                      <h3
                        className={`${
                          isUrdu ? "font-urdu text-[clamp(1.2rem,4vw,1.55rem)] leading-loose" : "font-serif text-[clamp(1.45rem,4.8vw,1.8rem)] font-normal tracking-wide leading-snug"
                        } text-[#231510] letterpress-text`}
                      >
                        {q1Title}
                      </h3>

                      <DecorativeDivider variant="diamond" className="my-2.5 origin-center" />

                      <p
                        className={`${
                          isUrdu ? "font-urdu text-[11px] sm:text-[11.5px] leading-relaxed text-[#6b625d]" : "font-serif italic text-xs text-[#5c443b]"
                        } mb-4 paper-ink-text`}
                      >
                        {isUrdu ? "براہِ کرم ایک اختیار منتخب فرمائیں" : "Please tap an option below"}
                      </p>

                      <div className="w-full space-y-2.5">
                        {activeFamilyOptions.map((opt) => {
                          const isSelected = familySide === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => handleSelectSide(opt.id)}
                              className={`group relative w-full flex items-center justify-between p-3.5 sm:p-4 rounded-2xl ${
                                isUrdu ? "text-right" : "text-left"
                              } transition-all duration-300 active:scale-[0.99] min-h-[74px] sm:min-h-[78px] overflow-hidden ${
                                isSelected
                                  ? "bg-gradient-to-r from-[#b59560]/18 via-[#b59560]/10 to-[#c8a568]/18 border-[1.8px] border-[#b59560] shadow-[0_0_16px_rgba(181,149,96,0.28),inset_0_1.5px_2px_rgba(255,255,255,0.9),0_2px_6px_rgba(42,29,23,0.06)] scale-[1.01]"
                                  : "bg-[#2a1d17]/[0.025] hover:bg-[#2a1d17]/[0.05] border border-[#b59560]/35 hover:border-[#b59560]/75 shadow-[inset_0_1.5px_2px_rgba(42,29,23,0.06),0_1px_1.5px_rgba(255,255,255,0.85)]"
                              }`}
                            >
                              {/* Inner deboss hairline */}
                              <span
                                aria-hidden="true"
                                className={`absolute inset-[3px] rounded-[13px] border pointer-events-none transition-colors duration-300 ${
                                  isSelected ? "border-[#b59560]/45" : "border-[#b59560]/20"
                                }`}
                              />

                              <div className="flex items-center gap-3.5 relative z-10">
                                <div className="relative w-14 h-14 sm:w-16 sm:h-16 shrink-0 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                                  <Image
                                    src={opt.icon}
                                    alt={opt.label}
                                    width={64}
                                    height={64}
                                    className="w-full h-full object-contain drop-shadow-[0_2px_4px_rgba(0,0,0,0.1)]"
                                  />
                                </div>
                                <div>
                                  <h4
                                    className={`${
                                      isUrdu ? "font-urdu text-[13.5px] sm:text-[14.5px]" : "font-serif text-[15px] sm:text-base"
                                    } font-medium leading-tight ${
                                      isSelected
                                        ? "text-[#1d120c] font-semibold letterpress-text drop-shadow-[0_1px_0.5px_rgba(255,255,255,0.8)]"
                                        : "text-[#231510] letterpress-text"
                                    }`}
                                  >
                                    {opt.label}
                                  </h4>
                                  <p
                                    className={`${
                                      isUrdu
                                        ? "font-urdu text-[10px] sm:text-[10.5px] text-[#6b625d]"
                                        : isSelected
                                        ? "font-sans text-[11px] sm:text-xs text-[#7a5e30] font-medium"
                                        : "font-sans text-[11px] sm:text-xs text-[#755f56]"
                                    } mt-0.5 tracking-wide paper-ink-text`}
                                  >
                                    {opt.subtitle}
                                  </p>
                                </div>
                              </div>

                              {/* Selection Indicator */}
                              <div
                                className={`w-6 h-6 rounded-full border flex items-center justify-center transition-all duration-300 relative z-10 ${
                                  isSelected
                                    ? "border-[#9c7c44] bg-[#9c7c44] text-white shadow-[0_0_10px_rgba(156,124,68,0.4),0_1px_2px_rgba(0,0,0,0.15)] scale-105"
                                    : "border-[#b59560]/40 group-hover:border-[#b59560]/80 bg-white/60"
                                }`}
                              >
                                {isSelected ? (
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="13"
                                    height="13"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="3.2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="drop-shadow-[0_1px_0.5px_rgba(0,0,0,0.2)]"
                                  >
                                    <polyline points="20 6 9 17 4 12" />
                                  </svg>
                                ) : (
                                  <div className="w-1.5 h-1.5 rounded-full bg-[#b59560]/30 group-hover:bg-[#b59560]/60 transition-colors" />
                                )}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* STEP 2: Attendance */}
                  {step === 2 && (
                    <div className="w-full flex flex-col items-center">
                      <span
                        className={`${
                          isUrdu ? "font-urdu text-[11px] sm:text-[12px] leading-tight" : "font-sans text-[10px] tracking-[0.32em] uppercase font-semibold"
                        } text-[#8c6f3d] mb-1 drop-shadow-[0_1px_0.5px_rgba(255,255,255,0.85)]`}
                      >
                        {q2Eyebrow}
                      </span>
                      <h3
                        className={`${
                          isUrdu ? "font-urdu text-[clamp(1.2rem,4vw,1.55rem)] leading-loose" : "font-serif text-[clamp(1.45rem,4.8vw,1.8rem)] font-normal tracking-wide leading-snug"
                        } text-[#231510] letterpress-text`}
                      >
                        {q2Title}
                      </h3>

                      <DecorativeDivider variant="diamond" className="my-2.5 origin-center" />

                      <p
                        className={`${
                          isUrdu ? "font-urdu text-[11px] sm:text-[11.5px] leading-relaxed text-[#6b625d]" : "font-serif italic text-xs text-[#5c443b]"
                        } mb-4 paper-ink-text`}
                      >
                        {isUrdu ? "براہِ کرم اپنی دستیابی کی تصدیق فرمائیں" : "Please select your attendance status"}
                      </p>

                      <div className="w-full space-y-2.5">
                        {activeAttendanceOptions.map((opt) => {
                          const isSelected = attending === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => handleSelectAttending(opt.id)}
                              className={`group relative w-full flex items-center justify-between p-3.5 sm:p-4 rounded-2xl ${
                                isUrdu ? "text-right" : "text-left"
                              } transition-all duration-300 active:scale-[0.99] min-h-[74px] sm:min-h-[78px] overflow-hidden ${
                                isSelected
                                  ? "bg-gradient-to-r from-[#b59560]/18 via-[#b59560]/10 to-[#c8a568]/18 border-[1.8px] border-[#b59560] shadow-[0_0_16px_rgba(181,149,96,0.28),inset_0_1.5px_2px_rgba(255,255,255,0.9),0_2px_6px_rgba(42,29,23,0.06)] scale-[1.01]"
                                  : "bg-[#2a1d17]/[0.025] hover:bg-[#2a1d17]/[0.05] border border-[#b59560]/35 hover:border-[#b59560]/75 shadow-[inset_0_1.5px_2px_rgba(42,29,23,0.06),0_1px_1.5px_rgba(255,255,255,0.85)]"
                              }`}
                            >
                              {/* Inner deboss hairline */}
                              <span
                                aria-hidden="true"
                                className={`absolute inset-[3px] rounded-[13px] border pointer-events-none transition-colors duration-300 ${
                                  isSelected ? "border-[#b59560]/45" : "border-[#b59560]/20"
                                }`}
                              />

                              <div className="flex items-center gap-3.5 relative z-10">
                                <div className="relative w-14 h-14 sm:w-16 sm:h-16 shrink-0 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                                  <Image
                                    src={opt.icon}
                                    alt={opt.label}
                                    width={64}
                                    height={64}
                                    className="w-full h-full object-contain drop-shadow-[0_2px_4px_rgba(0,0,0,0.1)]"
                                  />
                                </div>
                                <div>
                                  <h4
                                    className={`${
                                      isUrdu ? "font-urdu text-[13.5px] sm:text-[14.5px]" : "font-serif text-[15px] sm:text-base"
                                    } font-medium leading-tight ${
                                      isSelected
                                        ? "text-[#1d120c] font-semibold letterpress-text drop-shadow-[0_1px_0.5px_rgba(255,255,255,0.8)]"
                                        : "text-[#231510] letterpress-text"
                                    }`}
                                  >
                                    {opt.label}
                                  </h4>
                                  <p
                                    className={`${
                                      isUrdu
                                        ? "font-urdu text-[10px] sm:text-[10.5px] text-[#6b625d]"
                                        : isSelected
                                        ? "font-sans text-[11px] sm:text-xs text-[#7a5e30] font-medium"
                                        : "font-sans text-[11px] sm:text-xs text-[#755f56]"
                                    } mt-0.5 tracking-wide paper-ink-text`}
                                  >
                                    {opt.subtitle}
                                  </p>
                                </div>
                              </div>

                              {/* Selection Indicator */}
                              <div
                                className={`w-6 h-6 rounded-full border flex items-center justify-center transition-all duration-300 relative z-10 ${
                                  isSelected
                                    ? "border-[#9c7c44] bg-[#9c7c44] text-white shadow-[0_0_10px_rgba(156,124,68,0.4),0_1px_2px_rgba(0,0,0,0.15)] scale-105"
                                    : "border-[#b59560]/40 group-hover:border-[#b59560]/80 bg-white/60"
                                }`}
                              >
                                {isSelected ? (
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="13"
                                    height="13"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="3.2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="drop-shadow-[0_1px_0.5px_rgba(0,0,0,0.2)]"
                                  >
                                    <polyline points="20 6 9 17 4 12" />
                                  </svg>
                                ) : (
                                  <div className="w-1.5 h-1.5 rounded-full bg-[#b59560]/30 group-hover:bg-[#b59560]/60 transition-colors" />
                                )}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* STEP 3: Guest Name ONLY (Final Step) */}
                  {step === 3 && (
                    <form onSubmit={handleSubmit} className="w-full flex flex-col items-center">
                      <span
                        className={`${
                          isUrdu ? "font-urdu text-[11px] sm:text-[12px] leading-tight" : "font-sans text-[10px] tracking-[0.32em] uppercase font-semibold"
                        } text-[#8c6f3d] mb-1 drop-shadow-[0_1px_0.5px_rgba(255,255,255,0.85)]`}
                      >
                        {q3Eyebrow}
                      </span>
                      <h3
                        className={`${
                          isUrdu ? "font-urdu text-[clamp(1.2rem,4vw,1.55rem)] leading-loose" : "font-serif text-[clamp(1.45rem,4.8vw,1.8rem)] font-normal tracking-wide letterpress-text leading-snug"
                        } text-[#231510] letterpress-text`}
                      >
                        {q3Title}
                      </h3>

                      <DecorativeDivider variant="diamond" className="my-2.5 origin-center" />

                      <p
                        className={`${
                          isUrdu ? "font-urdu text-[11px] sm:text-[11.5px] leading-relaxed text-[#6b625d]" : "font-serif italic text-xs text-[#5c443b]"
                        } mb-5 paper-ink-text`}
                      >
                        {q3Subtitle}
                      </p>

                      <div className="w-full text-center mb-6">
                        <label
                          htmlFor="rsvp-name"
                          className={`block ${
                            isUrdu ? "font-urdu text-[12px] leading-tight mb-1" : "text-[10.5px] sm:text-xs font-sans tracking-[0.24em] uppercase mb-2 font-semibold"
                          } text-[#342621] paper-ink-text`}
                        >
                          {isUrdu ? "آپ کا مکمل نام / فیملی کا نام" : "YOUR FULL NAME / FAMILY NAME"} <span className="text-[#a83232]">*</span>
                        </label>
                        <input
                          id="rsvp-name"
                          type="text"
                          dir={isUrdu ? "rtl" : "ltr"}
                          autoFocus
                          required
                          value={guestName}
                          onChange={(e) => {
                            setGuestName(e.target.value);
                            if (nameError) setNameError("");
                          }}
                          onKeyDown={(e) => {
                            e.stopPropagation();
                          }}
                          placeholder={q3Placeholder}
                          className={`w-full px-5 py-3.5 text-base sm:text-lg ${
                            isUrdu ? "font-urdu" : "font-serif"
                          } text-[#231510] placeholder:text-[#8c6f3d]/45 placeholder:font-serif placeholder:italic rounded-2xl bg-[#2a1d17]/[0.025] hover:bg-[#2a1d17]/[0.045] focus:bg-white/95 border-[1.5px] border-[#b59560]/45 focus:border-[#b59560] focus:ring-3 focus:ring-[#b59560]/20 shadow-[inset_0_2px_4px_rgba(42,29,23,0.08),0_1px_1.5px_rgba(255,255,255,0.9)] transition-all outline-none text-center`}
                        />
                        {nameError && (
                          <p className={`text-[#a83232] text-xs mt-2 ${isUrdu ? "font-urdu" : "font-sans"}`}>{nameError}</p>
                        )}
                      </div>

                      {/* Letterpress luxury Submit button */}
                      <button
                        type="submit"
                        className="group relative inline-flex items-center justify-center gap-2.5 w-full max-w-[280px] mx-auto py-3.5 px-8 rounded-full text-xs sm:text-[13px] font-sans tracking-[0.22em] uppercase font-semibold text-[#2a1d17] hover:text-[#110905] bg-[#2a1d17]/[0.035] hover:bg-[#2a1d17]/[0.065] border-[1.5px] border-[#b59560] hover:border-[#c8a568] shadow-[0_0_8px_rgba(181,149,96,0.25),inset_0_1.5px_3px_rgba(42,29,23,0.14),inset_0_-1px_1.5px_rgba(255,255,255,0.8),0_1px_1.5px_rgba(255,255,255,0.9)] hover:shadow-[0_0_16px_rgba(181,149,96,0.4),inset_0_1px_2px_rgba(42,29,23,0.1),0_1px_1.5px_rgba(255,255,255,0.95)] transition-all duration-300 active:scale-[0.98]"
                      >
                        <span
                          aria-hidden="true"
                          className="absolute inset-[3px] rounded-full border border-[#b59560]/50 pointer-events-none group-hover:border-[#b59560]/85 transition-colors duration-300"
                        />
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="text-[#9c7c44] group-hover:scale-110 transition-transform duration-300 drop-shadow-[0_1px_0.5px_rgba(255,255,255,0.7)]"
                        >
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                        <span
                          className={`${
                            isUrdu ? "font-urdu text-[13px] sm:text-[14px] leading-tight tracking-normal font-normal" : "paper-ink-text"
                          } drop-shadow-[0_1px_0.5px_rgba(255,255,255,0.8)]`}
                        >
                          {t.submitButton}
                        </span>
                      </button>
                    </form>
                  )}
                </motion.div>
              ) : (
                /* CONFIRMATION / THANK YOU SCREEN */
                <motion.div
                  key="step-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="w-full flex flex-col items-center py-2"
                >
                  {/* Decorative crescent/star gold seal */}
                  <div className="w-12 h-12 rounded-full bg-[#2a1d17]/[0.035] border-[1.5px] border-[#b59560] flex items-center justify-center mb-3 text-[#9c7c44] shadow-[0_0_12px_rgba(181,149,96,0.2),inset_0_1px_2px_rgba(42,29,23,0.1)]">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="drop-shadow-[0_1px_0.5px_rgba(255,255,255,0.8)]"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>

                  <span
                    className={`${
                      isUrdu ? "font-urdu text-[11.5px] sm:text-[12.5px] leading-tight" : "font-sans text-[10px] sm:text-[10.5px] tracking-[0.32em] uppercase font-semibold"
                    } text-[#8c6f3d] block mb-1 drop-shadow-[0_1px_0.5px_rgba(255,255,255,0.85)]`}
                  >
                    {isUrdu ? "الحمد للہ" : "ALHAMDULILLAH"}
                  </span>

                  <h3
                    className={`${
                      isUrdu ? "font-urdu text-[clamp(1.4rem,4.5vw,1.9rem)] leading-loose" : "font-serif text-[clamp(1.6rem,5vw,2.1rem)] font-normal tracking-wide leading-tight"
                    } text-[#231510] letterpress-text mb-2`}
                  >
                    {t.confirmationTitle}
                  </h3>

                  <p
                    className={`${
                      isUrdu ? "font-urdu text-sm sm:text-base leading-loose" : "font-serif italic text-sm sm:text-base leading-snug"
                    } text-[#4a352c] mb-6 paper-ink-text`}
                  >
                    {isUrdu ? `${t.confirmationSubtitle} شکریہ، ` : "Thank you, "}
                    <strong className="font-semibold text-[#231510]">{guestName}</strong>!
                  </p>

                  {/* Actions: Return to Invitation or Update */}
                  <div className="w-full space-y-3">
                    <button
                      type="button"
                      onClick={onClose}
                      className={`group relative inline-flex items-center justify-center gap-2.5 w-full py-3.5 px-6 rounded-full text-xs sm:text-[13px] ${
                        isUrdu
                          ? "font-urdu text-[13.5px] sm:text-[14.5px] leading-tight font-bold"
                          : "font-sans tracking-[0.2em] uppercase font-bold"
                      } text-[#1a0f08] bg-gradient-to-r from-[#9c793f] via-[#c9a665] to-[#9c793f] border-[1.5px] border-[#fae8c8] ring-1 ring-[#8c6f3d]/50 shadow-[0_4px_16px_rgba(156,121,63,0.35)] hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer`}
                    >
                      <span
                        aria-hidden="true"
                        className="absolute inset-[3px] rounded-full border border-[#fef3db]/60 pointer-events-none"
                      />
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="text-[#20130b]"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      <span className="relative z-10 drop-shadow-[0_0.5px_0.5px_rgba(255,255,255,0.4)]">
                        {isUrdu ? "دعوت نامہ دیکھیں" : "Back to Invitation"}
                      </span>
                    </button>

                    <div className="flex justify-center w-full pt-0.5">
                      <button
                        type="button"
                        onClick={handleReset}
                        className={`py-2 px-5 rounded-full ${
                          isUrdu ? "font-urdu text-[11px] leading-tight" : "text-[11px] font-sans tracking-wider uppercase font-medium"
                        } text-[#755f56] hover:text-[#231510] bg-[#2a1d17]/[0.035] hover:bg-[#2a1d17]/[0.07] border border-[#b59560]/35 transition-colors cursor-pointer`}
                      >
                        {t.changeResponse}
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    )}
  </AnimatePresence>,
  document.body
);
}
