import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { GYM_IMAGES, GYM_PROFILE, SITE_PAGES, type PageId } from '../data/gymProfile';

interface HeaderProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

export function Header({ activePage, onNavigate }: HeaderProps) {
  const prefersReducedMotion = useReducedMotion();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);

  const handleSelectPage = (page: PageId) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-blue-900/80 bg-[#0B1D4A]/95 backdrop-blur-md">
      {/* Thin light-yellow accent line */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-yellow-200"
      />

      <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between gap-6 px-4 sm:px-6">
        {/* Zone 1: Brand Logo (transparent, no background box) */}
        <button
          type="button"
          onClick={() => handleSelectPage('home')}
          aria-label={`${GYM_PROFILE.name} — Home`}
          className="inline-flex items-center whitespace-nowrap shrink-0 cursor-pointer transition-opacity duration-150 hover:opacity-90"
        >
          {logoFailed ? (
            <span className="font-sans text-xl font-extrabold tracking-tight text-yellow-200">
              {GYM_PROFILE.name}
            </span>
          ) : (
            <img
              src={GYM_IMAGES.logo}
              alt={`${GYM_PROFILE.name} logo`}
              width={205}
              height={114}
              decoding="async"
              onError={() => setLogoFailed(true)}
              className="h-10 w-auto object-contain sm:h-11"
            />
          )}
        </button>

        {/* Zone 2: All 12 Individual Page Navigation Tabs */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-1 overflow-x-auto py-1 text-[13px] font-medium text-blue-100/85"
        >
          {SITE_PAGES.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectPage(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`whitespace-nowrap shrink-0 px-2.5 py-1.5 transition-colors duration-150 cursor-pointer border-b-2 ${
                  isActive
                    ? 'border-yellow-200 font-semibold text-yellow-200'
                    : 'border-transparent hover:border-blue-400/60 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Drawer Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <motion.button
            type="button"
            onClick={() => handleSelectPage('location')}
            aria-current={activePage === 'location' ? 'page' : undefined}
            animate={prefersReducedMotion ? undefined : { scale: [1, 1.07, 1] }}
            transition={{
              duration: 1.85,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            whileHover={prefersReducedMotion ? undefined : { scale: 1.09 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
            className="hidden sm:inline-flex min-h-10 items-center justify-center rounded-md bg-blue-600 px-4 py-2 text-xs font-semibold tracking-wide text-white shadow-xs transition-colors duration-150 hover:bg-blue-500 whitespace-nowrap shrink-0 cursor-pointer will-change-transform"
          >
            Book Trial
          </motion.button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-blue-900/70 text-blue-50 transition-colors duration-150 hover:bg-blue-700 hover:text-white md:hidden cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Responsive 2-column mobile page drawer */}
      {mobileMenuOpen ? (
        <div
          id="mobile-nav-drawer"
          className="max-h-[75vh] overflow-y-auto border-t border-blue-900 bg-[#0E2358] px-4 py-4 md:hidden"
        >
          <div className="grid grid-cols-2 gap-2">
            {SITE_PAGES.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectPage(item.id)}
                  className={`rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'border border-yellow-200/70 bg-[#09173B] font-semibold text-yellow-200'
                      : 'border border-blue-800/70 bg-[#0B1D4A]/70 text-blue-100 hover:border-blue-500/70 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
          <motion.button
            type="button"
            onClick={() => handleSelectPage('location')}
            animate={prefersReducedMotion ? undefined : { scale: [1, 1.03, 1] }}
            transition={{
              duration: 1.85,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
            className="mt-3 flex min-h-11 w-full items-center justify-center rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500 cursor-pointer will-change-transform"
          >
            Book Trial Visit
          </motion.button>
        </div>
      ) : null}
    </header>
  );
}
