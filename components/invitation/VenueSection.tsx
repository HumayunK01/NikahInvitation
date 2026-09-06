"use client";

import React, { useCallback, useState, useEffect } from "react";
import Image from "next/image";
import { invitationConfig } from "@/lib/invitation-config";
import DecorativeDivider from "@/components/ui/DecorativeDivider";
import { useLanguage } from "@/lib/language-context";
import { translations } from "@/lib/translations";
import { haptics } from "@/lib/haptics";

interface VenueSectionProps {
  isActive?: boolean;
}

export default function VenueSection({
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  isActive = true,
}: VenueSectionProps) {
  const { language } = useLanguage();
  const isUrdu = language === "ur";
  const { venue } = invitationConfig;
  const t = translations[language].venue;

  // Full address + tap-to-copy support
  const fullAddress = `${isUrdu ? t.address : venue.address}, ${isUrdu ? t.cityState : venue.cityState}`;
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = useCallback(async () => {
    haptics.tap();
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

  // Server-proxied Mapbox map (styled to blend with the stationery).
  // The Mapbox token is kept strictly on the backend server.
  // If the server map is unavailable, the Google Maps embed is used as fallback.
  const [mapAvailable, setMapAvailable] = useState<boolean>(true);

  useEffect(() => {
    fetch("/api/map/status")
      .then((res) => (res.ok ? res.json() : { enabled: false }))
      .then((data) => {
        if (data && typeof data.enabled === "boolean") {
          setMapAvailable(data.enabled);
        }
      })
      .catch(() => {
        setMapAvailable(false);
      });
  }, []);

  const mapboxImageUrl = mapAvailable ? "/api/map" : null;

  return (
    <div
      dir={isUrdu ? "rtl" : "ltr"}
      className="flex flex-col items-center justify-center w-full text-center px-4 select-none"
    >
      {/* 1. Header - styled exactly like the "THE NIKAH / A Blessed Beginning" headers, with the venue emblem just before the title */}
      <div className="flex flex-col items-center justify-center text-center w-full">
        <span
          className={`${
            isUrdu
              ? "font-urdu text-[11.5px] sm:text-[12.5px] leading-tight"
              : "font-sans text-[10px] sm:text-[11px] tracking-[0.32em] uppercase font-semibold"
          } text-[#8c6f3d] block mb-1.5 drop-shadow-[0_1px_0.5px_rgba(255,255,255,0.85)]`}
        >
          {t.eyebrow}
        </span>
        <h2
          className={`${
            isUrdu
              ? "font-urdu text-[clamp(1.55rem,5vw,2.1rem)] leading-loose"
              : "font-serif text-[clamp(1.75rem,5.8vw,2.4rem)] font-normal tracking-wide leading-tight"
          } text-[#231510] letterpress-text`}
        >
          {t.title}
        </h2>
      </div>

      {/* 2. Decorative Gold Hairline Divider */}
      <div className="my-1 origin-center flex justify-center w-full">
        <DecorativeDivider variant="diamond" className="my-0" />
      </div>

      {/* 3. Venue Name - sitting directly on the stationery paper */}
      <div className="w-full max-w-[340px] sm:max-w-[390px] mx-auto">
        <h3
          className={`${
            isUrdu
              ? "font-urdu text-xl sm:text-2xl leading-loose"
              : "font-serif text-xl sm:text-2xl font-medium tracking-wide leading-tight"
          } text-[#231510] letterpress-text`}
        >
          {isUrdu ? t.name : venue.name}
        </h3>
      </div>

      {/* 4. Custom Mapbox map - frame pressed into the paper with a debossed gold hairline border */}
      <div className="relative w-full max-w-[340px] sm:max-w-[390px] mx-auto mt-3 rounded-2xl border border-[#b59560]/35 bg-[#2a1d17]/[0.025] p-1.5 shadow-[inset_0_1.5px_3px_rgba(42,29,23,0.14),inset_0_-1px_1.5px_rgba(255,255,255,0.75),0_1px_1.5px_rgba(255,255,255,0.85)]">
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
            aria-label={isUrdu ? t.openDirections : `Open directions to ${venue.name}`}
            className="block w-full"
          >
            <Image
              src={mapboxImageUrl}
              alt={isUrdu ? t.name : `Map showing the location of ${venue.name}`}
              width={720}
              height={360}
              quality={90}
              onError={() => setMapAvailable(false)}
              className="map-paper w-full h-[150px] sm:h-[170px] object-cover rounded-xl block"
            />
          </a>
        ) : (
          /* Fallback: Google Maps embed (used until a Mapbox token is configured) */
          <iframe
            src={mapEmbedUrl}
            title={isUrdu ? t.name : `Map showing the location of ${venue.name}`}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-[150px] sm:h-[170px] rounded-xl border-0 block"
          />
        )}
      </div>

      {/* 5. Address - tap to copy, with a subtle letterpress hint */}
      <div className="w-full max-w-[340px] sm:max-w-[390px] mx-auto mt-3.5">
        <button
          type="button"
          onClick={handleCopyAddress}
          aria-label={`Copy address: ${fullAddress}`}
          className="group mx-auto flex flex-col items-center gap-1 cursor-pointer active:scale-[0.98] transition-transform duration-200"
        >
          <span
            className={`${
              isUrdu ? "font-urdu text-[10.5px] sm:text-[11.5px] leading-relaxed text-[#6b625d]" : "font-sans text-[11px] sm:text-xs tracking-wide leading-snug text-[#4e3a33]"
            } paper-ink-text`}
          >
            {isUrdu ? t.address : venue.address}
          </span>
          <span
            className={`${
              isUrdu ? "font-urdu text-[9.5px] sm:text-[10.5px] leading-relaxed text-[#78716c]" : "font-sans text-[11px] sm:text-xs tracking-wide leading-snug text-[#755f56]"
            } paper-ink-text`}
          >
            {isUrdu ? t.cityState : venue.cityState}
          </span>
          <span
            className={`inline-flex items-center gap-1 mt-1 px-2.5 py-0.5 rounded-full border transition-colors duration-300 ${
              isUrdu ? "font-urdu text-[10px] sm:text-[11px] leading-none" : "text-[8.5px] font-sans uppercase tracking-[0.18em] font-semibold"
            } ${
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
            {copied ? t.addressCopied : t.tapToCopy}
          </span>
        </button>

        {/* 6. Prominent Luxury "Get Directions" Button */}
        <div className="mt-3.5 flex justify-center w-full">
          <a
            href={venue.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => haptics.tap()}
            className="group relative inline-flex items-center justify-center gap-2.5 px-6 py-2.5 sm:px-7 sm:py-3 rounded-full text-[11px] sm:text-xs font-sans tracking-[0.22em] uppercase font-semibold text-[#22140d] bg-gradient-to-b from-[#ffffff] via-[#faf6ef] to-[#efe2ce] border-[1.8px] border-[#b59560] ring-1 ring-[#dfca9b]/80 shadow-[0_4px_16px_rgba(40,25,18,0.14),0_2px_4px_rgba(181,149,96,0.25)] hover:shadow-[0_8px_22px_rgba(40,25,18,0.2),0_0_12px_rgba(181,149,96,0.4)] hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 overflow-hidden cursor-pointer"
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
              className="text-[#9c7c44] group-hover:scale-110 transition-transform duration-300 shrink-0"
            >
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span
              className={`${
                isUrdu ? "font-urdu text-[12px] sm:text-[13px] leading-tight font-semibold" : "font-sans tracking-[0.22em] uppercase font-semibold"
              } text-[#22140d]`}
            >
              {isUrdu ? "گوگل میپس میں کھولیں" : "GET DIRECTIONS"}
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}
