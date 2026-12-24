import { useFestiveTheme } from "@/context/festiveThemeContext";

/**
 * Refined seasonal greeting band inside Footer (or a quiet restore link when opted out).
 * Renders zero DOM nodes outside the schedule window (including Jan 5, 2027+)
 * and on excluded admin/auth routes.
 */
export function FestiveFooterBanner() {
  const {
    isActive,
    isWithinSchedule,
    isPreviewOverride,
    isRouteExcluded,
    userOptedOut,
    reducedMotion,
    copy,
    triggerCelebration,
    setUserOptedOut,
  } = useFestiveTheme();

  if ((!isWithinSchedule && !isPreviewOverride) || isRouteExcluded) {
    return null;
  }

  if (isActive && copy) {
    return (
      <div className="mt-10 rounded-2xl bg-slate-950/75 border border-[#FFD700]/25 px-5 py-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className={`w-5 h-5 shrink-0 mt-0.5 ${reducedMotion ? "" : "festive-star-accent"}`}
          >
            <path
              d="M12 2C12.9 7.5 16.5 11.1 22 12C16.5 12.9 12.9 16.5 12 22C11.1 16.5 7.5 12.9 2 12C7.5 11.1 11.1 7.5 12 2Z"
              fill="#FFD700"
            />
            <circle cx="19" cy="5" r="1.5" fill="#4285F4" />
            <circle cx="5" cy="19" r="1.4" fill="#34A853" />
            <circle cx="19" cy="19" r="1.2" fill="#EA4335" />
          </svg>
          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
            {copy.footerMessage}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {!reducedMotion && (
            <button
              type="button"
              onClick={triggerCelebration}
              className="min-h-[40px] px-4 rounded-xl bg-[#FFD700]/15 hover:bg-[#FFD700]/25 border border-[#FFD700]/40 text-xs font-semibold text-[#FFD700] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700]"
            >
              {copy.celebrationLabel}
            </button>
          )}
          <button
            type="button"
            onClick={() => setUserOptedOut(true)}
            className="min-h-[40px] px-4 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-xs font-medium text-slate-200 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700]"
          >
            Standard View
          </button>
        </div>
      </div>
    );
  }

  if (userOptedOut && copy) {
    return (
      <div className="mt-10 text-center">
        <button
          type="button"
          onClick={() => setUserOptedOut(false)}
          className="text-xs text-slate-400 hover:text-[#FFD700] transition-colors underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700] rounded px-2 py-1"
        >
          Festive theme paused · Restore {copy.badgeLabel}
        </button>
      </div>
    );
  }

  return null;
}
