import { useEffect, useState } from "react";
import logo from "../assets/logo.png";

export function OpeningAnimation() {
  const [phase, setPhase] = useState<"visible" | "leaving" | "done">("visible");

  useEffect(() => {
    // Phase 1: Show animation for 1.8s
    const timerLeave = setTimeout(() => {
      setPhase("leaving");
    }, 1900);

    // Phase 2: Complete transition and remove from DOM after 2.4s
    const timerDone = setTimeout(() => {
      setPhase("done");
    }, 2450);

    return () => {
      clearTimeout(timerLeave);
      clearTimeout(timerDone);
    };
  }, []);

  const handleSkip = () => {
    if (phase === "visible") {
      setPhase("leaving");
      setTimeout(() => setPhase("done"), 400);
    }
  };

  if (phase === "done") return null;

  return (
    <div
      onClick={handleSkip}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Escape" || e.key === "Enter" || e.key === " ") handleSkip();
      }}
      aria-label="Skip opening animation"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#060d18] cursor-pointer select-none overflow-hidden transition-all duration-700 ease-out ${
        phase === "leaving"
          ? "opacity-0 scale-105 pointer-events-none"
          : "opacity-100 scale-100"
      }`}
    >
      {/* Ambient background glow & radial flare */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
        <div className="w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-amber-500/15 via-gold-400/20 to-transparent blur-3xl animate-pulse" />
        <div className="absolute w-[280px] h-[280px] rounded-full bg-amber-500/10 blur-2xl" />
      </div>

      {/* Decorative subtle geometric ring */}
      <div className="absolute w-[340px] h-[340px] sm:w-[420px] sm:h-[420px] rounded-full border border-gold-500/15 pointer-events-none animate-[spin_24s_linear_infinite]" />
      <div className="absolute w-[310px] h-[310px] sm:w-[380px] sm:h-[380px] rounded-full border border-dashed border-gold-500/20 pointer-events-none animate-[spin_36s_linear_infinite_reverse]" />

      {/* Main Animated Logo Card */}
      <div className="relative z-10 flex flex-col items-center text-center px-6">
        {/* Logo Emblem with Glow & Pop */}
        <div className="relative mb-5 animate-logo-entrance">
          {/* Golden Aura behind emblem */}
          <div className="absolute -inset-3 bg-gradient-to-r from-gold-500/40 via-amber-400/30 to-gold-600/40 rounded-full blur-xl animate-pulse" />

          {/* Logo Image */}
          <div className="relative flex items-center justify-center w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-gradient-to-b from-white/10 to-white/[0.02] border border-gold-500/30 p-4 shadow-2xl shadow-black/80 backdrop-blur-md">
            <img
              src={logo}
              alt="Travel Bees Logo"
              className="w-full h-full object-contain filter drop-shadow-[0_8px_20px_rgba(236,159,45,0.45)]"
            />
          </div>
        </div>

        {/* Brand Name Typography */}
        <div className="animate-title-entrance flex items-baseline gap-2 text-2xl sm:text-3xl font-black tracking-[0.18em] leading-none mb-2">
          <span className="text-white drop-shadow-[0_2px_10px_rgba(255,255,255,0.15)]">
            TRAVEL
          </span>
          <span className="bg-gradient-to-r from-gold-300 via-gold-400 to-amber-500 bg-clip-text text-transparent drop-shadow-[0_2px_15px_rgba(236,159,45,0.5)]">
            BEES
          </span>
          <span className="text-white/90 font-bold tracking-[0.14em] text-xl sm:text-2xl">
            HOLIDAYS
          </span>
        </div>

        {/* Golden Shimmer Accent Line */}
        <div className="w-24 sm:w-32 h-[2px] bg-gradient-to-r from-transparent via-gold-400 to-transparent my-3 animate-line-expand" />

        {/* Subtitle / Tagline */}
        <p className="animate-subtitle-entrance text-[10px] sm:text-xs font-bold uppercase tracking-[0.28em] text-cream/70 flex items-center gap-2">
          <span>Tours</span>
          <span className="w-1 h-1 rounded-full bg-gold-400" />
          <span>Holidays</span>
          <span className="w-1 h-1 rounded-full bg-gold-400" />
          <span>Experiences</span>
        </p>

        {/* Skip note */}
        <div className="absolute -bottom-20 text-[10px] uppercase tracking-widest text-cream/35 transition-opacity hover:text-cream/70">
          Click anywhere to skip
        </div>
      </div>
    </div>
  );
}

