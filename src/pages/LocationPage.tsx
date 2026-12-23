import { useEffect, useRef, useState, type FormEvent, type RefObject } from 'react';
import { ArrowUpRight, Bookmark, Check, Copy, Phone } from 'lucide-react';
import { GymGoogleMap } from '../components/GymGoogleMap';
import { GYM_PROFILE, type SessionWindow } from '../data/gymProfile';
import { trackEvent } from '../utils/analytics';
import {
  createMathChallenge,
  recordFormSubmission,
  sanitizeTextInput,
  validateAntiSpam,
} from '../utils/spamProtection';

export interface TrialPassRecord {
  referenceId: string;
  name: string;
  phone: string;
  window: SessionWindow;
  planName: string;
  coachingFocus: string;
  note: string;
}

interface LocationPageProps {
  isSaved: boolean;
  onToggleSave: () => void;
  preferredWindow: SessionWindow;
  onPreferredWindowChange: (window: SessionWindow) => void;
  selectedPlanName: string;
  selectedCoachingFocus: string;
  trialPass: TrialPassRecord | null;
  onBookTrialPass: (record: TrialPassRecord) => void;
  onClearTrialPass: () => void;
  nameInputRef: RefObject<HTMLInputElement | null>;
}

function isValidIndianPhone(raw: string): boolean {
  const cleaned = raw.replace(/[\s\-()]/g, '');
  return /^(\+91)?[6-9]\d{9}$/.test(cleaned);
}

