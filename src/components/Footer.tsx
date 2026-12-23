import { useState } from 'react';
import { ArrowUpRight, Clock, MapPin, Phone } from 'lucide-react';
import {
  GYM_IMAGES,
  GYM_PROFILE,
  LEGAL_PAGES,
  SITE_PAGES,
  type PageId,
} from '../data/gymProfile';
import { GymGoogleMap } from './GymGoogleMap';

interface FooterProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenCookieSettings: () => void;
}

export function Footer({
  activePage,
  onNavigate,
  onOpenCookieSettings,
}: FooterProps) {
  const [logoFailed, setLogoFailed] = useState(false);

  return (
    <footer className="border-t border-blue-900 bg-[#0B1D4A] text-blue-50">
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-yellow-200"
      />

      <div className="mx-auto max-w-[1380px] px-4 pt-10 pb-8 sm:px-6">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left: Brand + AR Tower Address Card + Hours + Phone */}
          <div className="space-y-4 lg:col-span-4">
            <div>
              <button
                type="button"
                onClick={() => onNavigate('home')}
                aria-label={`${GYM_PROFILE.name} — Home`}
                className="inline-flex items-center transition-opacity duration-150 hover:opacity-90 cursor-pointer"
              >
                {logoFailed ? (
                  <span className="font-sans text-3xl font-extrabold tracking-tight text-yellow-200">
                    {GYM_PROFILE.name}
                  </span>
                ) : (
                  <img
                    src={GYM_IMAGES.logo}
                    alt={`${GYM_PROFILE.name} logo`}
                    width={224}
                    height={125}
                    loading="lazy"
                    decoding="async"
                    onError={() => setLogoFailed(true)}
                    className="h-12 w-auto object-contain"
                  />
                )}
              </button>
              <p className="mt-2 font-mono text-[11px] font-semibold tracking-wider text-blue-200/75">
                AR Tower, 2nd Floor · A Chowk · Sunder Nagar
              </p>
            </div>

            <div className="space-y-2 rounded-xl border border-blue-700/50 bg-[#10275E]/85 p-4">
              <div className="flex items-center justify-between gap-2">
                <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-yellow-200">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-yellow-200" aria-hidden="true" />
                  <span>{GYM_PROFILE.landmark}</span>
                </p>
                <span className="font-mono text-[11px] text-sky-400">
                  {GYM_PROFILE.area}
                </span>
              </div>
              <p className="font-mono text-xs leading-relaxed text-slate-200">
                {GYM_PROFILE.fullAddress}
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 font-mono text-xs text-slate-300">
                <a
                  href={GYM_PROFILE.phoneHref}
                  className="inline-flex items-center gap-1.5 tabular-nums transition-colors hover:text-yellow-200"
                >
                  <Phone className="h-3.5 w-3.5 text-yellow-200" aria-hidden="true" />
                  <span>{GYM_PROFILE.phone}</span>
                </a>
              </div>
            </div>

            <div className="flex items-start gap-2 font-mono text-xs text-slate-300">
              <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400" aria-hidden="true" />
              <span className="tabular-nums">{GYM_PROFILE.hoursSummary}</span>
            </div>
          </div>

          {/* Center: All 12 Individual Page Links */}
          <div className="lg:col-span-3">
            <p className="font-mono text-xs font-semibold tracking-wider text-yellow-200">
              Pages
            </p>
            <nav
              aria-label="Footer navigation"
              className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-slate-300"
            >
              {SITE_PAGES.map((page) => {
                const isActive = activePage === page.id;
                return (
                  <button
                    key={page.id}
                    type="button"
                    onClick={() => onNavigate(page.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`w-fit text-left transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                      isActive
                        ? 'font-semibold text-yellow-200 underline decoration-yellow-200 underline-offset-4'
                        : 'hover:text-white'
                    }`}
                  >
                    {page.label}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Right: Live Embedded Interactive Google Map in Footer */}
          <div className="lg:col-span-5">
            <div className="flex items-center justify-between gap-3">
              <p className="font-mono text-xs font-semibold tracking-wider text-slate-300">
                Google Maps · AR Tower, Sunder Nagar
              </p>
              <a
                href={GYM_PROFILE.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-yellow-200 transition-colors hover:text-yellow-100 whitespace-nowrap shrink-0"
              >
                <span>Open Directions</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
            <div className="mt-3">
              <GymGoogleMap heightClassName="h-[235px]" compact darkFrame />
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-blue-900/90 pt-6 font-mono text-xs text-blue-200/75">
          <span>
            {GYM_PROFILE.name} · Second Floor, AR Tower, A Chowk, Shikshak Colony, Sunder Nagar
          </span>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            {LEGAL_PAGES.map((page) => (
              <button
                key={page.id}
                type="button"
                onClick={() => onNavigate(page.id)}
                className={`transition-colors hover:text-yellow-200 cursor-pointer ${
                  activePage === page.id ? 'font-semibold text-yellow-200' : ''
                }`}
              >
                {page.label}
              </button>
            ))}
            <button
              type="button"
              onClick={onOpenCookieSettings}
              className="transition-colors hover:text-yellow-200 cursor-pointer"
            >
              Cookie Preferences
            </button>
            <a
              href="/sitemap.xml"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-yellow-200"
            >
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
