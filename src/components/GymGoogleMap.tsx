import { ArrowUpRight } from 'lucide-react';
import { GYM_PROFILE } from '../data/gymProfile';

interface GymGoogleMapProps {
  heightClassName?: string;
  compact?: boolean;
  defaultOpenInfo?: boolean;
  darkFrame?: boolean;
}

export function GymGoogleMap({
  heightClassName = 'h-[260px]',
  compact = false,
  darkFrame = false,
}: GymGoogleMapProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-xl border ${
        darkFrame
          ? 'border-blue-800/80 bg-[#09173B]'
          : 'border-slate-200 bg-slate-100'
      } ${heightClassName}`}
    >
      <iframe
        title={`Google Maps location for ${GYM_PROFILE.name}`}
        src={GYM_PROFILE.googleMapsEmbedUrl}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
        className="h-full w-full border-0"
      />

      {!compact ? (
        <a
          href={GYM_PROFILE.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute right-3 bottom-3 inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-[#0B1D4A]/95 px-3.5 py-2 text-xs font-semibold text-white shadow-md backdrop-blur-xs transition-colors hover:bg-blue-700 whitespace-nowrap"
        >
          <span>Open in Google Maps</span>
          <ArrowUpRight className="h-3.5 w-3.5 text-yellow-200" aria-hidden="true" />
        </a>
      ) : null}
    </div>
  );
}
