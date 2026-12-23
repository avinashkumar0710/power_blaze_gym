import { useEffect, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { EDITORIAL_GALLERY_FALLBACKS, GYM_PROFILE } from '../data/gymProfile';

const GALLERY_CATEGORIES = [
  'All',
  ...Array.from(new Set(EDITORIAL_GALLERY_FALLBACKS.map((item) => item.category))),
] as const;

export function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visiblePhotos =
    selectedCategory === 'All'
      ? EDITORIAL_GALLERY_FALLBACKS
      : EDITORIAL_GALLERY_FALLBACKS.filter(
          (item) => item.category === selectedCategory
        );

  const activePhoto =
    lightboxIndex !== null ? visiblePhotos[lightboxIndex] ?? null : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visiblePhotos.length
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, visiblePhotos.length]);

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setLightboxIndex(null);
  };

  return (
    <div className="mx-auto max-w-[1380px] space-y-8 px-4 py-10 sm:px-6 sm:py-12">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold text-blue-700">
            Gallery · {GYM_PROFILE.landmark} · {GYM_PROFILE.area}
          </p>
          <h1
            className="mt-1.5 font-display font-bold leading-[1.02] tracking-tight text-slate-950"
            style={{ fontSize: 'clamp(2.2rem, 4vw, 3.5rem)' }}
          >
            Power Blaze Gym Photo Gallery
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
            Tour the strength floor, machines, free-weight racks, cardio deck, and
            air-conditioned training zones inside {GYM_PROFILE.landmark}. Click any photo
            to view full screen.
          </p>
        </div>

        <a
          href={GYM_PROFILE.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-1.5 rounded-lg bg-blue-700 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap shrink-0"
        >
          <span>View More on Google Maps</span>
          <ArrowUpRight className="h-4 w-4 text-yellow-200" aria-hidden="true" />
        </a>
      </div>

      {/* Category Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          role="group"
          aria-label="Filter gallery photos by area"
          className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-white p-1 shadow-xs"
        >
          {GALLERY_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={selectedCategory === category}
              onClick={() => handleCategoryChange(category)}
              className={`min-h-9 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                selectedCategory === category
                  ? 'bg-slate-950 text-yellow-200'
                  : 'text-slate-600 hover:bg-blue-50 hover:text-blue-900'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <p className="font-mono text-xs tabular-nums text-slate-600">
          Showing {visiblePhotos.length} {visiblePhotos.length === 1 ? 'photo' : 'photos'}
        </p>
      </div>

      {/* Photo Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visiblePhotos.map((photo, index) => (
          <figure
            key={photo.id}
            className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(index)}
              aria-label={`Inspect ${photo.title} full size`}
              className="block aspect-[4/3] w-full overflow-hidden bg-slate-950 text-left cursor-pointer"
            >
              <ResilientImage
                src={photo.src}
                alt={`${photo.title} — ${GYM_PROFILE.name}, ${GYM_PROFILE.area}`}
                fallbackTitle={photo.title}
                fallbackSubtitle={GYM_PROFILE.name}
                className="h-full w-full object-cover transition-transform duration-200 hover:scale-[1.03]"
              />
            </button>
            <figcaption className="flex flex-1 flex-col justify-between p-4">
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-sm font-bold text-slate-950">
                    {photo.title}
                  </span>
                  <span className="font-mono text-[11px] font-medium text-blue-700">
                    {photo.category}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  {photo.caption}
                </p>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Fullscreen Lightbox */}
      {activePhoto && lightboxIndex !== null ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-slate-950/95 p-4 sm:p-6"
        >
          <div className="mx-auto flex w-full max-w-[1200px] items-center justify-between gap-4">
            <div className="text-xs text-slate-400">
              <span className="font-mono tabular-nums text-yellow-200">
                {lightboxIndex + 1} / {visiblePhotos.length}
              </span>
              <span className="mx-2" aria-hidden="true">
                ·
              </span>
              <span className="text-white">{activePhoto.title}</span>
            </div>
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close photo viewer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-white transition-colors hover:bg-blue-700 cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="mx-auto my-4 flex max-h-[74vh] w-full max-w-[1100px] flex-1 items-center justify-center gap-3">
            <button
              type="button"
              onClick={() =>
                setLightboxIndex(
                  (lightboxIndex - 1 + visiblePhotos.length) %
                    visiblePhotos.length
                )
              }
              aria-label="Previous photo"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-white transition-colors hover:bg-blue-700 cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="flex max-h-[72vh] flex-1 items-center justify-center overflow-hidden rounded-xl border border-slate-800 bg-black">
              <ResilientImage
                src={activePhoto.src}
                alt={activePhoto.title}
                fallbackTitle={activePhoto.title}
                className="max-h-[72vh] w-auto max-w-full object-contain"
              />
            </div>

            <button
              type="button"
              onClick={() =>
                setLightboxIndex((lightboxIndex + 1) % visiblePhotos.length)
              }
              aria-label="Next photo"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-white transition-colors hover:bg-blue-700 cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="mx-auto flex w-full max-w-[1100px] flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
            <span>{activePhoto.caption}</span>
            <span className="font-mono text-yellow-200">{activePhoto.category}</span>
          </div>
        </div>
      ) : null}
    </div>
  );
}
