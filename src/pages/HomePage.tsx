import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  Bookmark,
  Calculator,
  Check,
  Clock,
  Dumbbell,
  Flame,
  MapPin,
  Phone,
  Share2,
  TrendingUp,
  Users,
} from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import {
  EDITORIAL_GALLERY_FALLBACKS,
  FLOOR_TRAINER_SPECIALTIES,
  GYM_PROFILE,
  MARQUEE_HIGHLIGHTS,
  REAL_HERO_SLIDES,
  TRAINING_PROGRAMS,
  type IstGymStatus,
  type PageId,
} from '../data/gymProfile';
import { trackEvent } from '../utils/analytics';

interface HomePageProps {
  istStatus: IstGymStatus;
  isSaved: boolean;
  onToggleSave: () => void;
  onNavigate: (page: PageId) => void;
}

export function HomePage({
  istStatus,
  isSaved,
  onToggleSave,
  onNavigate,
}: HomePageProps) {
  const prefersReducedMotion = useReducedMotion();
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  const heroSlides = REAL_HERO_SLIDES;
  const totalSlides = heroSlides.length;
  const safeSlideIndex = activeSlideIndex % totalSlides;
  const activeSlide = heroSlides[safeSlideIndex];

  useEffect(() => {
    if (totalSlides <= 1) return;
    const interval = window.setInterval(() => {
      setActiveSlideIndex((prev) => (prev + 1) % totalSlides);
    }, 4500);
    return () => window.clearInterval(interval);
  }, [totalSlides]);

  useEffect(() => {
    if (!copiedPhone) return;
    const t = window.setTimeout(() => setCopiedPhone(false), 2000);
    return () => window.clearTimeout(t);
  }, [copiedPhone]);

  useEffect(() => {
    if (!copiedShare) return;
    const t = window.setTimeout(() => setCopiedShare(false), 2000);
    return () => window.clearTimeout(t);
  }, [copiedShare]);

  const previewPhotos = EDITORIAL_GALLERY_FALLBACKS.slice(0, 4);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(GYM_PROFILE.phone);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
    setCopiedPhone(true);
  };

  const handleShare = async () => {
    const shareText = `${GYM_PROFILE.name} — ${GYM_PROFILE.fullAddress} | ${GYM_PROFILE.phone} | ${GYM_PROFILE.googleMapsUrl}`;
    try {
      if (navigator.share) {
        await navigator.share({
          title: GYM_PROFILE.name,
          text: shareText,
          url: window.location.href,
        });
      } else {
        await navigator.clipboard.writeText(shareText);
      }
    } catch {
      // User canceled share or clipboard unavailable
    }
    setCopiedShare(true);
  };

  return (
    <div>
      {/* Full-Bleed Auto-Playing Hero Slider with Motion Animation */}
      <section
        aria-roledescription="carousel"
        aria-label="Power Blaze Gym highlights slider"
        aria-labelledby="hero-heading"
        className="relative flex min-h-[520px] items-end overflow-hidden bg-slate-950 sm:min-h-[590px]"
      >
        {/* Motion-driven sliding & Ken Burns zooming background slides */}
        <AnimatePresence initial={false}>
          <motion.div
            key={activeSlide.id}
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, x: '6%', scale: 1.09 }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, x: '0%', scale: 1.0 }
            }
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, x: '-5%', scale: 1.03 }
            }
            transition={
              prefersReducedMotion
                ? { duration: 0.35 }
                : {
                    opacity: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
                    x: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
                    scale: { duration: 4.5, ease: 'easeOut' },
                  }
            }
            className="absolute inset-0 will-change-transform"
          >
            <ResilientImage
              src={activeSlide.src}
              alt={activeSlide.alt}
              fallbackTitle={GYM_PROFILE.name}
              fallbackSubtitle={GYM_PROFILE.addressLine}
              loading="eager"
              fetchPriority={safeSlideIndex === 0 ? 'high' : 'auto'}
              className="h-full w-full object-cover"
            />
          </motion.div>
        </AnimatePresence>

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-slate-950/82 via-slate-950/48 to-slate-950/15"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/20"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1380px] px-4 pt-12 pb-10 sm:px-6 sm:pt-14 sm:pb-12">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeSlide.id}
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
                  animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
                  transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="mb-3 flex items-center gap-3">
                    <motion.span
                      aria-hidden="true"
                      initial={prefersReducedMotion ? undefined : { scaleX: 0 }}
                      animate={prefersReducedMotion ? undefined : { scaleX: 1 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="h-[2px] w-8 origin-left shrink-0 bg-yellow-200"
                    />
                    <p className="text-xs font-semibold tracking-wider text-yellow-200">
                      {activeSlide.eyebrow}
                    </p>
                  </div>
                  <motion.h1
                    id="hero-heading"
                    initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
                    animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                    transition={{ duration: 0.48, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
                    className="font-display font-bold leading-[1.04] tracking-tight text-white"
                    style={{ fontSize: 'clamp(2.45rem, 5.4vw, 4.4rem)' }}
                  >
                    {activeSlide.titlePrefix}
                    <span className="text-yellow-200">{activeSlide.titleHighlight}</span>
                  </motion.h1>
                  <motion.p
                    initial={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
                    animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                    transition={{ duration: 0.46, delay: 0.11, ease: [0.16, 1, 0.3, 1] }}
                    className="mt-4 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg"
                  >
                    {activeSlide.description}
                  </motion.p>
                </motion.div>
              </AnimatePresence>

              {/* Primary & secondary CTAs */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <motion.button
                  type="button"
                  onClick={() => onNavigate(activeSlide.ctaTarget)}
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { scale: [1, 1.055, 1] }
                  }
                  transition={{
                    duration: 1.9,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  whileHover={prefersReducedMotion ? undefined : { scale: 1.08 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                  className="inline-flex min-h-12 items-center justify-center rounded-lg bg-blue-700 px-7 py-3 text-sm font-bold text-white shadow-lg transition-colors duration-150 hover:bg-blue-600 whitespace-nowrap shrink-0 cursor-pointer will-change-transform"
                >
                  {activeSlide.ctaLabel}
                </motion.button>
                <a
                  href={GYM_PROFILE.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('directions_click', { placement: 'hero' })}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/25 bg-slate-950/50 px-5 py-3 text-sm font-medium text-white backdrop-blur-xs transition-colors duration-150 hover:border-yellow-200/70 hover:text-yellow-200 whitespace-nowrap shrink-0"
                >
                  <MapPin className="h-4 w-4 text-sky-300" aria-hidden="true" />
                  <span>Directions</span>
                </a>
              </div>

              {/* Utility action row (Save, Copy Phone, Share, Photo attribution) */}
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/15 pt-4 text-xs text-slate-200">
                <button
                  type="button"
                  onClick={onToggleSave}
                  className={`inline-flex items-center gap-1.5 transition-colors hover:text-white cursor-pointer ${
                    isSaved ? 'font-semibold text-yellow-200' : ''
                  }`}
                >
                  <Bookmark
                    className={`h-3.5 w-3.5 ${
                      isSaved ? 'fill-yellow-200 text-yellow-200' : 'text-yellow-200'
                    }`}
                    aria-hidden="true"
                  />
                  <span>{isSaved ? 'Saved Gym' : 'Save'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-white cursor-pointer"
                >
                  {copiedPhone ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-yellow-200" aria-hidden="true" />
                      <span className="text-yellow-200">Phone Copied</span>
                    </>
                  ) : (
                    <>
                      <Phone className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                      <span className="tabular-nums">{GYM_PROFILE.phone}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-white cursor-pointer"
                >
                  {copiedShare ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-yellow-200" aria-hidden="true" />
                      <span className="text-yellow-200">Link Copied</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                      <span>Share</span>
                    </>
                  )}
                </button>

              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Marquee Strip with Thin Light-Yellow Top Line */}
      <section
        aria-label="Power Blaze Gym highlights"
        className="blaze-marquee select-none overflow-hidden border-t border-t-yellow-200 border-b-2 border-b-blue-600 bg-slate-950 text-white"
      >
        <div className="blaze-marquee-track py-3.5">
          {[0, 1].map((loopIndex) => (
            <div
              key={loopIndex}
              aria-hidden={loopIndex === 1 || undefined}
              className="flex shrink-0 items-center"
            >
              {MARQUEE_HIGHLIGHTS.map((item) => (
                <div
                  key={`${loopIndex}-${item}`}
                  className="flex shrink-0 items-center gap-6 px-6"
                >
                  <span className="font-sans text-sm font-bold tracking-[0.08em] text-slate-100 whitespace-nowrap sm:text-base">
                    {item}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-[1px] w-4 shrink-0 bg-yellow-200/80"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* Main Light Architectural Hub Content */}
      <div className="mx-auto max-w-[1380px] space-y-8 px-4 py-10 sm:px-6 sm:py-12">
        {/* 4-Column Live Facts Strip */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
            <p className="font-mono text-xs font-medium text-slate-500">
              Live IST Status · {istStatus.istTimeFormatted}
            </p>
            <p className="mt-1.5 text-base font-bold text-slate-950">
              {istStatus.statusLabel}
            </p>
            <p className="mt-0.5 text-xs text-slate-600">{istStatus.detailLabel}</p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
            <p className="font-mono text-xs font-medium text-slate-500">
              Morning &amp; Evening (Mon–Sat)
            </p>
            <p className="mt-1.5 font-mono text-sm font-semibold tabular-nums text-slate-950">
              5:00–11:30 AM · 4:00–10:00 PM
            </p>
            <p className="mt-0.5 text-xs text-slate-600">Closed on Sunday</p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
            <p className="font-mono text-xs font-medium text-slate-500">
              Location · Sunder Nagar
            </p>
            <p className="mt-1.5 text-base font-bold text-slate-950">
              2nd Floor, AR Tower
            </p>
            <p className="mt-0.5 text-xs text-slate-600">
              A Chowk, Shikshak Colony
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
            <p className="font-mono text-xs font-medium text-slate-500">
              Direct Desk Line
            </p>
            <p className="mt-1.5 font-mono text-base font-bold tabular-nums text-slate-950">
              {GYM_PROFILE.phone}
            </p>
            <p className="mt-0.5 text-xs text-slate-600">
              Call during open hours
            </p>
          </div>
        </div>

        {/* 2-Column Split: Daily Training Blocks + Floor Coaching Roster */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs sm:p-7 lg:col-span-7">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-blue-700">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Programs · Mon–Sat Floor Blocks</span>
                </p>
                <h2 className="mt-1 font-display text-3xl font-bold text-slate-950">
                  Daily Training Blocks
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('programs')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-950 transition-colors hover:text-blue-700 cursor-pointer"
              >
                <span>All {TRAINING_PROGRAMS.length} Daily Blocks</span>
                <ArrowRight className="h-3.5 w-3.5 text-blue-700" aria-hidden="true" />
              </button>
            </div>

            <div className="divide-y divide-slate-100">
              {TRAINING_PROGRAMS.slice(0, 4).map((prog) => (
                <div
                  key={prog.id}
                  className="flex flex-col justify-between gap-2 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-center"
                >
                  <div className="flex items-start gap-3.5 sm:items-center">
                    <span className="shrink-0 rounded-md bg-blue-50 px-2.5 py-1 font-mono text-xs font-semibold tabular-nums text-blue-700">
                      {prog.time}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-slate-950">
                        {prog.title}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {prog.focus} · {prog.duration} · {prog.intensity}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('programs')}
                    className="w-fit shrink-0 font-mono text-[11px] font-medium text-slate-600 underline-offset-4 hover:text-blue-700 hover:underline cursor-pointer"
                  >
                    Reserve Spot
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs sm:p-7 lg:col-span-5">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-blue-700">
                  <Users className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Trainers · On-Floor Support</span>
                </p>
                <h2 className="mt-1 font-display text-3xl font-bold text-slate-950">
                  Floor Coaching Focus
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('trainers')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-950 transition-colors hover:text-blue-700 cursor-pointer"
              >
                <span>View All {FLOOR_TRAINER_SPECIALTIES.length}</span>
                <ArrowRight className="h-3.5 w-3.5 text-blue-700" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-3">
              {FLOOR_TRAINER_SPECIALTIES.slice(0, 3).map((item) => (
                <div
                  key={item.id}
                  className="rounded-lg border border-slate-200 bg-slate-50/80 p-3.5"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="text-sm font-semibold text-slate-950">
                      {item.roleTitle}
                    </p>
                    <span className="font-mono text-[11px] text-blue-700">
                      {item.specialty}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Training Floor Photo Strip */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs sm:p-7">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-xs font-semibold text-blue-700">
                Gallery · Training Floor Photos
              </p>
              <h2 className="mt-1 font-display text-3xl font-bold text-slate-950">
                Inside AR Tower, 2nd Floor
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('gallery')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-950 transition-colors hover:text-blue-700 cursor-pointer"
            >
              <span>Open Full Gallery</span>
              <ArrowRight className="h-3.5 w-3.5 text-blue-700" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {previewPhotos.map((photo) => (
              <figure
                key={photo.id}
                className="overflow-hidden rounded-lg border border-slate-200 bg-slate-50"
              >
                <button
                  type="button"
                  onClick={() => onNavigate('gallery')}
                  className="block aspect-[4/3] w-full overflow-hidden bg-slate-950 cursor-pointer"
                >
                  <ResilientImage
                    src={photo.src}
                    alt={`${photo.title} — ${GYM_PROFILE.name}, ${GYM_PROFILE.area}`}
                    fallbackTitle={GYM_PROFILE.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-200 hover:scale-[1.03]"
                  />
                </button>
                <figcaption className="px-3 py-2.5 text-xs">
                  <p className="font-semibold text-slate-900">{photo.title}</p>
                  <p className="mt-0.5 text-[11px] text-slate-500">{photo.category}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        {/* Member Tools & Pages Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <button
            type="button"
            onClick={() => onNavigate('plans')}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 text-left shadow-xs transition-colors hover:border-blue-600 cursor-pointer"
          >
            <div>
              <Dumbbell className="h-5 w-5 text-blue-700" aria-hidden="true" />
              <h3 className="mt-3 font-display text-2xl font-bold text-slate-950">
                Membership Plans
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Compare walk-in floor tours, standard floor access, and trainer-guided
                tracks.
              </p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-blue-700">
              <span>Explore Plans</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('progress')}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 text-left shadow-xs transition-colors hover:border-blue-600 cursor-pointer"
          >
            <div>
              <TrendingUp className="h-5 w-5 text-blue-700" aria-hidden="true" />
              <h3 className="mt-3 font-display text-2xl font-bold text-slate-950">
                Progress Tracker
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Log body weight, daily compound lifts, sets, and track consistency locally.
              </p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-blue-700">
              <span>Open Tracker</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('challenges')}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 text-left shadow-xs transition-colors hover:border-blue-600 cursor-pointer"
          >
            <div>
              <Flame className="h-5 w-5 text-blue-700" aria-hidden="true" />
              <h3 className="mt-3 font-display text-2xl font-bold text-slate-950">
                Gym Challenges
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Join 5:00 AM morning streaks and 6-day Mon–Sat workout check-ins.
              </p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-blue-700">
              <span>View Challenges</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('bmi')}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 text-left shadow-xs transition-colors hover:border-blue-600 cursor-pointer"
          >
            <div>
              <Calculator className="h-5 w-5 text-blue-700" aria-hidden="true" />
              <h3 className="mt-3 font-display text-2xl font-bold text-slate-950">
                BMI &amp; Calories
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Calculate BMI, healthy weight range, and estimated daily calorie targets.
              </p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-blue-700">
              <span>Open Calculator</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
