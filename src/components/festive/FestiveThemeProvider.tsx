import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import {
  readFestiveOptOut,
  resolveFestiveState,
  writeFestiveOptOut,
} from "@/lib/festiveTheme";
import {
  FestiveThemeContext,
  type FestiveThemeContextValue,
} from "@/context/festiveThemeContext";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function getInitialReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

export function FestiveThemeProvider({ children }: { children: ReactNode }) {
  const location = useLocation();
  const [userOptedOut, setUserOptedOutState] = useState<boolean>(() => readFestiveOptOut());
  const [nowMs, setNowMs] = useState<number>(() => Date.now());
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => getInitialReducedMotion());
  const [celebrationBurstId, setCelebrationBurstId] = useState<number>(0);

  // Track user's reduced-motion preference dynamically.
  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return;
    }

    const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY);
    const handleChange = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches);
    };

    setReducedMotion(mediaQuery.matches);

    if (typeof mediaQuery.addEventListener === "function") {
      mediaQuery.addEventListener("change", handleChange);
      return () => mediaQuery.removeEventListener("change", handleChange);
    }

    mediaQuery.addListener(handleChange);
    return () => mediaQuery.removeListener(handleChange);
  }, []);

  const resolution = useMemo(
    () =>
      resolveFestiveState({
        nowMs,
        pathname: location.pathname,
        search: location.search,
        userOptedOut,
      }),
    [nowMs, location.pathname, location.search, userOptedOut]
  );

  // Schedule an overflow-safe transition check until Jan 5, 2027 00:00 EAT.
  useEffect(() => {
    if (resolution.nextTransitionMs === null) {
      return;
    }

    const timerId = window.setTimeout(() => {
      setNowMs(Date.now());
    }, resolution.nextTransitionMs);

    return () => window.clearTimeout(timerId);
  }, [resolution.nextTransitionMs]);

  // Re-evaluate clock whenever a backgrounded/sleeping tab regains visibility.
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        setNowMs(Date.now());
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, []);

  // Sync scoped HTML attribute; strictly removed whenever inactive.
  useEffect(() => {
    const root = document.documentElement;
    if (resolution.isActive && resolution.phase !== "inactive") {
      root.setAttribute("data-festive-theme", resolution.phase);
    } else {
      root.removeAttribute("data-festive-theme");
    }

    return () => {
      root.removeAttribute("data-festive-theme");
    };
  }, [resolution.isActive, resolution.phase]);

  const setUserOptedOut = useCallback((optedOut: boolean) => {
    writeFestiveOptOut(optedOut);
    setUserOptedOutState(optedOut);
  }, []);

  const toggleUserOptOut = useCallback(() => {
    setUserOptedOutState((prev) => {
      const next = !prev;
      writeFestiveOptOut(next);
      return next;
    });
  }, []);

  const triggerCelebration = useCallback(() => {
    if (!resolution.isActive || reducedMotion) {
      return;
    }
    setCelebrationBurstId((prev) => prev + 1);
  }, [resolution.isActive, reducedMotion]);

  const contextValue = useMemo<FestiveThemeContextValue>(
    () => ({
      phase: resolution.phase,
      isActive: resolution.isActive,
      isWithinSchedule: resolution.isWithinSchedule,
      isRouteExcluded: resolution.isRouteExcluded,
      isPreviewOverride: resolution.isPreviewOverride,
      copy: resolution.copy,
      userOptedOut,
      reducedMotion,
      celebrationBurstId,
      triggerCelebration,
      setUserOptedOut,
      toggleUserOptOut,
    }),
    [
      resolution,
      userOptedOut,
      reducedMotion,
      celebrationBurstId,
      triggerCelebration,
      setUserOptedOut,
      toggleUserOptOut,
    ]
  );

  return (
    <FestiveThemeContext.Provider value={contextValue}>
      {children}
    </FestiveThemeContext.Provider>
  );
}
