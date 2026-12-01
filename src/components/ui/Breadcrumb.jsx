import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/cn';
import { useSurface } from './useSurface';

/**
 * Navigasi jejak lokasi (breadcrumb) monospaced siku tajam (rounded-none).
 */
export default function Breadcrumb({
  items = [],
  surface,
  className = '',
}) {
  const mode = useSurface(surface);
  const mutedColor = mode === 'dark' ? 'text-zinc-400 hover:text-white' : 'text-zinc-500 hover:text-semesta';
  const activeColor = mode === 'dark' ? 'text-white font-semibold' : 'text-zinc-950 font-semibold';
  const sepColor = mode === 'dark' ? 'text-zinc-600' : 'text-zinc-400';

  return (
    <nav aria-label="Breadcrumb" className={cn('flex flex-wrap items-center gap-1.5 text-xs font-mono', className)}>
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <span key={item.label || idx} className="inline-flex items-center gap-1.5">
            {idx > 0 ? <ChevronRight className={cn('w-3.5 h-3.5 shrink-0', sepColor)} /> : null}
            {isLast ? (
              <span aria-current="page" className={cn('truncate max-w-[220px]', activeColor)}>
                {item.label}
              </span>
            ) : item.onClick ? (
              <button
                type="button"
                onClick={item.onClick}
                className={cn('transition-colors cursor-pointer rounded-none', mutedColor)}
              >
                {item.label}
              </button>
            ) : (
              <a
                href={item.href || '#'}
                className={cn('transition-colors rounded-none', mutedColor)}
              >
                {item.label}
              </a>
            )}
          </span>
        );
      })}
    </nav>
  );
}
