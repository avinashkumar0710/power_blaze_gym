import { ArrowLeft, Phone, ShieldCheck } from 'lucide-react';
import { GYM_PROFILE, type PageId } from '../data/gymProfile';

interface PrivacyPageProps {
  onNavigate: (page: PageId) => void;
  onOpenCookieSettings: () => void;
}

export function PrivacyPage({
  onNavigate,
  onOpenCookieSettings,
}: PrivacyPageProps) {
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
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          This Privacy Policy explains how {GYM_PROFILE.name} ({GYM_PROFILE.fullAddress})
          collects, stores, and protects information when you browse our website or book
          a walk-in floor trial visit.
        </p>
      </div>

      <div className="space-y-6 rounded-xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <section className="space-y-2">
          <h2 className="font-display text-2xl font-bold text-slate-950">
            01. Information Saved Locally on Your Device
          </h2>
          <p className="text-sm leading-relaxed text-slate-600">
            Interactive tools on this site—including your Saved Gym bookmark, Daily
            Program reservations, Workout Progress logs, Challenge streaks, locally
            posted feedback notes, Trial Visit pass summary, and cookie preferences—are
            stored exclusively inside your own browser&apos;s <code className="font-mono text-xs text-slate-800">localStorage</code>.
            We do not transmit or sell this local training data to third-party brokers.
          </p>
        </section>

        <section className="space-y-2 border-t border-slate-100 pt-6">
          <h2 className="font-display text-2xl font-bold text-slate-950">
            02. Cookies &amp; Optional Analytics
          </h2>
          <p className="text-sm leading-relaxed text-slate-600">
            Essential storage keeps your chosen preferences working smoothly. Optional
            website analytics (such as anonymous page-view counts and performance
            metrics) are only enabled if you choose <strong>Accept All</strong> on our
            cookie banner. You can change or revoke your choice at any time.
          </p>
          <button
            type="button"
            onClick={onOpenCookieSettings}
            className="mt-2 inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-300 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-900 transition-colors hover:border-blue-600 hover:bg-blue-50 cursor-pointer"
          >
            <ShieldCheck className="h-4 w-4 text-blue-700" aria-hidden="true" />
            <span>Manage Cookie Preferences</span>
          </button>
        </section>

        <section className="space-y-2 border-t border-slate-100 pt-6">
          <h2 className="font-display text-2xl font-bold text-slate-950">
            03. Third-Party Links &amp; Embedded Services
          </h2>
          <p className="text-sm leading-relaxed text-slate-600">
            Our site embeds a standard Google Maps view on the Location page and Footer,
            and provides optional click-to-chat links to WhatsApp and Google Maps
            directions. When you interact with an embedded map or follow an external
            link, the respective provider&apos;s privacy policy applies.
          </p>
        </section>

        <section className="space-y-2 border-t border-slate-100 pt-6">
          <h2 className="font-display text-2xl font-bold text-slate-950">
            04. Security &amp; HTTPS Encryption
          </h2>
          <p className="text-sm leading-relaxed text-slate-600">
            All public web traffic is upgraded to encrypted HTTPS connections. Form
            inputs are validated, sanitized, and protected against automated spam
            submissions.
          </p>
        </section>

        <section className="space-y-2 border-t border-slate-100 pt-6">
          <h2 className="font-display text-2xl font-bold text-slate-950">
            05. Your Controls &amp; Contact
          </h2>
          <p className="text-sm leading-relaxed text-slate-600">
            You can clear your browser storage at any time to erase all locally saved
            workout logs and pass details. For privacy questions regarding {GYM_PROFILE.name},
            visit the second-floor desk at {GYM_PROFILE.fullAddress} or call us directly:
          </p>
          <div className="pt-2">
            <a
              href={GYM_PROFILE.phoneHref}
              className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#0B1D4A] px-4 py-2 font-mono text-xs font-semibold tabular-nums text-white transition-colors hover:bg-blue-700"
            >
              <Phone className="h-3.5 w-3.5 text-yellow-200" aria-hidden="true" />
              <span>{GYM_PROFILE.phone}</span>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
