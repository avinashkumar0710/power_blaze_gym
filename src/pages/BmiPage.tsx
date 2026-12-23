import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { PageId } from '../data/gymProfile';

interface BmiPageProps {
  onNavigate: (page: PageId) => void;
}

type UnitSystem = 'metric' | 'imperial';

export function BmiPage({ onNavigate }: BmiPageProps) {
  const [unit, setUnit] = useState<UnitSystem>('metric');
  const [heightCm, setHeightCm] = useState(172);
  const [weightKg, setWeightKg] = useState(72);
  const [heightFt, setHeightFt] = useState(5);
  const [heightIn, setHeightIn] = useState(8);
  const [weightLb, setWeightLb] = useState(158);
  const [age, setAge] = useState(26);
  const [activityMultiplier, setActivityMultiplier] = useState(1.55);

  const normalizedHeightMeters =
    unit === 'metric'
      ? Math.max(1.2, heightCm / 100)
      : Math.max(1.2, (heightFt * 12 + heightIn) * 0.0254);

  const normalizedWeightKg =
    unit === 'metric'
      ? Math.max(30, weightKg)
      : Math.max(30, weightLb * 0.453592);

  const bmi = normalizedWeightKg / (normalizedHeightMeters * normalizedHeightMeters);
  const bmiRounded = Number(bmi.toFixed(1));

  const category =
    bmi < 18.5
      ? 'Underweight'
      : bmi < 25
        ? 'Healthy Range'
        : bmi < 30
          ? 'Overweight'
          : 'Obese Range';

  const minHealthyKg = Number((18.5 * normalizedHeightMeters * normalizedHeightMeters).toFixed(1));
  const maxHealthyKg = Number((24.9 * normalizedHeightMeters * normalizedHeightMeters).toFixed(1));

  // Mifflin-St Jeor neutral baseline estimate
  const bmr = 10 * normalizedWeightKg + 6.25 * (normalizedHeightMeters * 100) - 5 * age - 78;
  const maintenanceKcal = Math.round(bmr * activityMultiplier);
  const cutKcal = Math.max(1400, maintenanceKcal - 400);
  const leanGainKcal = maintenanceKcal + 250;
  const proteinGrams = Math.round(normalizedWeightKg * 1.6);

  // Position marker on BMI bar (15 to 38 range)
  const barPercent = Math.min(100, Math.max(0, ((bmi - 15) / (38 - 15)) * 100));

  return (
    <div className="mx-auto max-w-[1380px] space-y-8 px-4 py-10 sm:px-6 sm:py-12">
      <div className="max-w-2xl">
        <p className="font-mono text-xs font-semibold text-blue-700">
          BMI &amp; Calorie Estimator · Fitness Assessment Tool
        </p>
        <h1
          className="mt-1.5 font-display font-bold leading-[1.02] tracking-tight text-slate-950"
          style={{ fontSize: 'clamp(2.2rem, 4vw, 3.5rem)' }}
        >
          BMI &amp; Daily Calorie Calculator
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
          Estimate your Body Mass Index, healthy weight range, and approximate daily
          calorie and protein targets before discussing your training split with a
          floor trainer at AR Tower.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Input Panel */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-6">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-2xl font-bold text-slate-950">
              Your Measurements
            </h2>
            <div
              role="group"
              aria-label="Measurement unit system"
              className="inline-flex items-center gap-1 rounded-lg bg-slate-100 p-1"
            >
              <button
                type="button"
                aria-pressed={unit === 'metric'}
                onClick={() => setUnit('metric')}
                className={`rounded-md px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                  unit === 'metric'
                    ? 'bg-slate-950 text-amber-400'
                    : 'text-slate-600 hover:text-blue-900'
                }`}
              >
                Metric (cm/kg)
              </button>
              <button
                type="button"
                aria-pressed={unit === 'imperial'}
                onClick={() => setUnit('imperial')}
                className={`rounded-md px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                  unit === 'imperial'
                    ? 'bg-slate-950 text-amber-400'
                    : 'text-slate-600 hover:text-blue-900'
                }`}
              >
                Imperial (ft/lb)
              </button>
            </div>
          </div>

          <div className="mt-6 space-y-5">
            {unit === 'metric' ? (
              <>
                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-800">
                    <label htmlFor="bmi-height-cm">Height (cm)</label>
                    <span className="font-mono tabular-nums text-blue-700">
                      {heightCm} cm
                    </span>
                  </div>
                  <input
                    id="bmi-height-cm"
                    type="range"
                    min={135}
                    max={215}
                    value={heightCm}
                    onChange={(e) => setHeightCm(Number(e.target.value))}
                    className="mt-2 w-full accent-blue-700"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-800">
                    <label htmlFor="bmi-weight-kg">Weight (kg)</label>
                    <span className="font-mono tabular-nums text-blue-700">
                      {weightKg} kg
                    </span>
                  </div>
                  <input
                    id="bmi-weight-kg"
                    type="range"
                    min={35}
                    max={150}
                    value={weightKg}
                    onChange={(e) => setWeightKg(Number(e.target.value))}
                    className="mt-2 w-full accent-blue-700"
                  />
                </div>
              </>
            ) : (
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label htmlFor="bmi-ft" className="block text-xs font-semibold text-slate-800">
                    Feet
                  </label>
                  <input
                    id="bmi-ft"
                    type="number"
                    min={4}
                    max={7}
                    value={heightFt}
                    onChange={(e) => setHeightFt(Number(e.target.value))}
                    className="mt-1.5 min-h-10 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-sm tabular-nums"
                  />
                </div>
                <div>
                  <label htmlFor="bmi-in" className="block text-xs font-semibold text-slate-800">
                    Inches
                  </label>
                  <input
                    id="bmi-in"
                    type="number"
                    min={0}
                    max={11}
                    value={heightIn}
                    onChange={(e) => setHeightIn(Number(e.target.value))}
                    className="mt-1.5 min-h-10 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-sm tabular-nums"
                  />
                </div>
                <div>
                  <label htmlFor="bmi-lb" className="block text-xs font-semibold text-slate-800">
                    Weight (lb)
                  </label>
                  <input
                    id="bmi-lb"
                    type="number"
                    min={80}
                    max={330}
                    value={weightLb}
                    onChange={(e) => setWeightLb(Number(e.target.value))}
                    className="mt-1.5 min-h-10 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-sm tabular-nums"
                  />
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="bmi-age" className="block text-xs font-semibold text-slate-800">
                  Age (years)
                </label>
                <input
                  id="bmi-age"
                  type="number"
                  min={14}
                  max={80}
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  className="mt-1.5 min-h-10 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-sm tabular-nums"
                />
              </div>

              <div>
                <label htmlFor="bmi-activity" className="block text-xs font-semibold text-slate-800">
                  Weekly Training Activity
                </label>
                <select
                  id="bmi-activity"
                  value={activityMultiplier}
                  onChange={(e) => setActivityMultiplier(Number(e.target.value))}
                  className="mt-1.5 min-h-10 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-950"
                >
                  <option value={1.2}>Sedentary (Desk Job)</option>
                  <option value={1.375}>Light (1–3 Gym Days/Wk)</option>
                  <option value={1.55}>Moderate (4–5 Gym Days/Wk)</option>
                  <option value={1.725}>High (6 Days Mon–Sat)</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Result Panel */}
        <div className="flex flex-col justify-between rounded-xl border border-blue-600/50 bg-slate-950 p-6 text-white shadow-xs lg:col-span-6">
          <div>
            <p className="font-mono text-xs font-semibold text-sky-400">
              Calculated Estimate
            </p>
            <div className="mt-2 flex items-baseline gap-4">
              <span className="font-display text-6xl font-bold tabular-nums text-white">
                {bmiRounded}
              </span>
              <span className="text-lg font-semibold text-yellow-200">{category}</span>
            </div>

            {/* Visual Scale */}
            <div className="mt-5">
              <div className="relative h-2.5 w-full rounded-full bg-slate-800">
                <div
                  className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-yellow-200 bg-blue-600 shadow-xs"
                  style={{ left: `${barPercent}%` }}
                />
              </div>
              <div className="mt-2 flex justify-between font-mono text-[10px] text-slate-400 tabular-nums">
                <span>15 Under</span>
                <span>18.5 Healthy</span>
                <span>25 Over</span>
                <span>30+ Obese</span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 border-t border-slate-800 pt-5 font-mono text-xs">
              <div className="rounded-lg border border-slate-800 bg-slate-900 p-3.5">
                <span className="text-slate-400">Healthy Weight Range</span>
                <p className="mt-1 text-base font-bold tabular-nums text-white">
                  {minHealthyKg}–{maxHealthyKg} kg
                </p>
              </div>
              <div className="rounded-lg border border-slate-800 bg-slate-900 p-3.5">
                <span className="text-slate-400">Daily Protein Target</span>
                <p className="mt-1 text-base font-bold tabular-nums text-white">
                  ~{proteinGrams} g / day
                </p>
              </div>
              <div className="rounded-lg border border-slate-800 bg-slate-900 p-3.5">
                <span className="text-slate-400">Fat Loss Estimate</span>
                <p className="mt-1 text-base font-bold tabular-nums text-sky-400">
                  {cutKcal} kcal
                </p>
              </div>
              <div className="rounded-lg border border-slate-800 bg-slate-900 p-3.5">
                <span className="text-slate-400">Maintenance / Lean Gain</span>
                <p className="mt-1 text-base font-bold tabular-nums text-yellow-200">
                  {maintenanceKcal} / {leanGainKcal}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-5">
            <p className="text-[11px] text-slate-400">
              General informational estimate — not medical advice.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('location')}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-600 whitespace-nowrap cursor-pointer"
            >
              <span>Discuss With a Floor Trainer</span>
              <ArrowRight className="h-3.5 w-3.5 text-yellow-200" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
