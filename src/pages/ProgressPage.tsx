import { useEffect, useState, type FormEvent } from 'react';
import { Plus, Trash2 } from 'lucide-react';

interface WorkoutLogEntry {
  id: string;
  date: string;
  bodyWeightKg: number;
  exercise: string;
  topSetKg: number;
  reps: number;
  note: string;
}

const STORAGE_KEY = 'pbg_progress_logs_v1';

const DEFAULT_LOGS: WorkoutLogEntry[] = [
  {
    id: 'seed-1',
    date: '2026-12-16',
    bodyWeightKg: 74.4,
    exercise: 'Incline Dumbbell Press',
    topSetKg: 22.5,
    reps: 10,
    note: 'Morning 6:30 AM session · smooth tempo',
  },
  {
    id: 'seed-2',
    date: '2026-12-19',
    bodyWeightKg: 74.1,
    exercise: 'Lat Pulldown Machine',
    topSetKg: 55,
    reps: 12,
    note: 'Evening session · full stretch on every rep',
  },
  {
    id: 'seed-3',
    date: '2026-12-21',
    bodyWeightKg: 73.8,
    exercise: 'Barbell Squat',
    topSetKg: 70,
    reps: 8,
    note: 'Checked bracing form with floor trainer',
  },
];

export function ProgressPage() {
  const [logs, setLogs] = useState<WorkoutLogEntry[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage error
    }
    return DEFAULT_LOGS;
  });

  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [bodyWeight, setBodyWeight] = useState('73.5');
  const [exercise, setExercise] = useState('Bench Press');
  const [topSetKg, setTopSetKg] = useState('60');
  const [reps, setReps] = useState('8');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(logs));
    } catch {
      // Ignore storage error
    }
  }, [logs]);

  const sortedLogs = [...logs].sort((a, b) => a.date.localeCompare(b.date));
  const latestLog = sortedLogs[sortedLogs.length - 1] ?? null;
  const firstLog = sortedLogs[0] ?? null;
  const weightDelta =
    latestLog && firstLog
      ? Number((latestLog.bodyWeightKg - firstLog.bodyWeightKg).toFixed(1))
      : 0;

  const handleAddLog = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const bw = Number(bodyWeight);
    const load = Number(topSetKg);
    const repCount = Number(reps);

    if (!exercise.trim()) {
      setError('Enter an exercise or machine name.');
      return;
    }
    if (!Number.isFinite(bw) || bw < 25 || bw > 250) {
      setError('Enter a valid body weight between 25 and 250 kg.');
      return;
    }
    if (!Number.isFinite(load) || load < 0 || !Number.isFinite(repCount) || repCount < 1) {
      setError('Enter valid working weight (kg) and reps.');
      return;
    }

    setError('');
    const nextEntry: WorkoutLogEntry = {
      id: `log-${Date.now()}`,
      date,
      bodyWeightKg: Number(bw.toFixed(1)),
      exercise: exercise.trim(),
      topSetKg: Number(load.toFixed(1)),
      reps: Math.round(repCount),
      note: note.trim(),
    };
    setLogs((prev) => [...prev, nextEntry]);
    setNote('');
  };

  const handleDelete = (id: string) => {
    setLogs((prev) => prev.filter((item) => item.id !== id));
  };

  // Compute SVG polyline coordinates for body weight trend
  const weights = sortedLogs.map((l) => l.bodyWeightKg);
  const minW = weights.length > 0 ? Math.min(...weights) - 1 : 60;
  const maxW = weights.length > 0 ? Math.max(...weights) + 1 : 80;
  const rangeW = Math.max(1, maxW - minW);

  const chartPoints = sortedLogs.map((entry, idx) => {
    const x =
      sortedLogs.length === 1
        ? 280
        : 40 + (idx / (sortedLogs.length - 1)) * 480;
    const y = 140 - ((entry.bodyWeightKg - minW) / rangeW) * 105;
    return { x, y, entry };
  });

  return (
    <div className="mx-auto max-w-[1380px] space-y-8 px-4 py-10 sm:px-6 sm:py-12">
      <div className="max-w-2xl">
        <p className="font-mono text-xs font-semibold text-blue-700">
          Progress · Personal Session &amp; Strength Log
        </p>
        <h1
          className="mt-1.5 font-display font-bold leading-[1.02] tracking-tight text-slate-950"
          style={{ fontSize: 'clamp(2.2rem, 4vw, 3.5rem)' }}
        >
          Workout &amp; Weight Progress Tracker
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
          Keep track of your body weight and top working sets from your Power Blaze Gym
          sessions. Logs stay saved privately in your browser.
        </p>
      </div>

      {/* 3 Summary Metrics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <p className="font-mono text-xs text-slate-500">Logged Sessions</p>
          <p className="mt-1 font-display text-4xl font-bold tabular-nums text-slate-950">
            {sortedLogs.length}
          </p>
          <p className="mt-0.5 text-xs text-slate-600">Saved on this device</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <p className="font-mono text-xs text-slate-500">Latest Body Weight</p>
          <p className="mt-1 font-display text-4xl font-bold tabular-nums text-slate-950">
            {latestLog ? `${latestLog.bodyWeightKg} kg` : '—'}
          </p>
          <p className="mt-0.5 font-mono text-xs tabular-nums text-slate-600">
            {sortedLogs.length >= 2
              ? `${weightDelta > 0 ? '+' : ''}${weightDelta} kg since first log`
              : 'Add another log to see trend'}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <p className="font-mono text-xs text-slate-500">Latest Top Lift</p>
          <p className="mt-1 font-display text-4xl font-bold tabular-nums text-slate-950">
            {latestLog ? `${latestLog.topSetKg} kg × ${latestLog.reps}` : '—'}
          </p>
          <p className="mt-0.5 text-xs text-slate-600">
            {latestLog ? latestLog.exercise : 'No exercise logged yet'}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Log Entry Form */}
        <form
          onSubmit={handleAddLog}
          noValidate
          className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-5"
        >
          <h2 className="font-display text-2xl font-bold text-slate-950">
            Log a New Session
          </h2>
          <p className="mt-1 text-xs text-slate-600">
            Record today&apos;s weigh-in and main machine or free-weight lift.
          </p>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="log-date" className="block text-xs font-semibold text-slate-800">
                Date
              </label>
              <input
                id="log-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="mt-1.5 block min-h-10 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-xs text-slate-950"
              />
            </div>

            <div>
              <label htmlFor="log-bw" className="block text-xs font-semibold text-slate-800">
                Body Weight (kg)
              </label>
              <input
                id="log-bw"
                type="number"
                step="0.1"
                value={bodyWeight}
                onChange={(e) => setBodyWeight(e.target.value)}
                className="mt-1.5 block min-h-10 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-xs tabular-nums text-slate-950"
              />
            </div>
          </div>

          <div className="mt-4">
            <label htmlFor="log-exercise" className="block text-xs font-semibold text-slate-800">
              Exercise / Machine
            </label>
            <input
              id="log-exercise"
              type="text"
              value={exercise}
              onChange={(e) => setExercise(e.target.value)}
              placeholder="e.g., Dumbbell Bench Press, Leg Press"
              className="mt-1.5 block min-h-10 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-950"
            />
          </div>

          <div className="mt-4 grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="log-load" className="block text-xs font-semibold text-slate-800">
                Top Set (kg)
              </label>
              <input
                id="log-load"
                type="number"
                step="0.5"
                value={topSetKg}
                onChange={(e) => setTopSetKg(e.target.value)}
                className="mt-1.5 block min-h-10 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-xs tabular-nums text-slate-950"
              />
            </div>

            <div>
              <label htmlFor="log-reps" className="block text-xs font-semibold text-slate-800">
                Reps
              </label>
              <input
                id="log-reps"
                type="number"
                value={reps}
                onChange={(e) => setReps(e.target.value)}
                className="mt-1.5 block min-h-10 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-xs tabular-nums text-slate-950"
              />
            </div>
          </div>

          <div className="mt-4">
            <label htmlFor="log-note" className="block text-xs font-semibold text-slate-800">
              Session Note (Optional)
            </label>
            <input
              id="log-note"
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="e.g., Morning AC floor · felt strong"
              className="mt-1.5 block min-h-10 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-950"
            />
          </div>

          {error ? (
            <p role="alert" className="mt-3 text-xs font-semibold text-rose-600">
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 cursor-pointer"
          >
            <Plus className="h-4 w-4 text-yellow-200" aria-hidden="true" />
            <span>Save Workout Log</span>
          </button>
        </form>

        {/* Chart & History Table */}
        <div className="space-y-6 lg:col-span-7">
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-2xl font-bold text-slate-950">
                Body Weight Trend (kg)
              </h2>
              <span className="font-mono text-xs text-slate-500">
                {sortedLogs.length} checkpoints
              </span>
            </div>

            {chartPoints.length > 0 ? (
              <div className="mt-4 overflow-hidden rounded-lg border border-slate-100 bg-slate-50 p-3">
                <svg
                  viewBox="0 0 560 175"
                  role="img"
                  aria-label="Body weight progress chart"
                  className="h-auto w-full"
                >
                  <line x1="36" y1="35" x2="524" y2="35" stroke="#CBD5E1" strokeDasharray="3 3" />
                  <line x1="36" y1="90" x2="524" y2="90" stroke="#CBD5E1" strokeDasharray="3 3" />
                  <line x1="36" y1="145" x2="524" y2="145" stroke="#94A3B8" />
                  {chartPoints.length > 1 ? (
                    <polyline
                      fill="none"
                      stroke="#1D4ED8"
                      strokeWidth="2.5"
                      points={chartPoints.map((p) => `${p.x},${p.y}`).join(' ')}
                    />
                  ) : null}
                  {chartPoints.map((p) => (
                    <g key={p.entry.id}>
                      <circle cx={p.x} cy={p.y} r="5" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="2.5" />
                      <text
                        x={p.x}
                        y={p.y - 10}
                        textAnchor="middle"
                        fill="#0F172A"
                        fontSize="10"
                        fontFamily="Space Grotesk, sans-serif"
                      >
                        {p.entry.bodyWeightKg}
                      </text>
                      <text
                        x={p.x}
                        y="162"
                        textAnchor="middle"
                        fill="#64748B"
                        fontSize="9"
                        fontFamily="Space Grotesk, sans-serif"
                      >
                        {p.entry.date.slice(5)}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>
            ) : (
              <p className="mt-4 text-sm text-slate-500">
                Log your first session on the left to start tracking trends.
              </p>
            )}
          </div>

          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
            <div className="border-b border-slate-200 px-6 py-4">
              <h2 className="font-display text-2xl font-bold text-slate-950">
                Recent Workout Logs
              </h2>
            </div>

            {sortedLogs.length === 0 ? (
              <div className="p-6 text-sm text-slate-500">No entries logged yet.</div>
            ) : (
              <div className="divide-y divide-slate-100">
                {[...sortedLogs].reverse().map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-wrap items-center justify-between gap-3 px-6 py-4"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-500">
                        <span className="tabular-nums text-slate-900 font-semibold">
                          {item.date}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums text-blue-700 font-semibold">
                          {item.bodyWeightKg} kg BW
                        </span>
                      </div>
                      <p className="mt-1 text-sm font-semibold text-slate-950">
                        {item.exercise} —{' '}
                        <span className="font-mono tabular-nums">
                          {item.topSetKg} kg × {item.reps}
                        </span>
                      </p>
                      {item.note ? (
                        <p className="mt-0.5 text-xs text-slate-500">{item.note}</p>
                      ) : null}
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDelete(item.id)}
                      aria-label={`Delete log for ${item.exercise} on ${item.date}`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition-colors hover:border-rose-600 hover:text-rose-600 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
