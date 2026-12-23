import { useEffect, useState } from 'react';
import { Check, Flame, RotateCcw } from 'lucide-react';
import { GYM_CHALLENGES } from '../data/gymProfile';

const STORAGE_KEY = 'pbg_challenges_progress_v1';

type ChallengeProgressMap = Record<string, { joined: boolean; checkIns: number }>;

export function ChallengesPage() {
  const [progress, setProgress] = useState<ChallengeProgressMap>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw) as ChallengeProgressMap;
    } catch {
      // Ignore storage error
    }
    return {
      'chal-six-day-split': { joined: true, checkIns: 2 },
    };
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage error
    }
  }, [progress]);

  const handleJoin = (id: string) => {
    setProgress((prev) => ({
      ...prev,
      [id]: { joined: true, checkIns: prev[id]?.checkIns ?? 0 },
    }));
  };

  const handleCheckIn = (id: string, target: number) => {
    setProgress((prev) => {
      const current = prev[id] ?? { joined: true, checkIns: 0 };
      return {
        ...prev,
        [id]: {
          joined: true,
          checkIns: Math.min(target, current.checkIns + 1),
        },
      };
    });
  };

  const handleReset = (id: string) => {
    setProgress((prev) => ({
      ...prev,
      [id]: { joined: false, checkIns: 0 },
    }));
  };

  const joinedCount = Object.values(progress).filter((p) => p.joined).length;
  const totalCheckIns = Object.values(progress).reduce(
    (sum, p) => sum + p.checkIns,
    0
  );

  return (
    <div className="mx-auto max-w-[1380px] space-y-8 px-4 py-10 sm:px-6 sm:py-12">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold text-blue-700">
            Challenges · Daily Consistency Habits
          </p>
          <h1
            className="mt-1.5 font-display font-bold leading-[1.02] tracking-tight text-slate-950"
            style={{ fontSize: 'clamp(2.2rem, 4vw, 3.5rem)' }}
          >
            Monthly Training Challenges
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
            Join a Power Blaze Gym consistency target aligned with our Monday–Saturday
            morning and evening schedule and log your check-ins as you go.
          </p>
        </div>

        <div className="flex items-center gap-6 rounded-xl border border-slate-200 bg-white px-5 py-3.5 shadow-xs font-mono text-xs">
          <div>
            <span className="text-slate-500">Active Challenges</span>
            <p className="mt-0.5 text-lg font-bold tabular-nums text-slate-950">
              {joinedCount}
            </p>
          </div>
          <div className="h-8 w-px bg-slate-200" aria-hidden="true" />
          <div>
            <span className="text-slate-500">Total Check-Ins</span>
            <p className="mt-0.5 text-lg font-bold tabular-nums text-blue-700">
              {totalCheckIns}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {GYM_CHALLENGES.map((chal) => {
          const state = progress[chal.id] ?? { joined: false, checkIns: 0 };
          const pct = Math.round((state.checkIns / chal.targetCheckIns) * 100);
          const isComplete = state.checkIns >= chal.targetCheckIns;

          return (
            <article
              key={chal.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono text-xs">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-blue-700">
                    <Flame className="h-3.5 w-3.5 text-blue-700" aria-hidden="true" />
                    <span>{chal.category}</span>
                  </span>
                  <span className="text-slate-500">{chal.duration}</span>
                </div>

                <h2 className="mt-2.5 font-display text-3xl font-bold text-slate-950">
                  {chal.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {chal.description}
                </p>

                {/* Progress bar */}
                <div className="mt-5">
                  <div className="flex items-center justify-between font-mono text-xs tabular-nums">
                    <span className="font-semibold text-slate-900">
                      {state.checkIns} / {chal.targetCheckIns} sessions
                    </span>
                    <span className="text-slate-500">
                      {isComplete ? 'Completed' : `${pct}%`}
                    </span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full transition-all duration-200 ${
                        isComplete ? 'bg-slate-950' : 'bg-blue-700'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-slate-100 pt-4">
                {!state.joined ? (
                  <button
                    type="button"
                    onClick={() => handleJoin(chal.id)}
                    className="inline-flex min-h-10 items-center justify-center rounded-lg bg-slate-950 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700 cursor-pointer"
                  >
                    Join Challenge
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      disabled={isComplete}
                      onClick={() => handleCheckIn(chal.id, chal.targetCheckIns)}
                      className={`inline-flex min-h-10 items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                        isComplete
                          ? 'bg-slate-200 text-slate-600 cursor-default'
                          : 'bg-blue-700 text-white hover:bg-blue-800'
                      }`}
                    >
                      <Check
                        className={`h-3.5 w-3.5 ${isComplete ? '' : 'text-yellow-200'}`}
                        aria-hidden="true"
                      />
                      <span>
                        {isComplete ? 'Challenge Completed' : 'Log Check-In (+1)'}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleReset(chal.id)}
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950 cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Reset</span>
                    </button>
                  </>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
