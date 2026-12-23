import { ShieldCheck } from 'lucide-react';
import type { PageId } from '../data/gymProfile';

export type CookieConsentChoice = 'all' | 'essential';

interface CookieConsentBannerProps {
  visible: boolean;
  onSelectConsent: (choice: CookieConsentChoice) => void;
  onOpenPrivacy: (page: PageId) => void;
}

export function CookieConsentBanner({
  visible,
  onSelectConsent,
  onOpenPrivacy,
}: CookieConsentBannerProps) {
  if (!visible) return null;

  return (
    <aside
      role="dialog"
      aria-label="Cookie consent preferences"
      className="fixed right-20 bottom-4 left-4 z-30 max-w-2xl rounded-xl border border-blue-800/80 bg-[#0B1D4A]/98 p-4 text-blue-50 shadow-xl backdrop-blur-md sm:right-auto sm:bottom-5 sm:left-6"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-5">
        <div className="flex items-start gap-2.5">
          <ShieldCheck
            className="mt-0.5 h-4 w-4 shrink-0 text-yellow-200"
            aria-hidden="true"
          />
          <p className="text-xs leading-relaxed text-blue-100">
            We use essential browser storage for your saved workouts and optional
            analytics to improve site speed.{' '}
            <button
              type="button"
              onClick={() => onOpenPrivacy('privacy')}
              className="font-semibold text-yellow-200 underline underline-offset-4 hover:text-yellow-100 cursor-pointer"
            >
              Privacy Policy
            </button>
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => onSelectConsent('essential')}
            className="inline-flex min-h-9 items-center justify-center rounded-md border border-blue-700 bg-[#10275E] px-3 py-1.5 text-xs font-semibold text-blue-100 transition-colors hover:border-blue-500 hover:text-white whitespace-nowrap cursor-pointer"
          >
            Essential Only
          </button>
          <button
            type="button"
            onClick={() => onSelectConsent('all')}
            className="inline-flex min-h-9 items-center justify-center rounded-md bg-blue-600 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-blue-500 whitespace-nowrap cursor-pointer"
          >
            Accept All
          </button>
        </div>
      </div>
    </aside>
  );
}
