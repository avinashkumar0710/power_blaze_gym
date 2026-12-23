import { ArrowRight, Check } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import {
  FLOOR_TRAINER_SPECIALTIES,
  GYM_IMAGES,
  GYM_PROFILE,
} from '../data/gymProfile';

interface TrainersPageProps {
  onBookWithFocus: (focusLabel: string) => void;
}

export function TrainersPage({ onBookWithFocus }: TrainersPageProps) {
  return (
    <div className="mx-auto max-w-[1380px] space-y-8 px-4 py-10 sm:px-6 sm:py-12">
      {/* Top Banner Split */}
      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
        <div className="flex flex-col justify-center rounded-xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 lg:col-span-8">
          <p className="font-mono text-xs font-semibold text-blue-700">
            Trainers · On-Floor Coaching Support
          </p>
          <h1
            className="mt-1.5 font-display font-bold leading-[1.02] tracking-tight text-slate-950"
            style={{ fontSize: 'clamp(2.2rem, 4vw, 3.5rem)' }}
          >
            Trainers on the Floor Every Open Session
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Google reviews for Power Blaze Gym specifically point out having trainers on
            the floor alongside machines and free weights. Whether you are starting from
            scratch or refining compound lifts, you can ask for practical guidance across
            both morning and evening sessions.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-slate-600">
            <span>Mon–Sat · 5:00–11:30 AM &amp; 4:00–10:00 PM</span>
            <span aria-hidden="true">·</span>
            <span>{GYM_PROFILE.landmark}</span>
          </div>
        </div>

        <figure className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-[#0B1D4A] shadow-xs lg:col-span-4">
          <div className="relative aspect-[3/4] max-h-[420px] w-full flex-1 overflow-hidden bg-slate-950">
            <ResilientImage
              src={GYM_IMAGES.trainerPortrait}
              fallbackSrc={GYM_IMAGES.trainers}
              alt={`Floor trainer at ${GYM_PROFILE.name}`}
              fallbackTitle="On-Floor Coaching"
              fallbackSubtitle={GYM_PROFILE.name}
              className="h-full w-full object-cover object-top"
            />
          </div>
          <figcaption className="border-t border-blue-900/80 px-4 py-3 text-xs text-blue-100">
            <span className="font-semibold text-yellow-200">On-Floor Trainer</span>
            <span aria-hidden="true" className="mx-2 text-blue-400">·</span>
            <span>{GYM_PROFILE.name}, {GYM_PROFILE.area}</span>
          </figcaption>
        </figure>
      </div>

      {/* 4 Coaching Focus Cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {FLOOR_TRAINER_SPECIALTIES.map((area) => (
          <article
            key={area.id}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-xs"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                <span className="font-semibold text-blue-700">{area.specialty}</span>
                <span className="text-slate-500">{area.availability}</span>
              </div>
              <h2 className="mt-2 font-display text-3xl font-bold text-slate-950">
                {area.roleTitle}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                {area.summary}
              </p>

              <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-700">
                {area.pillars.map((pillar) => (
                  <li key={pillar} className="flex items-start gap-2">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-blue-700"
                      aria-hidden="true"
                    />
                    <span>{pillar}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onBookWithFocus(area.roleTitle)}
              className="mt-6 inline-flex min-h-10 w-fit items-center gap-1.5 rounded-lg bg-slate-950 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700 cursor-pointer"
            >
              <span>Request This Guidance on Visit</span>
              <ArrowRight className="h-3.5 w-3.5 text-yellow-200" aria-hidden="true" />
            </button>
          </article>
        ))}
      </div>
    </div>
  );
}
