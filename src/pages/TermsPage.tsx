import { ArrowLeft, ArrowRight } from 'lucide-react';
import { GYM_PROFILE, type PageId } from '../data/gymProfile';

interface TermsPageProps {
  onNavigate: (page: PageId) => void;
}

export function TermsPage({ onNavigate }: TermsPageProps) {
  return (
    <div className="mx-auto max-w-[960px] space-y-8 px-4 py-10 sm:px-6 sm:py-12">
      <div>
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 transition-colors hover:text-slate-950 cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Home</span>
        </button>

        <p className="mt-4 font-mono text-xs font-semibold text-blue-700">
          Legal · Effective December 2026
        </p>
        <h1
          className="mt-1.5 font-display font-bold leading-[1.04] tracking-tight text-slate-950"
          style={{ fontSize: 'clamp(2.1rem, 4vw, 3.2rem)' }}
        >
          Terms &amp; Conditions
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          By using the {GYM_PROFILE.name} website or visiting our training floor at{' '}
          {GYM_PROFILE.fullAddress}, you agree to the practical guidelines below.
        </p>
      </div>

      <div className="space-y-6 rounded-xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <section className="space-y-2">
          <h2 className="font-display text-2xl font-bold text-slate-950">
            01. Facility Hours &amp; Membership Confirmation
          </h2>
          <p className="text-sm leading-relaxed text-slate-600">
            Regular floor access runs Monday through Saturday during Morning (5:00–11:30
            AM) and Evening (4:00–10:00 PM) sessions. The facility is closed on Sundays
            for rest and maintenance. All membership fees, duration options, and
            trainer-guided schedules are confirmed in person at the AR Tower second-floor
            desk or by phone at {GYM_PROFILE.phone}.
          </p>
        </section>

        <section className="space-y-2 border-t border-slate-100 pt-6">
          <h2 className="font-display text-2xl font-bold text-slate-950">
            02. Trial Visit Passes
          </h2>
          <p className="text-sm leading-relaxed text-slate-600">
            Generating a Floor Visit Pass on this website prepares a quick reference
            summary for your walk-in visit. Entry to the training floor remains subject
            to standard desk check-in, clean indoor footwear, and floor safety rules.
          </p>
        </section>

        <section className="space-y-2 border-t border-slate-100 pt-6">
          <h2 className="font-display text-2xl font-bold text-slate-950">
            03. Health, Training &amp; BMI Calculator Disclaimer
          </h2>
          <p className="text-sm leading-relaxed text-slate-600">
            The BMI &amp; Daily Calorie Calculator, workout splits, and challenge trackers
            on this website are provided for general fitness planning and educational
            purposes only. They do not constitute medical advice or diagnosis. Consult a
            qualified healthcare professional before starting an intense resistance or
            conditioning program, especially if you have pre-existing health conditions.
          </p>
        </section>

        <section className="space-y-2 border-t border-slate-100 pt-6">
          <h2 className="font-display text-2xl font-bold text-slate-950">
            04. Floor Etiquette &amp; Equipment Care
          </h2>
          <p className="text-sm leading-relaxed text-slate-600">
            Members and trial visitors are expected to re-rack dumbbells and Olympic
            plates after use, wipe benches, use clean indoor training shoes, and follow
            spotting and machine safety cues provided by trainers on the floor.
          </p>
        </section>

        <section className="space-y-2 border-t border-slate-100 pt-6">
          <h2 className="font-display text-2xl font-bold text-slate-950">
            05. Acceptable Website Use
          </h2>
          <p className="text-sm leading-relaxed text-slate-600">
            Automated form scraping, spam submissions, or attempts to disrupt site
            functionality are prohibited. Review our{' '}
            <button
              type="button"
              onClick={() => onNavigate('privacy')}
              className="font-semibold text-blue-700 underline underline-offset-4 hover:text-slate-950 cursor-pointer"
            >
              Privacy Policy
            </button>{' '}
            for details on how browser storage and consent preferences work.
          </p>
        </section>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-6">
          <p className="text-xs text-slate-500">
            Questions before your visit? Reach the desk during Mon–Sat open hours.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('location')}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-800 cursor-pointer"
          >
            <span>Book Floor Trial</span>
            <ArrowRight className="h-3.5 w-3.5 text-yellow-200" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
