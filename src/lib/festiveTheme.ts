/**
 * Time-bounded festive theme engine for Julisha Solutions (2026-2027).
 *
 * Pure TypeScript module with zero React imports and zero DOM mutation on load.
 * Anchored explicitly to East Africa Time (Nairobi, EAT / UTC+03:00):
 *   - Holiday Edition 2026: [2026-12-01T00:00:00+03:00, 2026-12-31T00:00:00+03:00)
 *   - Welcome 2027 Edition: [2026-12-31T00:00:00+03:00, 2027-01-05T00:00:00+03:00)
 *   - Automatic Revert:     >= 2027-01-05T00:00:00+03:00 (2027-01-04T21:00:00.000Z)
 */

export const FESTIVE_TIMEZONE_LABEL = "EAT (UTC+3)";
export const FESTIVE_START_ISO = "2026-12-01T00:00:00+03:00";
export const NEW_YEAR_START_ISO = "2026-12-31T00:00:00+03:00";
export const FESTIVE_REVERT_ISO = "2027-01-05T00:00:00+03:00";

export const FESTIVE_START_MS = Date.parse(FESTIVE_START_ISO);
export const NEW_YEAR_START_MS = Date.parse(NEW_YEAR_START_ISO);
export const FESTIVE_REVERT_MS = Date.parse(FESTIVE_REVERT_ISO);

export const FESTIVE_OPT_OUT_KEY = "julisha_festive_2026_opt_out";

/**
 * 6-hour cap prevents 32-bit signed integer setTimeout overflow (~24.85 days)
 * while avoiding noisy polling loops.
 */
export const MAX_SAFE_TIMEOUT_MS = 21_600_000;

export type FestivePhase = "inactive" | "holiday" | "newyear";

export interface FestiveCopy {
  badgeLabel: string;
  headlineNote: string;
  celebrationLabel: string;
  footerMessage: string;
}

export interface FestivePreviewParams {
  forcedPhase?: FestivePhase;
  simulatedNowMs?: number;
}

export interface FestiveResolution {
  phase: FestivePhase;
  isWithinSchedule: boolean;
  isPreviewOverride: boolean;
  isRouteExcluded: boolean;
  isActive: boolean;
  copy: FestiveCopy | null;
  nextTransitionMs: number | null;
}

export interface ResolveFestiveOptions {
  nowMs?: number;
  pathname?: string;
  search?: string;
  userOptedOut?: boolean;
}

const PREVIEW_ALLOWLIST: Record<string, FestivePhase> = {
  holiday: "holiday",
  newyear: "newyear",
  off: "inactive",
};

const DATE_ONLY_REGEX = /^(\d{4})-(\d{2})-(\d{2})$/;

const FESTIVE_COPY: Record<Exclude<FestivePhase, "inactive">, FestiveCopy> = {
  holiday: {
    badgeLabel: "Holiday Edition 2026",
    headlineNote: "Season's Greetings from Nairobi",
    celebrationLabel: "Spark Holiday Lights",
    footerMessage:
      "Wishing our clients and partners across East Africa and beyond a luminous festive season — automatically returning to our classic theme on January 5, 2027.",
  },
  newyear: {
    badgeLabel: "Welcome 2027",
    headlineNote: "Happy New Year from Julisha Solutions",
    celebrationLabel: "Spark 2027 Celebration",
    footerMessage:
      "Wishing you a breakthrough 2027 in AI & brand leadership — automatically returning to our classic theme on January 5, 2027.",
  },
};

/**
 * Excludes operational admin and authentication routes from festive styling.
 */
export function isExcludedFestiveRoute(pathname: string): boolean {
  const normalized = pathname.toLowerCase();
  return (
    normalized === "/admin" ||
    normalized.startsWith("/admin/") ||
    normalized === "/login" ||
    normalized.startsWith("/login/") ||
    normalized === "/password-reset" ||
    normalized.startsWith("/password-reset/")
  );
}

/**
 * Strictly validates QA preview parameters from URL query strings.
 * Untrusted or malformed inputs are silently ignored.
 */