export function LocationPage({
  isSaved,
  onToggleSave,
  preferredWindow,
  onPreferredWindowChange,
  selectedPlanName,
  selectedCoachingFocus,
  trialPass,
  onBookTrialPass,
  onClearTrialPass,
  nameInputRef,
}: LocationPageProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [challenge, setChallenge] = useState(() => createMathChallenge());
  const [challengeAnswer, setChallengeAnswer] = useState('');
  const formStartedAtRef = useRef<number>(Date.now());
  const [errors, setErrors] = useState<{
    name?: string;
    phone?: string;
    security?: string;
  }>({});
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedPass, setCopiedPass] = useState(false);

  useEffect(() => {
    if (!copiedPhone) return;
    const t = window.setTimeout(() => setCopiedPhone(false), 2000);
    return () => window.clearTimeout(t);
  }, [copiedPhone]);

  useEffect(() => {
    if (!copiedPass) return;
    const t = window.setTimeout(() => setCopiedPass(false), 2000);
    return () => window.clearTimeout(t);
  }, [copiedPass]);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(GYM_PROFILE.phone);
    } catch {
      // Ignore clipboard failure
    }
    setCopiedPhone(true);
  };

  const handleCopyPass = async () => {
    if (!trialPass) return;
    const sessionLabel =
      trialPass.window === 'morning'
        ? 'Morning (5:00–11:30 AM)'
        : 'Evening (4:00–10:00 PM)';
    const text = `Power Blaze Gym Trial Pass (${trialPass.referenceId}) — Name: ${trialPass.name}, Phone: ${trialPass.phone}, Session: ${sessionLabel}, Track: ${trialPass.planName}${
      trialPass.coachingFocus ? `, Guidance: ${trialPass.coachingFocus}` : ''
    }`;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Ignore clipboard failure
    }
    setCopiedPass(true);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: { name?: string; phone?: string; security?: string } = {};

    const cleanName = sanitizeTextInput(name, 80);
    const cleanPhone = sanitizeTextInput(phone, 24);
    const cleanNote = sanitizeTextInput(note, 300);

    if (cleanName.length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!isValidIndianPhone(cleanPhone)) {
      nextErrors.phone =
        'Enter a valid 10-digit Indian mobile number (with or without +91).';
    }

    const spamCheck = validateAntiSpam({
      formKey: 'trial_visit',
      honeypotValue: honeypot,
      startedAtMs: formStartedAtRef.current,
      challenge,
      challengeAnswer,
      textFields: [cleanName, cleanNote],
    });
    if (!spamCheck.allowed) {
      nextErrors.security = spamCheck.reason;
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    recordFormSubmission('trial_visit');
    trackEvent('trial_pass_booked', {
      session_window: preferredWindow,
      plan_name: selectedPlanName,
    });

    const refSuffix = String(Date.now()).slice(-4);
    onBookTrialPass({
      referenceId: `PBG-${refSuffix}`,
      name: cleanName,
      phone: cleanPhone,
      window: preferredWindow,
      planName: selectedPlanName,
      coachingFocus: selectedCoachingFocus,
      note: cleanNote,
    });
    setChallenge(createMathChallenge());
    setChallengeAnswer('');
    formStartedAtRef.current = Date.now();
  };

  return (
    <div className="mx-auto max-w-[1380px] space-y-8 px-4 py-10 sm:px-6 sm:py-12">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold text-blue-700">
            Location &amp; Trial Visit · {GYM_PROFILE.landmark}
          </p>
          <h1
            className="mt-1.5 font-display font-bold leading-[1.02] tracking-tight text-slate-950"
            style={{ fontSize: 'clamp(2.2rem, 4vw, 3.5rem)' }}
          >
            Find Power Blaze Gym &amp; Book Your Visit
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
            Located on the second floor of AR Tower at A Chowk in Shikshak Colony,
            Sunder Nagar. Drop in Monday–Saturday or call {GYM_PROFILE.phone}.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleSave}
            className={`inline-flex min-h-10 items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              isSaved
                ? 'border-slate-950 bg-slate-950 text-yellow-200'
                : 'border-slate-300 bg-white text-slate-900 hover:bg-blue-50'
            }`}
          >
            <Bookmark
              className={`h-3.5 w-3.5 ${isSaved ? 'fill-yellow-200 text-yellow-200' : 'text-blue-700'}`}
              aria-hidden="true"
            />
            <span>{isSaved ? 'Saved Gym' : 'Save Location'}</span>
          </button>

          <a
            href={GYM_PROFILE.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap"
          >
            <span>Open Directions</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-yellow-200" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Interactive Map + Visit Form Split */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Embedded Google Map + Direct Contact Card */}
        <div className="space-y-6 lg:col-span-6">
          <GymGoogleMap heightClassName="h-[350px]" />

          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
            <dl className="space-y-4 text-sm">
              <div>
                <dt className="font-mono text-xs text-slate-500">Address</dt>
                <dd className="mt-1 font-semibold text-slate-950">
                  {GYM_PROFILE.fullAddress}
                </dd>
              </div>

              <div>
                <dt className="font-mono text-xs text-slate-500">Opening Hours</dt>
                <dd className="mt-1 space-y-1 font-mono text-xs tabular-nums text-slate-900">
                  {GYM_PROFILE.hours.map(([days, times]) => (
                    <div key={days} className="flex gap-3">
                      <span className="w-16 text-slate-500">{days}</span>
                      <span>{times}</span>
                    </div>
                  ))}
                </dd>
              </div>

              <div>
                <dt className="font-mono text-xs text-slate-500">Phone</dt>
                <dd className="mt-2 flex flex-wrap items-center gap-2.5">
                  <a
                    href={GYM_PROFILE.phoneHref}
                    className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-slate-950 px-4 py-2 font-mono text-xs font-semibold tabular-nums text-white transition-colors hover:bg-blue-700 whitespace-nowrap"
                  >
                    <Phone className="h-3.5 w-3.5 text-yellow-200" aria-hidden="true" />
                    <span>{GYM_PROFILE.phone}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyPhone}
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-blue-50 whitespace-nowrap cursor-pointer"
                  >
                    {copiedPhone ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-blue-700" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy Number</span>
                      </>
                    )}
                  </button>
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Right: Validated Trial Pass / Floor Visit Booking Form */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs sm:p-7 lg:col-span-6">
          {trialPass ? (
            <div>
              <p className="font-mono text-xs font-semibold tabular-nums text-blue-700">
                Floor Visit Pass Saved · Ref {trialPass.referenceId}
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-bold text-slate-950">
                Your AR Tower Visit Pass is Ready
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Show this reference at the second-floor desk in AR Tower or call{' '}
                <span className="font-mono font-semibold tabular-nums text-slate-950">
                  {GYM_PROFILE.phone}
                </span>{' '}
                before arriving.
              </p>

              <dl className="mt-6 divide-y divide-slate-200 border-y border-slate-200 text-sm">
                <div className="flex flex-wrap justify-between gap-2 py-3">
                  <dt className="text-slate-500">Visitor</dt>
                  <dd className="font-semibold text-slate-950">{trialPass.name}</dd>
                </div>
                <div className="flex flex-wrap justify-between gap-2 py-3">
                  <dt className="text-slate-500">Mobile</dt>
                  <dd className="font-mono tabular-nums text-slate-950">
                    {trialPass.phone}
                  </dd>
                </div>
                <div className="flex flex-wrap justify-between gap-2 py-3">
                  <dt className="text-slate-500">Session Window</dt>
                  <dd className="font-mono text-xs tabular-nums text-slate-950">
                    {trialPass.window === 'morning'
                      ? 'Morning · 5:00–11:30 AM (Mon–Sat)'
                      : 'Evening · 4:00–10:00 PM (Mon–Sat)'}
                  </dd>
                </div>
                <div className="flex flex-wrap justify-between gap-2 py-3">
                  <dt className="text-slate-500">Track</dt>
                  <dd className="font-semibold text-slate-950">{trialPass.planName}</dd>
                </div>
                {trialPass.coachingFocus ? (
                  <div className="flex flex-wrap justify-between gap-2 py-3">
                    <dt className="text-slate-500">Trainer Focus</dt>
                    <dd className="font-semibold text-slate-950">
                      {trialPass.coachingFocus}
                    </dd>
                  </div>
                ) : null}
                {trialPass.note ? (
                  <div className="flex flex-wrap justify-between gap-2 py-3">
                    <dt className="text-slate-500">Note</dt>
                    <dd className="max-w-xs text-right text-slate-800">
                      {trialPass.note}
                    </dd>
                  </div>
                ) : null}
              </dl>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={GYM_PROFILE.phoneHref}
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap"
                >
                  <Phone className="h-4 w-4 text-yellow-200" aria-hidden="true" />
                  <span>Call {GYM_PROFILE.phone}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyPass}
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:bg-blue-50 whitespace-nowrap cursor-pointer"
                >
                  {copiedPass ? (
                    <>
                      <Check className="h-4 w-4 text-blue-700" aria-hidden="true" />
                      <span>Pass Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copy Pass Summary</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={onClearTrialPass}
                  className="inline-flex min-h-11 items-center px-3 py-2 text-xs font-semibold text-slate-500 hover:text-slate-950 cursor-pointer"
                >
                  Book Another
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <p className="font-mono text-xs font-semibold text-blue-700">
                Walk-In &amp; Trial Pass
              </p>
              <h2 className="mt-1 font-display text-3xl font-bold text-slate-950">
                Book a Floor Visit at AR Tower
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Selected track:{' '}
                <span className="font-semibold text-slate-950">
                  {selectedPlanName}
                </span>
                {selectedCoachingFocus ? (
                  <>
                    {' '}
                    · Coaching focus:{' '}
                    <span className="font-semibold text-slate-950">
                      {selectedCoachingFocus}
                    </span>
                  </>
                ) : null}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="loc-name"
                    className="block text-xs font-semibold text-slate-800"
                  >
                    Full Name
                  </label>
                  <input
                    ref={nameInputRef}
                    id="loc-name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                    }}
                    placeholder="e.g., Rohan Verma"
                    aria-invalid={Boolean(errors.name)}
                    className={`mt-1.5 block min-h-11 w-full rounded-lg border bg-slate-50 px-3.5 py-2.5 text-sm text-slate-950 ${
                      errors.name ? 'border-rose-600' : 'border-slate-300'
                    }`}
                  />
                  {errors.name ? (
                    <p role="alert" className="mt-1 text-xs font-semibold text-rose-600">
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="loc-phone"
                    className="block text-xs font-semibold text-slate-800"
                  >
                    Mobile Number
                  </label>
                  <input
                    id="loc-phone"
                    type="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
                    }}
                    placeholder="+91 98XXX XXXXX"
                    aria-invalid={Boolean(errors.phone)}
                    className={`mt-1.5 block min-h-11 w-full rounded-lg border bg-slate-50 px-3.5 py-2.5 font-mono text-sm tabular-nums text-slate-950 ${
                      errors.phone ? 'border-rose-600' : 'border-slate-300'
                    }`}
                  />
                  {errors.phone ? (
                    <p role="alert" className="mt-1 text-xs font-semibold text-rose-600">
                      {errors.phone}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="mt-5">
                <span className="block text-xs font-semibold text-slate-800">
                  Preferred Session Window (Mon–Sat)
                </span>
                <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <button
                    type="button"
                    aria-pressed={preferredWindow === 'morning'}
                    onClick={() => onPreferredWindowChange('morning')}
                    className={`flex min-h-11 items-center justify-between rounded-lg border px-3.5 py-2.5 text-xs transition-colors cursor-pointer ${
                      preferredWindow === 'morning'
                        ? 'border-blue-700 bg-blue-50 font-semibold text-slate-950'
                        : 'border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <span>Morning</span>
                    <span className="font-mono tabular-nums">5:00–11:30 AM</span>
                  </button>

                  <button
                    type="button"
                    aria-pressed={preferredWindow === 'evening'}
                    onClick={() => onPreferredWindowChange('evening')}
                    className={`flex min-h-11 items-center justify-between rounded-lg border px-3.5 py-2.5 text-xs transition-colors cursor-pointer ${
                      preferredWindow === 'evening'
                        ? 'border-blue-700 bg-blue-50 font-semibold text-slate-950'
                        : 'border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <span>Evening</span>
                    <span className="font-mono tabular-nums">4:00–10:00 PM</span>
                  </button>
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="loc-note"
                  className="block text-xs font-semibold text-slate-800"
                >
                  Notes or Questions (Optional)
                </label>
                <textarea
                  id="loc-note"
                  rows={3}
                  maxLength={300}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="e.g., Looking for evening strength routine and trainer guidance"
                  className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-950"
                />
              </div>

              {/* Hidden anti-spam honeypot field */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
              >
                <label htmlFor="loc-company-website">Website</label>
                <input
                  id="loc-company-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              {/* Quick human verification check */}
              <div className="mt-5">
                <label
                  htmlFor="loc-security-check"
                  className="block text-xs font-semibold text-slate-800"
                >
                  Quick Spam Check: What is {challenge.prompt}?
                </label>
                <input
                  id="loc-security-check"
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  value={challengeAnswer}
                  onChange={(e) => {
                    setChallengeAnswer(e.target.value);
                    if (errors.security) {
                      setErrors((p) => ({ ...p, security: undefined }));
                    }
                  }}
                  placeholder="Enter sum"
                  aria-invalid={Boolean(errors.security)}
                  className={`mt-1.5 block min-h-11 w-full max-w-[180px] rounded-lg border bg-slate-50 px-3.5 py-2.5 font-mono text-sm tabular-nums text-slate-950 ${
                    errors.security ? 'border-rose-600' : 'border-slate-300'
                  }`}
                />
                {errors.security ? (
                  <p role="alert" className="mt-1 text-xs font-semibold text-rose-600">
                    {errors.security}
                  </p>
                ) : null}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex min-h-11 items-center justify-center rounded-lg bg-blue-700 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap cursor-pointer"
                >
                  Generate Floor Visit Pass
                </button>
                <span className="font-mono text-[11px] text-slate-500">
                  Closed Sundays · Walk-ins welcome Mon–Sat
                </span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
