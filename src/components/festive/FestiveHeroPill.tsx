import { useFestiveTheme } from "@/context/festiveThemeContext";

/**
 * Compact, Google-Doodle-inspired frosted capsule inside HeroSection with:
 * - Current seasonal edition label (`Holiday Edition 2026` / `Welcome 2027`)
 * - On-demand `Spark` button firing the transient starlight confetti burst
 * - Persistent `Standard View` opt-out control
 */
export function FestiveHeroPill() {
  const { isActive, copy, reducedMotion, triggerCelebration, setUserOptedOut } =
    useFestiveTheme();

  if (!isActive || !copy) {
    return null;
  }

  return (
    <div className="inline-flex flex-wrap items-center justify-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-950/75 backdrop-blur-md border border-[#FFD700]/30 text-slate-100 text-xs shadow-lg max-w-full">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className={`w-3.5 h-3.5 shrink-0 ${reducedMotion ? "" : "festive-star-accent"}`}
      >
        <path
          d="M12 1.5C12.9 7.3 16.7 11.1 22.5 12C16.7 12.9 12.9 16.7 12 22.5C11.1 16.7 7.3 12.9 1.5 12C7.3 11.1 11.1 7.3 12 1.5Z"
          fill="#FFD700"
        />
        <circle cx="19" cy="5" r="1.4" fill="#4285F4" />
        <circle cx="5" cy="19" r="1.2" fill="#34A853" />
      </svg>

      <span className="font-semibold text-[#FFD700] whitespace-nowrap">
        {copy.badgeLabel}
      </span>
      <span className="hidden sm:inline text-slate-400" aria-hidden="true">
        ·
      </span>
      <span className="hidden sm:inline text-slate-200 whitespace-nowrap">
        {copy.headlineNote}
      </span>

      <span className="text-slate-500" aria-hidden="true">
        |
      </span>

      {!reducedMotion && (
        <button
          type="button"
          onClick={triggerCelebration}
          aria-label={copy.celebrationLabel}
          className="px-2.5 py-0.5 rounded-full bg-[#FFD700]/15 hover:bg-[#FFD700]/25 border border-[#FFD700]/40 text-[#FFD700] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700]"
        >
          Spark
        </button>
      )}

      <button
        type="button"
        onClick={() => setUserOptedOut(true)}
        aria-label="Switch to standard theme without festive effects"
        className="px-2 py-0.5 rounded-full text-slate-300 hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700]"
      >
        Standard View
      </button>
    </div>
  );
}
