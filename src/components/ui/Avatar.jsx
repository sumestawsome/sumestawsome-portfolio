import { useState } from 'react';
import { cn } from '@/lib/cn';
import { useSurface } from './useSurface';

const SIZE_MAP = {
  sm: 'w-8 h-8 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-12 h-12 text-base',
  xl: 'w-16 h-16 text-lg',
};

function getInitials(name = '') {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'SA';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

/**
 * Kotak avatar foto atau inisial siku tajam (rounded-none) dengan border tegas.
 */
export default function Avatar({
  src = '',
  alt = '',
  name = '',
  size = 'md',
  surface,
  className = '',
}) {
  const mode = useSurface(surface);
  const [imgError, setImgError] = useState(false);

  const fallbackClass =
    mode === 'dark'
      ? 'bg-semesta/20 border-semesta/50 text-purple-200'
      : 'bg-semesta/10 border-semesta/30 text-semesta';

  const imgBorder = mode === 'dark' ? 'border-zinc-700 bg-zinc-800' : 'border-zinc-300 bg-zinc-100';

  if (src && !imgError) {
    return (
      <img
        src={src}
        alt={alt || name || 'Avatar'}
        onError={() => setImgError(true)}
        className={cn(
          'object-cover rounded-none shadow-none border shrink-0',
          imgBorder,
          SIZE_MAP[size] || SIZE_MAP.md,
          className
        )}
      />
    );
  }

  return (
    <span
      aria-label={alt || name || 'Avatar'}
      className={cn(
        'inline-flex items-center justify-center rounded-none shadow-none border font-mono font-bold select-none shrink-0',
        fallbackClass,
        SIZE_MAP[size] || SIZE_MAP.md,
        className
      )}
    >
      {getInitials(name || alt)}
    </span>
  );
}
