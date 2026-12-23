import { ArrowRight, Check, Phone } from 'lucide-react';
import { GYM_PROFILE, MEMBERSHIP_TRACKS } from '../data/gymProfile';

interface PlansPageProps {
  selectedPlanName: string;
  onSelectPlanForTrial: (planName: string) => void;
}

export function PlansPage({
  selectedPlanName,
  onSelectPlanForTrial,
}: PlansPageProps) {
  return (
    <div className="mx-auto max-w-[1380px] space-y-8 px-4 py-10 sm:px-6 sm:py-12">
      <div className="max-w-2xl">
        <p className="font-mono text-xs font-semibold text-blue-700">
          Plans · Direct Desk Enrollment at AR Tower
        </p>
        <h1
          className="mt-1.5 font-display font-bold leading-[1.02] tracking-tight text-slate-950"
          style={{ fontSize: 'clamp(2.2rem, 4vw, 3.5rem)' }}
        >
          Membership &amp; Visit Tracks
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
          Select the track you want to ask about during your visit to the second floor
          of AR Tower. Exact current monthly and quarterly fee options are confirmed
          directly at the front desk or by phone.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {MEMBERSHIP_TRACKS.map((track) => {
          const isSelected = selectedPlanName === track.name;
          return (
            <article
              key={track.id}
              className={`flex flex-col justify-between rounded-xl border p-6 shadow-xs ${
                track.highlight
                  ? 'border-blue-600/60 bg-slate-950 text-white'
                  : 'border-slate-200 bg-white text-slate-950'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono text-xs">
                  <span className={track.highlight ? 'text-yellow-200' : 'text-blue-700'}>
                    {track.cadence}
                  </span>
                  {isSelected ? (
                    <span
                      className={`font-semibold ${
                        track.highlight ? 'text-sky-400' : 'text-blue-700'
                      }`}
                    >
                      Selected
                    </span>
                  ) : null}
                </div>

                <h2 className="mt-3 font-display text-3xl font-bold">
                  {track.name}
                </h2>
                <p
                  className={`mt-2 font-mono text-sm font-semibold ${
                    track.highlight ? 'text-slate-200' : 'text-slate-900'
                  }`}
                >
                  {track.rateLabel}
                </p>
                <p
                  className={`mt-3 text-sm leading-relaxed ${
                    track.highlight ? 'text-slate-300' : 'text-slate-600'
                  }`}
                >
                  {track.summary}
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-current/10 pt-5 text-sm">
                  {track.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          track.highlight ? 'text-yellow-200' : 'text-blue-700'
                        }`}
                        aria-hidden="true"
                      />
                      <span
                        className={
                          track.highlight ? 'text-slate-200' : 'text-slate-700'
                        }
                      >
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onSelectPlanForTrial(track.name)}
                className={`mt-7 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
                  track.highlight
                    ? 'bg-blue-700 text-white hover:bg-blue-600'
                    : 'bg-slate-950 text-white hover:bg-blue-700'
                }`}
              >
                <span>Select for Floor Visit</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </article>
          );
        })}
      </div>

      {/* Direct Desk Contact Strip */}
      <div className="flex flex-col items-start justify-between gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-xs sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-semibold text-slate-950">
            Want current fee details right now?
          </p>
          <p className="mt-0.5 text-xs text-slate-600">
            Call the AR Tower front desk during Monday–Saturday hours (5:00–11:30 AM or
            4:00–10:00 PM).
          </p>
        </div>
        <a
          href={GYM_PROFILE.phoneHref}
          className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 font-mono text-sm font-semibold tabular-nums text-white transition-colors hover:bg-blue-800 whitespace-nowrap"
        >
          <Phone className="h-4 w-4 text-yellow-200" aria-hidden="true" />
          <span>Call {GYM_PROFILE.phone}</span>
        </a>
      </div>
    </div>
  );
}