export function parsePreviewParams(search: string): FestivePreviewParams {
  if (!search) {
    return {};
  }

  let params: URLSearchParams;
  try {
    params = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
  } catch {
    return {};
  }

  const result: FestivePreviewParams = {};

  const rawPreview = params.get("festivePreview")?.trim().toLowerCase();
  if (rawPreview && Object.prototype.hasOwnProperty.call(PREVIEW_ALLOWLIST, rawPreview)) {
    result.forcedPhase = PREVIEW_ALLOWLIST[rawPreview];
  }

  const rawDate = params.get("festiveDate")?.trim();
  if (rawDate) {
    const match = DATE_ONLY_REGEX.exec(rawDate);
    if (match) {
      const year = Number(match[1]);
      const month = Number(match[2]);
      const day = Number(match[3]);

      const utcCheck = new Date(Date.UTC(year, month - 1, day));
      const isValidCalendarDate =
        utcCheck.getUTCFullYear() === year &&
        utcCheck.getUTCMonth() === month - 1 &&
        utcCheck.getUTCDate() === day;

      if (isValidCalendarDate) {
        const parsedMs = Date.parse(`${match[1]}-${match[2]}-${match[3]}T12:00:00+03:00`);
        if (Number.isFinite(parsedMs)) {
          result.simulatedNowMs = parsedMs;
        }
      }
    }
  }

  return result;
}

/**
 * Computes the scheduled festive phase for an epoch timestamp in milliseconds.
 */
export function getScheduledPhase(nowMs: number): FestivePhase {
  if (!Number.isFinite(nowMs) || nowMs < FESTIVE_START_MS || nowMs >= FESTIVE_REVERT_MS) {
    return "inactive";
  }
  if (nowMs >= NEW_YEAR_START_MS) {
    return "newyear";
  }
  return "holiday";
}

/**
 * Returns a clamped delay (in ms) until the next phase check or transition,
 * or `null` once the January 5, 2027 revert boundary has been reached.
 */
export function getNextTransitionDelayMs(nowMs: number): number | null {
  if (!Number.isFinite(nowMs)) {
    return null;
  }

  let targetMs: number | null = null;
  if (nowMs < FESTIVE_START_MS) {
    targetMs = FESTIVE_START_MS;
  } else if (nowMs < NEW_YEAR_START_MS) {
    targetMs = NEW_YEAR_START_MS;
  } else if (nowMs < FESTIVE_REVERT_MS) {
    targetMs = FESTIVE_REVERT_MS;
  } else {
    return null;
  }

  return Math.min(Math.max(targetMs - nowMs + 250, 1000), MAX_SAFE_TIMEOUT_MS);
}

/**
 * Returns curated copy for an active festive phase, or `null` when inactive.
 */
export function getFestiveCopy(phase: FestivePhase): FestiveCopy | null {
  if (phase === "inactive") {
    return null;
  }
  return FESTIVE_COPY[phase];
}

/**
 * Resolves the complete festive runtime state from clock, route, query, and opt-out inputs.
 */
export function resolveFestiveState(options: ResolveFestiveOptions = {}): FestiveResolution {
  const realNowMs = options.nowMs ?? Date.now();
  const pathname = options.pathname ?? "/";
  const search = options.search ?? "";
  const userOptedOut = options.userOptedOut ?? false;

  const { forcedPhase, simulatedNowMs } = parsePreviewParams(search);
  const effectiveNowMs = simulatedNowMs ?? realNowMs;
  const scheduledPhase = getScheduledPhase(effectiveNowMs);
  const isWithinSchedule = scheduledPhase !== "inactive";
  const isPreviewOverride = forcedPhase !== undefined || simulatedNowMs !== undefined;
  const phase: FestivePhase = forcedPhase ?? scheduledPhase;
  const isRouteExcluded = isExcludedFestiveRoute(pathname);
  const isActive = !isRouteExcluded && !userOptedOut && phase !== "inactive";
  const copy = getFestiveCopy(phase);
  const nextTransitionMs = isPreviewOverride ? null : getNextTransitionDelayMs(realNowMs);

  return {
    phase,
    isWithinSchedule,
    isPreviewOverride,
    isRouteExcluded,
    isActive,
    copy,
    nextTransitionMs,
  };
}

/**
 * Reads persisted festive opt-out state safely across SSR and restricted storage modes.
 */
export function readFestiveOptOut(): boolean {
  try {
    if (typeof window === "undefined" || !window.localStorage) {
      return false;
    }
    return window.localStorage.getItem(FESTIVE_OPT_OUT_KEY) === "true";
  } catch {
    return false;
  }
}

/**
 * Persists user festive opt-out preference safely without throwing in private browsing.
 */
export function writeFestiveOptOut(optedOut: boolean): void {
  try {
    if (typeof window === "undefined" || !window.localStorage) {
      return;
    }
    if (optedOut) {
      window.localStorage.setItem(FESTIVE_OPT_OUT_KEY, "true");
    } else {
      window.localStorage.removeItem(FESTIVE_OPT_OUT_KEY);
    }
  } catch {
    // Ignore storage access errors (e.g., strict privacy mode).
  }
}
