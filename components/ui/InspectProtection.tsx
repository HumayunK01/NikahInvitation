"use client";

import { useEffect } from "react";

export default function InspectProtection() {
  useEffect(() => {
    // 1. Disable Right-Click Context Menu Everywhere
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      return false;
    };

    // 2. Disable Developer Tools & Source Inspection Keyboard Shortcuts
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key;
      const keyCode = e.keyCode;
      const isCtrl = e.ctrlKey || e.metaKey; // Handles Ctrl (Windows/Linux) and Cmd (macOS)
      const isShift = e.shiftKey;

      // F12 (Standard DevTools)
      if (key === "F12" || keyCode === 123) {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }

      // Ctrl + Shift + I (Inspect)
      // Ctrl + Shift + J (Console)
      // Ctrl + Shift + C (Element Inspector)
      // Ctrl + Shift + K (Firefox Console)
      if (
        isCtrl &&
        isShift &&
        (key === "I" ||
          key === "i" ||
          key === "J" ||
          key === "j" ||
          key === "C" ||
          key === "c" ||
          key === "K" ||
          key === "k")
      ) {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }

      // Ctrl + U (View Page Source)
      if (isCtrl && (key === "u" || key === "U")) {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }

      // Ctrl + S (Save Page)
      if (isCtrl && (key === "s" || key === "S")) {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }
    };

    // 3. Disable Dragging of Images / Videos / Media
    const handleDragStart = (e: DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      return false;
    };

    // Capture phase guarantees we intercept events before default handlers
    window.addEventListener("contextmenu", handleContextMenu, { capture: true });
    window.addEventListener("keydown", handleKeyDown, { capture: true });
    window.addEventListener("dragstart", handleDragStart, { capture: true });

    return () => {
      window.removeEventListener("contextmenu", handleContextMenu, { capture: true });
      window.removeEventListener("keydown", handleKeyDown, { capture: true });
      window.removeEventListener("dragstart", handleDragStart, { capture: true });
    };
  }, []);

  return null;
}
