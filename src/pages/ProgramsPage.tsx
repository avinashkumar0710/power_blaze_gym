import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  FLOOR_ZONES,
  GYM_PROFILE,
  TRAINING_PROGRAMS,
  type FloorZoneInfo,
  type PageId,
  type SessionWindow,
} from '../data/gymProfile';

interface ProgramsPageProps {
  reservedSessionIds: string[];
  onToggleReserve: (sessionId: string) => void;
  onNavigate: (page: PageId) => void;
}

export function ProgramsPage({
  reservedSessionIds,
  onToggleReserve,
  onNavigate,
}: ProgramsPageProps) {
  const [windowFilter, setWindowFilter] = useState<'all' | SessionWindow>('all');
  const [selectedZoneId, setSelectedZoneId] = useState<FloorZoneInfo['id']>('weights');

  const visiblePrograms =
    windowFilter === 'all'
      ? TRAINING_PROGRAMS
      : TRAINING_PROGRAMS.filter((p) => p.window === windowFilter);

  const activeZone =
    FLOOR_ZONES.find((z) => z.id === selectedZoneId) ?? FLOOR_ZONES[0];

  return (
    <div className="mx-auto max-w-[1380px] space-y-8 px-4 py-10 sm:px-6 sm:py-12">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold text-blue-700">
            Programs · Machines &amp; Free-Weight Floor
          </p>
          <h1
            className="mt-1.5 font-display font-bold leading-[1.02] tracking-tight text-slate-950"
            style={{ fontSize: 'clamp(2.2rem, 4vw, 3.5rem)' }}
          >
            Daily Floor Training Blocks
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
            Plan your morning (5:00–11:30 AM) or evening (4:00–10:00 PM) workout across
            Power Blaze Gym&apos;s selectorized machines, free weights, and on-floor
            trainer support.
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter training blocks by session window"
          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white p-1 shadow-xs"
        >
          {(
            [
              { id: 'all', label: 'All Blocks' },
              { id: 'morning', label: 'Morning' },
              { id: 'evening', label: 'Evening' },
            ] as const
          ).map((tab) => {
            const active = windowFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={active}
                onClick={() => setWindowFilter(tab.id)}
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
      </div>

      {/* Program Cards Grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {visiblePrograms.map((prog) => {
          const isReserved = reservedSessionIds.includes(prog.id);
          return (
            <article
              key={prog.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono text-xs">
                  <span className="font-semibold tabular-nums text-blue-700">
                    {prog.time} · {prog.window === 'morning' ? 'Morning' : 'Evening'}
                  </span>
                  <span className="text-slate-500">
                    {prog.duration} · {prog.intensity}
                  </span>
                </div>

                <h2 className="mt-3 font-display text-2xl font-bold text-slate-950">
                  {prog.title}
                </h2>
                <p className="mt-1 text-xs font-medium text-slate-500">
                  {prog.focus} · {prog.equipment}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {prog.description}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => onToggleReserve(prog.id)}
                  className={`inline-flex min-h-10 items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    isReserved
                      ? 'bg-slate-950 text-yellow-200 hover:bg-slate-900'
                      : 'bg-blue-700 text-white hover:bg-blue-800'
                  }`}
                >
                  {isReserved ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Added to My Plan</span>
                    </>
                  ) : (
                    <span>Add to My Plan</span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('location')}
                  className="text-xs font-semibold text-slate-600 hover:text-blue-700 cursor-pointer"
                >
                  Book Trial
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Interactive AR Tower 2nd Floor Zones Explorer */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs sm:p-7">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-semibold text-blue-700">
              Facility Layout · {GYM_PROFILE.landmark}
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold text-slate-950">
              Second-Floor Zones at AR Tower
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Inspect gym floor zones"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1"
          >
            {FLOOR_ZONES.map((zone) => {
              const active = zone.id === activeZone.id;
              return (
                <button
                  key={zone.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedZoneId(zone.id)}
                  className={`min-h-9 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-slate-950 text-yellow-200'
                      : 'text-slate-600 hover:text-blue-900'
                  }`}
                >
                  {zone.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 lg:col-span-7">
            <svg
              viewBox="0 0 600 180"
              role="img"
              aria-label={`Second-floor layout highlighting ${activeZone.title}`}
              className="h-auto w-full"
            >
              <rect
                x="12"
                y="12"
                width="576"
                height="156"
                rx="4"
                fill="#091022"
                stroke="#1E293B"
                strokeWidth="1.5"
              />
              <g onClick={() => setSelectedZoneId('weights')} className="cursor-pointer">
                <rect
                  x="26"
                  y="26"
                  width="196"
                  height="128"
                  rx="3"
                  fill={selectedZoneId === 'weights' ? '#172554' : '#0F172A'}
                  stroke={selectedZoneId === 'weights' ? '#FEF08A' : '#334155'}
                  strokeWidth={selectedZoneId === 'weights' ? '1.75' : '1'}
                />
                <text x="40" y="52" fill="#FFFFFF" fontSize="12" fontWeight="600">
                  Free Weights Lane
                </text>
                <text x="40" y="70" fill="#94A3B8" fontSize="10" fontFamily="Space Grotesk, sans-serif">
                  Racks · Benches · Barbells
                </text>
                <rect x="40" y="92" width="44" height="12" rx="1.5" fill="#1E293B" />
                <rect x="40" y="112" width="44" height="12" rx="1.5" fill="#1E293B" />
                <rect x="98" y="92" width="44" height="12" rx="1.5" fill="#1E293B" />
                <rect x="98" y="112" width="44" height="12" rx="1.5" fill="#1E293B" />
              </g>
              <g onClick={() => setSelectedZoneId('machines')} className="cursor-pointer">
                <rect
                  x="236"
                  y="26"
                  width="196"
                  height="82"
                  rx="3"
                  fill={selectedZoneId === 'machines' ? '#172554' : '#0F172A'}
                  stroke={selectedZoneId === 'machines' ? '#FEF08A' : '#334155'}
                  strokeWidth={selectedZoneId === 'machines' ? '1.75' : '1'}
                />
                <text x="250" y="52" fill="#FFFFFF" fontSize="12" fontWeight="600">
                  Machine Circuit
                </text>
                <text x="250" y="70" fill="#94A3B8" fontSize="10" fontFamily="Space Grotesk, sans-serif">
                  Selectorized · Cables
                </text>
              </g>
              <g onClick={() => setSelectedZoneId('climate')} className="cursor-pointer">
                <rect
                  x="236"
                  y="118"
                  width="196"
                  height="36"
                  rx="3"
                  fill={selectedZoneId === 'climate' ? '#172554' : '#0F172A'}
                  stroke={selectedZoneId === 'climate' ? '#FEF08A' : '#334155'}
                  strokeWidth={selectedZoneId === 'climate' ? '1.75' : '1'}
                />
                <text x="250" y="140" fill="#FFFFFF" fontSize="11" fontFamily="Space Grotesk, sans-serif">
                  Air-Conditioned Main Floor
                </text>
              </g>
              <g onClick={() => setSelectedZoneId('trainers')} className="cursor-pointer">
                <rect
                  x="446"
                  y="26"
                  width="128"
                  height="128"
                  rx="3"
                  fill={selectedZoneId === 'trainers' ? '#172554' : '#0F172A'}
                  stroke={selectedZoneId === 'trainers' ? '#FEF08A' : '#334155'}
                  strokeWidth={selectedZoneId === 'trainers' ? '1.75' : '1'}
                />
                <text x="460" y="52" fill="#FFFFFF" fontSize="12" fontWeight="600">
                  Floor Trainers
                </text>
                <text x="460" y="70" fill="#94A3B8" fontSize="10" fontFamily="Space Grotesk, sans-serif">
                  2F Desk &amp; Entry
                </text>
              </g>
            </svg>
          </div>

          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-semibold text-blue-700">
              Active Zone · Floor 02
            </p>
            <h3 className="mt-1.5 font-display text-2xl font-bold text-slate-950">
              {activeZone.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {activeZone.summary}
            </p>
            <p className="mt-2 text-xs text-slate-500">{activeZone.detail}</p>
            <button
              type="button"
              onClick={() => onNavigate('gallery')}
              className="mt-5 inline-flex min-h-10 items-center gap-1.5 text-xs font-semibold text-slate-950 hover:text-blue-700 cursor-pointer"
            >
              <span>Inspect Real Google Maps Photos</span>
              <ArrowRight className="h-3.5 w-3.5 text-blue-700" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
