import { ArrowRight, Home, MapPin, Phone } from 'lucide-react';
import { GYM_PROFILE, type PageId } from '../data/gymProfile';

interface NotFoundPageProps {
  attemptedRoute: string;
  onNavigate: (page: PageId) => void;
}

const QUICK_DESTINATIONS: readonly { id: PageId; label: string; detail: string }[] = [
  { id: 'programs', label: 'Programs', detail: 'Daily morning & evening floor blocks' },
  { id: 'plans', label: 'Plans', detail: 'Compare walk-in tours & memberships' },
  { id: 'timings', label: 'Timings', detail: 'Mon–Sat hours & live IST status' },
  { id: 'location', label: 'Location', detail: 'AR Tower map & trial visit booking' },
];

export function NotFoundPage({ attemptedRoute, onNavigate }: NotFoundPageProps) {
  return (
    <div className="mx-auto max-w-[920px] px-4 py-14 sm:px-6 sm:py-20">
      <div className="overflow-hidden rounded-2xl border border-blue-900/20 bg-[#0B1D4A] text-white shadow-sm">
        <div aria-hidden="true" className="h-[2px] w-full bg-yellow-200" />
        <div className="p-8 sm:p-12">
          <p className="font-mono text-xs font-semibold tracking-wider text-yellow-200">
            Error 404 · Page Not Found
          </p>
          <h1
            className="mt-2 font-display font-bold leading-[1.04] tracking-tight text-white"
            style={{ fontSize: 'clamp(2.4rem, 5vw, 4rem)' }}
          >
            This Training Route Doesn&apos;t Exist
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-blue-100/85 sm:text-base">
            We couldn&apos;t find{' '}
            <code className="rounded bg-blue-950/80 px-2 py-0.5 font-mono text-xs text-yellow-200">
              {attemptedRoute || '/unknown'}
            </code>
            . Jump back to the main floor below or head straight to AR Tower directions.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-blue-500 whitespace-nowrap cursor-pointer"
            >
              <Home className="h-4 w-4 text-yellow-200" aria-hidden="true" />
              <span>Return to Home</span>
            </button>
            <a
              href={GYM_PROFILE.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-blue-700/80 bg-[#10275E] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-yellow-200/70 hover:text-yellow-200 whitespace-nowrap"
            >
              <MapPin className="h-4 w-4 text-sky-300" aria-hidden="true" />
              <span>Open Google Maps</span>
            </a>
            <a
              href={GYM_PROFILE.phoneHref}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-blue-700/80 bg-transparent px-4 py-2.5 font-mono text-xs font-semibold tabular-nums text-blue-100 transition-colors hover:text-yellow-200 whitespace-nowrap"
            >
              <Phone className="h-3.5 w-3.5 text-yellow-200" aria-hidden="true" />
              <span>{GYM_PROFILE.phone}</span>
            </a>
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {QUICK_DESTINATIONS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.id)}
            className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 text-left shadow-xs transition-colors hover:border-blue-600 cursor-pointer"
          >
            <div>
              <p className="font-display text-lg font-bold text-slate-950">
                {item.label}
              </p>
              <p className="mt-0.5 text-xs text-slate-600">{item.detail}</p>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
          </button>
        ))}
      </div>
    </div>
  );
}
