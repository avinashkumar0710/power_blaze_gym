import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  WEEKLY_SCHEDULE,
  type IstGymStatus,
  type SessionWindow,
} from '../data/gymProfile';

interface TimingsPageProps {
  istStatus: IstGymStatus;
  onSelectSessionAndBook: (window: SessionWindow) => void;
}

const WALKIN_STEPS = [
  {
    id: 'step-1',
    number: '01',
    label: 'Drop In',
    title: 'Walk up to the second floor of AR Tower',
    description:
      'Come by during either the morning (5:00–11:30 AM) or evening (4:00–10:00 PM) session Monday through Saturday at A Chowk in Shikshak Colony.',
  },
  {
    id: 'step-2',
    number: '02',
    label: 'Inspect Floor',
    title: 'Check the machines, free weights, and AC comfort',
    description:
      'Walk through the strength stations and free-weight area firsthand so you know the exact setup before committing to a routine.',
  },
  {
    id: 'step-3',
    number: '03',
    label: 'Meet Trainer',
    title: 'Discuss your routine and preferred training window',
    description:
      'Meet the trainers on the floor to talk through your goals, daily schedule, and current membership options directly at the desk.',
  },
] as const;

export function TimingsPage({
  istStatus,
  onSelectSessionAndBook,
}: TimingsPageProps) {
  const [filter, setFilter] = useState<'all' | SessionWindow>('all');
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const currentStep = WALKIN_STEPS[activeStepIndex];

  return (
    <div className="mx-auto max-w-[1380px] space-y-8 px-4 py-10 sm:px-6 sm:py-12">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Weekly Schedule */}
        <div className="lg:col-span-7">
          <p className="font-mono text-xs font-semibold text-blue-700">
            Timings · Mon–Sat Dual Sessions · Closed Sunday
          </p>
          <h1
            className="mt-1.5 font-display font-bold leading-[1.02] tracking-tight text-slate-950"
            style={{ fontSize: 'clamp(2.2rem, 4vw, 3.5rem)' }}
          >
            Daily Hours &amp; Live IST Status
          </h1>

          <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-slate-600">
            <span className="font-semibold text-slate-950">
              {istStatus.statusLabel}
            </span>
            <span aria-hidden="true">·</span>
            <span>{istStatus.detailLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-xs tabular-nums text-slate-500">
              {istStatus.istTimeFormatted}
            </span>
          </div>

          <div
            role="group"
            aria-label="Filter gym timings by session"
            className="mt-6 inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-white p-1 shadow-xs"
          >
            {(
              [
                { id: 'all', label: 'All Sessions' },
                { id: 'morning', label: 'Morning · 5:00–11:30 AM' },
                { id: 'evening', label: 'Evening · 4:00–10:00 PM' },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(tab.id)}
                  className={`min-h-9 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-slate-950 text-yellow-200'
                      : 'text-slate-600 hover:bg-blue-50 hover:text-blue-900'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-xs">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 font-mono text-xs text-slate-500">
                  <th scope="col" className="px-5 py-3.5">
                    Day
                  </th>
                  {filter !== 'evening' ? (
                    <th scope="col" className="px-5 py-3.5">
                      Morning
                    </th>
                  ) : null}
                  {filter !== 'morning' ? (
                    <th scope="col" className="px-5 py-3.5">
                      Evening
                    </th>
                  ) : null}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {WEEKLY_SCHEDULE.map((row) => {
                  const isToday = row.dayIndex === istStatus.istDayIndex;
                  return (
                    <tr
                      key={row.shortDay}
                      className={isToday ? 'bg-blue-50/80' : undefined}
                    >
                      <td className="px-5 py-3.5 font-semibold text-slate-950 whitespace-nowrap">
                        <span>{row.dayName}</span>
                        {isToday ? (
                          <span className="ml-2 font-mono text-xs font-semibold text-blue-700">
                            Today
                          </span>
                        ) : null}
                      </td>
                      {filter !== 'evening' ? (
                        <td
                          className={`px-5 py-3.5 font-mono text-xs tabular-nums whitespace-nowrap ${
                            row.isClosed ? 'text-slate-400' : 'text-slate-900'
                          }`}
                        >
                          {row.morning}
                        </td>
                      ) : null}
                      {filter !== 'morning' ? (
                        <td
                          className={`px-5 py-3.5 font-mono text-xs tabular-nums whitespace-nowrap ${
                            row.isClosed ? 'text-slate-400' : 'text-slate-900'
                          }`}
                        >
                          {row.evening}
                        </td>
                      ) : null}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right: First-Visit Walk-In Guide */}
        <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-5">
          <div>
            <p className="font-mono text-xs font-semibold text-blue-700">
              First Visit Guide
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-bold text-slate-950">
              How to start at Power Blaze Gym
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Membership inquiries and walk-in floor visits are handled directly at the
              second-floor desk in AR Tower.
            </p>

            <div
              role="tablist"
              aria-label="First visit steps"
              className="mt-6 grid grid-cols-3 gap-1.5 rounded-lg bg-slate-100 p-1.5"
            >
              {WALKIN_STEPS.map((step, idx) => {
                const active = idx === activeStepIndex;
                return (
                  <button
                    key={step.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveStepIndex(idx)}
                    className={`min-h-10 rounded-md px-2 py-2 text-xs font-semibold transition-colors truncate cursor-pointer ${
                      active
                        ? 'bg-slate-950 text-yellow-200'
                        : 'text-slate-600 hover:text-blue-900'
                    }`}
                  >
                    {step.number}. {step.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 border-t border-slate-100 pt-5">
              <p className="font-mono text-xs font-semibold tabular-nums text-blue-700">
                Step {currentStep.number} of 03
              </p>
              <h3 className="mt-1.5 text-lg font-bold text-slate-950">
                {currentStep.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {currentStep.description}
              </p>
            </div>
          </div>

          <div className="mt-8 border-t border-slate-100 pt-6">
            <p className="text-xs font-semibold text-slate-700">
              Pick a preferred window for your walk-in
            </p>
            <div className="mt-3 flex flex-col gap-2.5 sm:flex-row">
              <button
                type="button"
                onClick={() => onSelectSessionAndBook('morning')}
                className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap cursor-pointer"
              >
                <span>Book Morning Slot</span>
                <ArrowRight className="h-3.5 w-3.5 text-yellow-200" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onSelectSessionAndBook('evening')}
                className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-slate-950 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap cursor-pointer"
              >
                <span>Book Evening Slot</span>
                <ArrowRight className="h-3.5 w-3.5 text-yellow-200" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
