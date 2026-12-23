import { useEffect, useState } from 'react';
import { Dumbbell } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  fallbackSrc?: string;
  alt: string;
  fallbackTitle: string;
  fallbackSubtitle?: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
}

export function ResilientImage({
  src,
  fallbackSrc,
  alt,
  fallbackTitle,
  fallbackSubtitle,
  className = '',
  loading = 'lazy',
  fetchPriority = 'auto',
}: ResilientImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setCurrentSrc(src);
    setHasError(false);
  }, [src]);

  const handleError = () => {
    if (fallbackSrc && currentSrc !== fallbackSrc) {
      setCurrentSrc(fallbackSrc);
      return;
    }
    setHasError(true);
  };

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-slate-950 to-blue-950 px-6 py-10 text-center ${className}`}
      >
        <Dumbbell className="mb-3 h-7 w-7 text-yellow-200" aria-hidden="true" />
        <span className="font-sans text-xl font-bold tracking-tight text-white">
          {fallbackTitle}
        </span>
        {fallbackSubtitle ? (
          <span className="mt-1 text-xs text-slate-400">{fallbackSubtitle}</span>
        ) : null}
      </div>
    );
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
      onError={handleError}
      className={className}
    />
  );
}
