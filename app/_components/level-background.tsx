"use client";

import { useEffect } from "react";

// Per-level background tints — a two-stop gradient from cool indigo (low magic,
// studious cantrips) to warm amber (high magic, mighty 9th-level workings). The
// warm endpoint matches --color-primary so the shift feels native to the theme.
// All / Cantrip share the starting (coolest) tint.
export const LEVEL_TINT: Record<string, string> = {
  all: "oklch(14% 0.06 270)",
  "0": "oklch(14% 0.06 270)",
  "1": "oklch(15% 0.07 250)",
  "2": "oklch(16% 0.07 225)",
  "3": "oklch(16% 0.07 195)",
  "4": "oklch(17% 0.08 165)",
  "5": "oklch(17% 0.08 140)",
  "6": "oklch(18% 0.09 120)",
  "7": "oklch(19% 0.10 100)",
  "8": "oklch(20% 0.11 88)",
  "9": "oklch(22% 0.13 78)",
};

export const tintForLevel = (level: number | string | undefined | null): string => {
  const key = level == null ? "all" : String(level);
  return LEVEL_TINT[key] ?? LEVEL_TINT.all;
};

/**
 * Drives the body's background-color from the current spell level. The detail
 * pages can render this to inherit the same tint as the list, so navigating
 * between list and detail feels continuous.
 */
export function LevelBackground({ level }: { level: number | string }) {
  const tint = tintForLevel(level);
  useEffect(() => {
    document.body.style.backgroundColor = tint;
    return () => {
      document.body.style.backgroundColor = "";
    };
  }, [tint]);
  return null;
}
