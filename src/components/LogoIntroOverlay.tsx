import { useEffect, useState } from 'react';
import { GYM_IMAGES, GYM_PROFILE } from '../data/gymProfile';

interface LogoIntroOverlayProps {
  onComplete: () => void;
}

export function LogoIntroOverlay({ onComplete }: LogoIntroOverlayProps) {
  const [exiting, setExiting] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const holdMs = prefersReducedMotion ? 300 : 850;
    const exitDurationMs = prefersReducedMotion ? 160 : 340;

    const exitTimer = window.setTimeout(() => {
      setExiting(true);
    }, holdMs);

    const doneTimer = window.setTimeout(() => {
      document.body.style.overflow = prevOverflow;
      onComplete();
    }, holdMs + exitDurationMs);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setExiting(true);
        window.setTimeout(() => {
          document.body.style.overflow = prevOverflow;
          onComplete();
        }, 250);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [onComplete]);

  const handleSkip = () => {
    setExiting(true);
    window.setTimeout(() => {
      onComplete();
    }, 240);
  };

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`Loading ${GYM_PROFILE.name}`}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#0B1D4A] px-6 transition-all duration-500 ease-out ${
        exiting ? 'pointer-events-none opacity-0 scale-[1.03]' : 'opacity-100 scale-100'
      }`}
    >
      {/* Thin light-yellow top line matching header & footer */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[2px] bg-yellow-200" />

      {/* Subtle architectural navy vignette and centered cobalt halo behind HD logo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.28)_0%,rgba(11,29,74,0.4)_48%,rgba(5,14,38,0.88)_100%)]"
      />
      <div
        aria-hidden="true"
        className="blaze-intro-glow pointer-events-none absolute h-80 w-80 rounded-full bg-blue-500/25 blur-3xl sm:h-[26rem] sm:w-[26rem]"
      />

      {/* Center logo choreography */}
      <div className="relative z-10 flex flex-col items-center text-center">
        <div className="blaze-intro-logo relative overflow-hidden px-3 py-2">
          {logoFailed ? (
            <span className="font-display text-4xl font-bold tracking-tight text-yellow-200 sm:text-5xl">
              {GYM_PROFILE.name}
            </span>
          ) : (
            <img
              src={GYM_IMAGES.logo}
              alt={`${GYM_PROFILE.name} official logo`}
              width={320}
              height={178}
              decoding="async"
              fetchPriority="high"
              onError={() => setLogoFailed(true)}
              className="h-28 w-auto object-contain drop-shadow-[0_14px_34px_rgba(37,99,235,0.45)] sm:h-36 md:h-40"
            />
          )}
          {/* Subtle diagonal metallic light sheen sweeping across logo */}
          <div
            aria-hidden="true"
            className="blaze-intro-sheen pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-yellow-100/25 to-transparent"
          />
        </div>

        {/* Thin light-yellow center-expanding line */}
        <div
          aria-hidden="true"
          className="blaze-intro-line mt-6 h-[2px] w-44 origin-center bg-yellow-200 sm:w-56"
        />

        {/* Sharp display location line */}
        <p className="blaze-intro-tagline mt-4 font-display text-xs font-semibold tracking-[0.22em] text-yellow-200 sm:text-sm">
          {GYM_PROFILE.landmark} · {GYM_PROFILE.area}
        </p>
      </div>

      {/* Subtle skip trigger */}
      <button
        type="button"
        onClick={handleSkip}
        className="absolute right-6 bottom-6 text-xs font-medium tracking-wider text-blue-200/75 transition-colors hover:text-yellow-200 cursor-pointer"
      >
        Skip
      </button>
    </div>
  );
}
