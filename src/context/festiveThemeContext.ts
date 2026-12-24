import { createContext, useContext } from "react";
import type { FestiveCopy, FestivePhase } from "@/lib/festiveTheme";

export interface FestiveThemeContextValue {
  phase: FestivePhase;
  isActive: boolean;
  isWithinSchedule: boolean;
  isRouteExcluded: boolean;
  isPreviewOverride: boolean;
  copy: FestiveCopy | null;
  userOptedOut: boolean;
  reducedMotion: boolean;
  celebrationBurstId: number;
  triggerCelebration: () => void;
  setUserOptedOut: (optedOut: boolean) => void;
  toggleUserOptOut: () => void;
}

const DEFAULT_FESTIVE_CONTEXT: FestiveThemeContextValue = {
  phase: "inactive",
  isActive: false,
  isWithinSchedule: false,
  isRouteExcluded: false,
  isPreviewOverride: false,
  copy: null,
  userOptedOut: false,
  reducedMotion: false,
  celebrationBurstId: 0,
  triggerCelebration: () => undefined,
  setUserOptedOut: () => undefined,
  toggleUserOptOut: () => undefined,
};

export const FestiveThemeContext =
  createContext<FestiveThemeContextValue>(DEFAULT_FESTIVE_CONTEXT);

export function useFestiveTheme(): FestiveThemeContextValue {
  return useContext(FestiveThemeContext);
}
