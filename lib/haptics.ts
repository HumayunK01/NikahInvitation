/**
 * Subtle tactile haptic feedback utility for mobile browsers.
 * Gracefully checks for navigator.vibrate support (iOS WebKit / Android Chrome).
 */
export const haptics = {
  /** Mechanical wax seal release tactile sensation (dual-tick release) */
  waxSeal: () => {
    if (typeof window !== "undefined" && "vibrate" in navigator) {
      try {
        navigator.vibrate([28, 40, 16]);
      } catch {}
    }
  },

  /** Soft micro-click for interactive buttons */
  tap: () => {
    if (typeof window !== "undefined" && "vibrate" in navigator) {
      try {
        navigator.vibrate(12);
      } catch {}
    }
  },

  /** Gentle tick when toggling language or audio mute */
  toggle: () => {
    if (typeof window !== "undefined" && "vibrate" in navigator) {
      try {
        navigator.vibrate(10);
      } catch {}
    }
  },

  /** Celebratory vibration pattern when RSVP is submitted */
  success: () => {
    if (typeof window !== "undefined" && "vibrate" in navigator) {
      try {
        navigator.vibrate([18, 50, 24, 60, 32]);
      } catch {}
    }
  },
};
