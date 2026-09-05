import React from "react";
import Image from "next/image";
import { invitationConfig } from "@/lib/invitation-config";

interface StationeryBackdropProps {
  priority?: boolean;
  src?: string;
  alt?: string;
}

export default function StationeryBackdrop({
  priority = false,
  src,
  alt = "Invitation Card Stationery",
}: StationeryBackdropProps) {
  const imageSrc = src || invitationConfig.assets.invitationBackground;

  return (
    <div className="absolute inset-0 pointer-events-none z-0">
      <Image
        src={imageSrc}
        alt={alt}
        fill
        priority={priority}
        quality={90}
        sizes="100vw"
        className="object-cover crisp-media"
      />
    </div>
  );
}
