"use client";

import React, { useCallback, useRef, useState, useEffect } from "react";
import Image from "next/image";
import { motion, useInView, useReducedMotion } from "motion/react";
import { invitationConfig } from "@/lib/invitation-config";
import DecorativeDivider from "@/components/ui/DecorativeDivider";

interface VenueSectionProps {
  isActive?: boolean;
}

export default function VenueSection({ isActive = true }: VenueSectionProps) {
  const { venue } = invitationConfig;
  const sectionRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });
  const [hasTriggered, setHasTriggered] = useState(false);

  useEffect(() => {
    if (isActive || isInView) {
      setHasTriggered(true);
    }
  }, [isActive, isInView]);

  const isRevealed = Boolean(shouldReduceMotion || hasTriggered || isActive || isInView);

  // Full address + tap-to-copy support
  const fullAddress = `${venue.address}, ${venue.cityState}`;
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = useCallback(async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(fullAddress);
      } else {
        // Fallback for older browsers / non-secure contexts
        const textarea = document.createElement("textarea");
        textarea.value = fullAddress;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable — do nothing rather than interrupt the moment
    }
  }, [fullAddress]);

  // Google Maps embed for the venue (no API key required) — used as fallback
  const mapQuery = encodeURIComponent(
    `${venue.name}, ${venue.address}, ${venue.cityState}`
  );
  const mapEmbedUrl = `https://maps.google.com/maps?q=${mapQuery}&output=embed`;

  // Custom Mapbox static map (styled to blend with the stationery).
  // Requires a public token in NEXT_PUBLIC_MAPBOX_TOKEN; otherwise the
  // Google Maps embed above is used as a graceful fallback.
  const mapboxToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;
  const mapboxStyle =
    process.env.NEXT_PUBLIC_MAPBOX_STYLE || "mapbox/dark-v11";
  const mapbox = venue.mapbox;
  const mapboxImageUrl =
    mapboxToken && mapbox
      ? `https://api.mapbox.com/styles/v1/${mapboxStyle}/static/pin-l+8C6F3D(${mapbox.coordinates.lng},${mapbox.coordinates.lat})/${mapbox.coordinates.lng},${mapbox.coordinates.lat},${mapbox.zoom},0,0/720x360@2x?access_token=${mapboxToken}&attribution=false&logo=false`
      : null;

  return (
    <div
      ref={sectionRef}
      className="flex flex-col items-center justify-center w-full text-center px-4 select-none"
    >
      {/* 1. Header - styled exactly like the "THE NIKAH / A Blessed Beginning" headers, with the venue emblem just before the title */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
        transition={{ duration: 0.75, delay: 0.08, ease: [0.25, 0.1, 0.25, 1] }}
        className="flex flex-col items-center justify-center text-center w-full"
      >
        <span className="font-sans text-[10px] sm:text-[11px] tracking-[0.32em] uppercase text-[#8c6f3d] font-semibold block mb-1.5 drop-shadow-[0_1px_0.5px_rgba(255,255,255,0.85)]">
          Destination &amp; Setting
        </span>
        <h2 className="font-serif text-[clamp(1.75rem,5.8vw,2.4rem)] text-[#231510] font-normal tracking-wide letterpress-text leading-tight">
          The Venue
        </h2>
      </motion.div>

      {/* 2. Decorative Gold Hairline Divider */}
      <motion.div
        initial={{ opacity: 0, scaleX: 0 }}
        animate={isRevealed ? { opacity: 1, scaleX: 1 } : { opacity: 0, scaleX: 0 }}
        transition={{ duration: 0.65, delay: 0.22, ease: [0.25, 0.1, 0.25, 1] }}
        className="my-1 origin-center flex justify-center w-full"
      >
        <DecorativeDivider variant="diamond" className="my-0" />
      </motion.div>

      {/* 3. Venue Name - sitting directly on the stationery paper */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
        transition={{ duration: 0.7, delay: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
        className="w-full max-w-[340px] sm:max-w-[390px] mx-auto"
      >
        <h3 className="font-serif text-xl sm:text-2xl text-[#231510] font-medium tracking-wide letterpress-text leading-tight">
          {venue.name}
        </h3>
      </motion.div>

      {/* 4. Custom Mapbox map - frame pressed into the paper with a debossed gold hairline border */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
        transition={{ duration: 0.75, delay: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
        className="relative w-full max-w-[340px] sm:max-w-[390px] mx-auto mt-3 rounded-2xl border border-[#b59560]/35 bg-[#2a1d17]/[0.025] p-1.5 shadow-[inset_0_1.5px_3px_rgba(42,29,23,0.14),inset_0_-1px_1.5px_rgba(255,255,255,0.75),0_1px_1.5px_rgba(255,255,255,0.85)]"
      >
        {/* Inner concentric deboss hairline frame, printed over the map edges */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-[4px] rounded-[13px] border border-[#b59560]/25 z-10"
        />
        {mapboxImageUrl ? (
          /* Custom Mapbox map, tinted to blend into the paper; tap opens directions */
          <a
            href={venue.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open directions to ${venue.name}`}
            className="block w-full"
          >
            <Image
              src={mapboxImageUrl}
              alt={`Map showing the location of ${venue.name}`}
              width={720}
              height={360}
              quality={90}
              className="map-paper w-full h-[150px] sm:h-[170px] object-cover rounded-xl block"
            />
          </a>
        ) : (
          /* Fallback: Google Maps embed (used until a Mapbox token is configured) */
          <iframe
            src={mapEmbedUrl}
            title={`Map showing the location of ${venue.name}`}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-[150px] sm:h-[170px] rounded-xl border-0 block"
          />
        )}
      </motion.div>

      {/* 5. Address - tap to copy, with a subtle letterpress hint */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
        transition={{ duration: 0.7, delay: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        className="w-full max-w-[340px] sm:max-w-[390px] mx-auto mt-3.5"
      >
        <button
          type="button"
          onClick={handleCopyAddress}
          aria-label={`Copy address: ${fullAddress}`}
          className="group mx-auto flex flex-col items-center gap-1 cursor-pointer active:scale-[0.98] transition-transform duration-200"
        >
          <span className="font-sans text-[11px] sm:text-xs text-[#4e3a33] tracking-wide paper-ink-text leading-snug">
            {venue.address}
          </span>
          <span className="font-sans text-[11px] sm:text-xs text-[#755f56] tracking-wide paper-ink-text leading-snug">
            {venue.cityState}
          </span>
          <span
            className={`inline-flex items-center gap-1 mt-1 px-2.5 py-0.5 rounded-full border transition-colors duration-300 text-[8.5px] font-sans uppercase tracking-[0.18em] font-semibold ${
              copied
                ? "border-[#b59560]/60 text-[#8c6f3d] bg-[#b59560]/10"
                : "border-[#b59560]/30 text-[#8c6f3d]/80 group-hover:border-[#b59560]/50 group-hover:text-[#8c6f3d]"
            }`}
          >
            {copied ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="9"
                height="9"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="9"
                height="9"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
                <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
              </svg>
            )}
            {copied ? "Address Copied" : "Tap to copy"}
          </span>
        </button>
      </motion.div>
    </div>
  );
}
